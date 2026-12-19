#!/usr/bin/env node
// scripts/check-blog.mjs
// 长期防劣化内容体检脚本：检查 Frontmatter、Slug 碰撞、断链、软链越界、孤儿资源、超大文件与核心模块自检

import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import {
  HEX_COLOR_RE,
  buildPostUrl,
  computeShelfDimensions,
  countWords,
  detectContentFeatures,
  extractMarkdownHeadings,
  formatChineseDate,
  isValidHexColor,
  isValidIsoDate,
  normalizePostId,
  parseDate,
  pickContrastForeground,
  resolveShelfMeta,
} from '../src/utils/post-helpers.mjs';
import rehypeBlogContent, { FAVICON_MAP } from '../src/plugins/rehype-blog-content.mjs';
import {
  buildSlotGeometry,
  computeDynamicCullRadius,
  computeWindowLayout,
  safeDecodeShelfHash,
} from '../src/utils/shelf-layout.mjs';

const ROOT = process.cwd();
const POSTS_DIR = path.join(ROOT, 'posts');
const PUBLIC_DIR = path.join(ROOT, 'public');
const REAL_POSTS_DIR = fs.existsSync(POSTS_DIR) ? fs.realpathSync(POSTS_DIR) : POSTS_DIR;
const REAL_PUBLIC_DIR = fs.existsSync(PUBLIC_DIR) ? fs.realpathSync(PUBLIC_DIR) : PUBLIC_DIR;
const MAX_IMAGE_BYTES = 3 * 1024 * 1024; // 3 MB
const MAX_ATTACHMENT_BYTES = 15 * 1024 * 1024; // 15 MB
const IMAGE_EXTS = new Set(['.png', '.jpg', '.jpeg', '.webp', '.avif', '.gif', '.svg', '.bmp']);
const IGNORED_FILES = new Set(['.DS_Store', 'Thumbs.db', '.gitkeep']);
const ALLOWED_TOP_KEYS = new Set(['title', 'date', 'category', 'description', 'cover', 'draft', 'shelf']);
const ALLOWED_SHELF_KEYS = new Set(['type', 'domain', 'title', 'author', 'year', 'pages', 'color', 'cover', 'order']);

function formatMB(bytes) {
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

/**
 * 解析 YAML 单行标量值：正确剥离引号外的行尾注释，并还原双引号/单引号转义
 */
function parseYamlScalar(rawVal) {
  const s = rawVal.trim();
  if (!s) return '';

  if (s.startsWith('"')) {
    let out = '';
    for (let i = 1; i < s.length; i++) {
      const ch = s[i];
      if (ch === '\\' && i + 1 < s.length) {
        const next = s[++i];
        if (next === 'n') out += '\n';
        else if (next === 'r') out += '\r';
        else if (next === 't') out += '\t';
        else out += next;
      } else if (ch === '"') {
        return out;
      } else {
        out += ch;
      }
    }
    return s.slice(1);
  }

  if (s.startsWith("'")) {
    let out = '';
    for (let i = 1; i < s.length; i++) {
      const ch = s[i];
      if (ch === "'" && s[i + 1] === "'") {
        out += "'";
        i++;
      } else if (ch === "'") {
        return out;
      } else {
        out += ch;
      }
    }
    return s.slice(1);
  }

  return s.replace(/\s+#.*$/, '').trim();
}

function parseFrontmatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  if (!match) {
    return { data: null, body: raw, topKeys: [], shelfKeys: [], hasShelf: false, shelf: null };
  }

  const fmText = match[1];
  const body = raw.slice(match[0].length);
  const data = {};
  const topKeys = [];
  const shelfKeys = [];
  const shelf = {};
  let hasShelf = false;
  let currentBlock = null;
  let multilineTarget = null; // { obj, key, indent, lines }

  const flushMultiline = () => {
    if (!multilineTarget) return;
    multilineTarget.obj[multilineTarget.key] = multilineTarget.lines.join('\n').trim();
    multilineTarget = null;
  };

  const lines = fmText.split(/\r?\n/);
  for (const line of lines) {
    const indentMatch = line.match(/^([ \t]*)/);
    const indent = indentMatch ? indentMatch[1].length : 0;
    const trimmed = line.trim();

    if (multilineTarget) {
      if (!trimmed) {
        multilineTarget.lines.push('');
        continue;
      }
      if (indent > multilineTarget.indent) {
        multilineTarget.lines.push(trimmed);
        continue;
      }
      flushMultiline();
    }

    if (!trimmed || trimmed.startsWith('#')) continue;

    const kv = trimmed.match(/^([A-Za-z0-9_-]+)\s*:\s*(.*)$/);
    if (!kv) continue;
    const key = kv[1];
    const rawVal = kv[2].trim();

    const isBlockScalar = /^[>|][+-]?\d?(?:\s+#.*)?$/.test(rawVal);

    if (indent === 0) {
      topKeys.push(key);
      if (key === 'shelf') hasShelf = true;

      if (isBlockScalar) {
        currentBlock = null;
        data[key] = '';
        multilineTarget = { obj: data, key, indent: 0, lines: [] };
      } else {
        const val = parseYamlScalar(rawVal);
        currentBlock = val === '' ? key : null;
        data[key] = val;
      }
    } else if (currentBlock === 'shelf') {
      shelfKeys.push(key);
      if (isBlockScalar) {
        shelf[key] = '';
        multilineTarget = { obj: shelf, key, indent, lines: [] };
      } else {
        const val = parseYamlScalar(rawVal);
        shelf[key] = val;
        if (key === 'cover' && val) data.shelfCover = val;
      }
    }
  }

  flushMultiline();

  return {
    data,
    body,
    topKeys,
    shelfKeys,
    hasShelf,
    shelf: hasShelf ? shelf : null,
  };
}

function walkFiles(dir) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (IGNORED_FILES.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkFiles(full));
    else out.push(full);
  }
  return out;
}

function extractRefs(fmData, body) {
  const localRefs = new Set();
  const legacyRefs = new Set();
  const internalRoutes = new Set();

  const inspectUrl = (raw) => {
    if (!raw) return;
    let url = raw.trim().replace(/^<|>$/g, '');
    if (url.startsWith('download:')) url = url.slice('download:'.length);
    const clean = url.split('?')[0].split('#')[0].trim();
    if (!clean) return;
    if (/^(https?:|mailto:|tel:|data:|javascript:|\/\/)/i.test(clean)) return;
    if (clean.startsWith('/images/') || clean.startsWith('/files/')) {
      legacyRefs.add(clean);
      return;
    }
    if (clean.startsWith('/')) {
      internalRoutes.add(clean);
      return;
    }
    localRefs.add(clean);
  };

  if (fmData?.cover) inspectUrl(fmData.cover);
  if (fmData?.shelfCover) inspectUrl(fmData.shelfCover);

  // 先剥离 HTML 注释、围栏代码块（``` 与 ~~~）与行内代码，避免示例代码或注释误报断链
  const activeBody = body
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/^[ \t]*`{3,}[^\n]*\r?\n[\s\S]*?^[ \t]*`{3,}[ \t]*$/gm, '')
    .replace(/^[ \t]*~{3,}[^\n]*\r?\n[\s\S]*?^[ \t]*~{3,}[ \t]*$/gm, '')
    .replace(/```[\s\S]*?```/g, '')
    .replace(/`[^`\n]+`/g, '');

  // Markdown 图片与链接: 支持 ![alt](url "title") 与 ![alt](<./assets/my file.pdf> "title")
  for (const m of activeBody.matchAll(/!?\[[^\]]*\]\(\s*(?:<([^>]+)>|([^)\s]+))(?:\s+["'][^"']*["'])?\s*\)/g)) {
    inspectUrl(m[1] || m[2]);
  }
  // HTML src="..." / href="..."
  for (const m of activeBody.matchAll(/\b(?:src|href)\s*=\s*["']([^"']+)["']/gi)) {
    inspectUrl(m[1]);
  }

  return {
    refs: [...localRefs],
    legacyRefs: [...legacyRefs],
    internalRoutes: [...internalRoutes],
  };
}

function runHelperSelfTests() {
  // 1. Slug & URL encoding
  assert.equal(normalizePostId('2026-10-01-demo/index.md'), '2026-10-01-demo');
  assert.equal(normalizePostId('2026-11-24-note.md'), '2026-11-24-note');
  assert.equal(buildPostUrl('2026-10-01-demo'), '/blog/2026-10-01-demo/');
  assert.equal(buildPostUrl('notes/my post#1'), '/blog/notes/my%20post%231/');

  // 2. Strict calendar dates & deterministic Chinese date formatting
  assert.equal(isValidIsoDate('2026-11-25'), true);
  assert.equal(isValidIsoDate('2024-02-29'), true);
  assert.equal(isValidIsoDate('2026-02-29'), false);
  assert.equal(isValidIsoDate('2026-02-30'), false);
  assert.equal(isValidIsoDate('2026-13-01'), false);
  assert.equal(isValidIsoDate('not-a-date'), false);
  assert.equal(parseDate('2026-02-30').toISOString(), '2026-01-01T00:00:00.000Z');
  assert.equal(parseDate('invalid').toISOString(), '2026-01-01T00:00:00.000Z');
  assert.equal(formatChineseDate('2026-10-01', 2026), '10月1日');
  assert.equal(formatChineseDate('2025-10-01', 2026), '2025年10月1日');

  // 3. Word count & headings (both ``` and ~~~ fences)
  assert.equal(countWords('你好世界 hello world'), 6);
  assert.deepEqual(
    extractMarkdownHeadings(
      '## 第一节 `code`\n```md\n## 忽略反引号\n```\n~~~md\n## 忽略波浪线\n~~~\n## 第二节 [链接](https://a.com)\n## 第三节'
    ),
    ['第一节 code', '第二节 链接', '第三节']
  );

  // 4. WCAG contrast foreground & HEX validation
  assert.equal(isValidHexColor('#ce263c'), true);
  assert.equal(isValidHexColor('#abc'), true);
  assert.equal(isValidHexColor('red; background:url(x)'), false);
  assert.equal(isValidHexColor('#gggggg'), false);
  assert.equal(pickContrastForeground('#ce263c'), '#f7f8f9');
  assert.equal(pickContrastForeground('#000'), '#f7f8f9');
  assert.equal(pickContrastForeground('#f5f5f5'), '#1d1d1f');
  assert.equal(pickContrastForeground('#f0c84b'), '#1d1d1f');
  assert.equal(pickContrastForeground('#fff'), '#1d1d1f');

  // 5. Content feature detection (math / code / italic)
  assert.deepEqual(detectContentFeatures('纯中文正文，没有任何格式。'), {
    hasMath: false,
    hasCode: false,
    hasItalic: false,
  });
  assert.deepEqual(detectContentFeatures('花费 $35.00 到 $72.30，且 `const $x = 1`，以及 foo_bar_baz 标识符。'), {
    hasMath: false,
    hasCode: true,
    hasItalic: false,
  });
  assert.deepEqual(detectContentFeatures('行内公式 $E = mc^2$ 与 *斜体强调*'), {
    hasMath: true,
    hasCode: false,
    hasItalic: true,
  });
  assert.deepEqual(detectContentFeatures('* **加粗列表项**：不触发斜体，得分 `83.3*`'), {
    hasMath: false,
    hasCode: true,
    hasItalic: false,
  });
  assert.deepEqual(detectContentFeatures('~~~js\nconst a = "$not_math$";\n~~~'), {
    hasMath: false,
    hasCode: true,
    hasItalic: false,
  });

  // 6. Shelf meta & dimensions
  assert.equal(resolveShelfMeta({ title: '随笔', date: '2026-11-24' }), null);
  assert.equal(resolveShelfMeta({ shelf: null, title: '随笔', date: '2026-11-24' }), null);
  const paperAuto = resolveShelfMeta({
    shelf: { type: 'paper', domain: 'ai', color: 'red; evil:1' },
    title: 'Transformer',
    date: '2026-11-24',
  });
  assert.equal(paperAuto?.type, 'paper');
  assert.equal(paperAuto?.domain, 'AI');
  assert.equal(paperAuto?.color, null); // invalid CSS color rejected
  const validHexShelf = resolveShelfMeta({
    shelf: { type: 'book', color: '#ce263c' },
    title: 'DDIA',
    date: '2026-11-25',
  });
  assert.equal(validHexShelf?.color, '#ce263c');
  const paperRedundant = resolveShelfMeta({
    shelf: { type: 'paper', domain: 'Papers' },
    title: 'Plain Paper',
    date: '2026-11-24',
  });
  assert.equal(paperRedundant?.type, 'paper');
  assert.equal(paperRedundant?.domain, null);
  assert.ok(computeShelfDimensions({ type: 'paper', pages: 15 }).spineWidth <= 16);
  assert.ok(
    computeShelfDimensions({ type: 'book', pages: 1120 }).spineWidth >
      computeShelfDimensions({ type: 'book', pages: 250 }).spineWidth
  );
  assert.equal(computeShelfDimensions({ type: 'book' }).spineWidth, 56);
  assert.equal(computeShelfDimensions({ type: 'paper' }).spineWidth, 12);

  // 7. Frontmatter parser edge cases ("value" # comment, escaped quotes, multiline)
  const parsedFm = parseFrontmatter([
    '---',
    'title: "Say \\"Hello\\" # not a comment" # trailing comment',
    'date: 2026-11-25 # inline comment',
    'cover: "./assets/a.png" # trailing comment',
    'description: >-',
    '  第一行摘要',
    '  第二行摘要',
    'shelf:',
    '  type: book # comment',
    '  color: "#ce263c" # comment',
    '---',
    '正文',
  ].join('\n'));
  assert.equal(parsedFm.data?.title, 'Say "Hello" # not a comment');
  assert.equal(parsedFm.data?.date, '2026-11-25');
  assert.equal(parsedFm.data?.cover, './assets/a.png');
  assert.equal(parsedFm.data?.description, '第一行摘要\n第二行摘要');
  assert.equal(parsedFm.shelf?.type, 'book');
  assert.equal(parsedFm.shelf?.color, '#ce263c');

  // 8. Rehype plugin self-tests (Callouts, Inline attachment rewrite, String className, Exact host match)
  const transform = rehypeBlogContent();

  const noteWithTitle = {
    type: 'root',
    children: [
      {
        type: 'element',
        tagName: 'blockquote',
        properties: {},
        children: [
          {
            type: 'element',
            tagName: 'p',
            properties: {},
            children: [
              { type: 'text', value: '[!NOTE] [例] 求 ' },
              { type: 'element', tagName: 'span', properties: { className: ['katex'] }, children: [] },
              { type: 'text', value: ' 阶行列式\n计算步骤' },
            ],
          },
        ],
      },
    ],
  };
  transform(noteWithTitle, {});
  const bq1 = noteWithTitle.children[0];
  assert.deepEqual(bq1.properties.className, ['callout', 'callout-note']);
  assert.deepEqual(bq1.children[0].properties.className, ['callout-title']);
  assert.equal(bq1.children[0].children.length, 3);
  assert.equal(bq1.children[1].children[0].value, '计算步骤');

  const noteBare = {
    type: 'root',
    children: [
      {
        type: 'element',
        tagName: 'blockquote',
        properties: {},
        children: [
          {
            type: 'element',
            tagName: 'p',
            properties: {},
            children: [{ type: 'text', value: '[!NOTE]\n直接显示内容' }],
          },
        ],
      },
    ],
  };
  transform(noteBare, {});
  const bq2 = noteBare.children[0];
  assert.deepEqual(bq2.properties.className, ['callout', 'callout-note']);
  assert.equal(bq2.children.length, 1);
  assert.equal(bq2.children[0].children[0].value, '直接显示内容');

  for (const legacy of ['[!TIP] 技巧\n正文', '[!WARNING] 警告\n正文', '[!NOTE CALLOUT-ICON-ONLY]\n正文']) {
    const legacyTree = {
      type: 'root',
      children: [
        {
          type: 'element',
          tagName: 'blockquote',
          properties: {},
          children: [
            {
              type: 'element',
              tagName: 'p',
              properties: {},
              children: [{ type: 'text', value: legacy }],
            },
          ],
        },
      ],
    };
    transform(legacyTree, {});
    assert.equal(legacyTree.children[0].properties.className, undefined);
  }

  // Inline attachment link rewrite (must rewrite ./assets/guide.pdf#page=2 inside sentence!)
  const fakePostPath = path.join(POSTS_DIR, '2026-07-20-my-wisdom-tooth-extraction-experience', 'index.md');
  const inlineAssetTree = {
    type: 'root',
    children: [
      {
        type: 'element',
        tagName: 'p',
        properties: {},
        children: [
          { type: 'text', value: '详见 ' },
          {
            type: 'element',
            tagName: 'a',
            properties: { href: './assets/wisdom-tooth-care-guide.pdf#page=2' },
            children: [{ type: 'text', value: '护理指南' }],
          },
          { type: 'text', value: ' 第二页。' },
        ],
      },
    ],
  };
  transform(inlineAssetTree, { path: fakePostPath });
  assert.equal(inlineAssetTree.children[0].tagName, 'p');
  assert.equal(
    inlineAssetTree.children[0].children[1].properties.href,
    '/post-assets/2026-07-20-my-wisdom-tooth-extraction-experience/assets/wisdom-tooth-care-guide.pdf#page=2'
  );

  // String className on raw HTML external link & exact host matching
  const linkTree = {
    type: 'root',
    children: [
      {
        type: 'element',
        tagName: 'a',
        properties: { href: 'https://github.com/F10w-0x00', className: 'raw-btn' },
        children: [{ type: 'text', value: 'GH' }],
      },
      {
        type: 'element',
        tagName: 'a',
        properties: { href: 'https://evil-f10w-0x00.github.io.attacker.com/phish' },
        children: [{ type: 'text', value: 'Spoof' }],
      },
      {
        type: 'element',
        tagName: 'a',
        properties: { href: 'https://f10w-0x00.github.io/blog/' },
        children: [{ type: 'text', value: 'Self' }],
      },
    ],
  };
  transform(linkTree, {});
  assert.ok(Array.isArray(linkTree.children[0].properties.className));
  assert.ok(linkTree.children[0].properties.className.includes('raw-btn'));
  assert.ok(linkTree.children[0].properties.className.includes('external-link-with-favicon'));
  assert.equal(linkTree.children[1].properties.rel, 'noopener noreferrer');
  assert.equal(linkTree.children[1].properties['data-link-reading-kind'], 'external');
  assert.equal(linkTree.children[2].properties.target, undefined);

  // 9. Shelf 3D layout & hash decode stress tests (N = 0, 1, 2, 6, 7, 50, 200)
  assert.equal(safeDecodeShelfHash('#shelf=ddia'), 'ddia');
  assert.equal(safeDecodeShelfHash('#shelf=%E4%B8%AD%E6%96%87'), '中文');
  assert.equal(safeDecodeShelfHash('#shelf=%E0%A4%A'), null); // malformed URI never throws
  assert.equal(safeDecodeShelfHash('#other=1'), null);
  assert.equal(safeDecodeShelfHash(''), null);

  assert.equal(computeDynamicCullRadius(0, 720), 0);
  assert.equal(computeDynamicCullRadius(1, 720), 0);
  assert.equal(computeDynamicCullRadius(2, 720), 1);
  assert.equal(computeDynamicCullRadius(6, 720), 5);
  assert.ok(computeDynamicCullRadius(200, 1720) > computeDynamicCullRadius(200, 720));

  for (const count of [0, 1, 2, 6, 7, 50, 200]) {
    const geos = Array.from({ length: count }, (_, i) =>
      buildSlotGeometry(
        {
          type: i % 3 === 0 ? 'paper' : 'book',
          spineWidth: i % 3 === 0 ? 12 + (i % 5) : 44 + ((i * 7) % 36),
          heightScale: i % 3 === 0 ? 1.03 : 0.98,
          coverRatio: i % 3 === 0 ? 0.77 : 0.74,
        },
        420,
        1
      )
    );

    const t0 = performance.now();
    const center = count > 0 ? Math.floor(count / 2) : 0;
    const isInf = count >= 7;
    const radius = computeDynamicCullRadius(count, 720);
    const poses = computeWindowLayout(geos, center, { isInfinite: isInf, cullRadius: radius, scale: 1 });
    const elapsedMs = performance.now() - t0;

    if (count === 0) {
      assert.equal(poses.size, 0);
      continue;
    }

    assert.ok(poses.size <= 2 * radius + 1, `N=${count} pose window must stay O(1)`);
    assert.ok(elapsedMs < 50, `N=${count} layout took ${elapsedMs.toFixed(1)}ms (expected <50ms)`);

    const ordered = [...poses.entries()].sort((a, b) => a[0] - b[0]).map(([, p]) => p);
    for (let k = 0; k < ordered.length; k++) {
      const p = ordered[k];
      assert.ok(
        Number.isFinite(p.x) && Number.isFinite(p.z) && Number.isFinite(p.minX) && Number.isFinite(p.maxX),
        `N=${count} pose ${k} contains NaN/Infinity`
      );
      if (k > 0) {
        assert.ok(ordered[k - 1].maxX <= p.minX + 1e-6, `N=${count} overlapping slots at ${k - 1} -> ${k}`);
      }
    }
  }
}

runHelperSelfTests();

// 校验根依赖 katex 与 rehype-katex 实际解析的 katex 版本严格一致（防 HTML/CSS 类名错配）
function findPackageJson(entryPath) {
  let dir = path.dirname(entryPath);
  while (true) {
    const candidate = path.join(dir, 'package.json');
    if (fs.existsSync(candidate)) {
      const pkg = JSON.parse(fs.readFileSync(candidate, 'utf8'));
      if (pkg.name === 'katex') return pkg;
    }
    const parent = path.dirname(dir);
    if (parent === dir) break;
    dir = parent;
  }
  throw new Error(`Unable to locate katex package.json from ${entryPath}`);
}

const errors = [];
const warnings = [];
let postCount = 0;
let draftCount = 0;

try {
  const req = createRequire(import.meta.url);
  const rootKatexVersion = findPackageJson(req.resolve('katex')).version;
  const rehypeKatexEntry = req.resolve('rehype-katex');
  const rehypeKatexVersion = findPackageJson(req.resolve('katex', { paths: [rehypeKatexEntry] })).version;
  if (rootKatexVersion !== rehypeKatexVersion) {
    errors.push(
      `[katex-version-drift] 根依赖 katex (${rootKatexVersion}) 与 rehype-katex 解析的 katex (${rehypeKatexVersion}) 版本不一致，会导致 HTML 与 CSS 类名错配`
    );
  }
} catch (err) {
  errors.push(`[katex-version-drift] 校验 katex 版本一致性失败: ${err.message}`);
}

if (!fs.existsSync(POSTS_DIR)) {
  console.error('错误: 未找到 posts/ 目录');
  process.exit(1);
}

// 校验 rehype 外链图标映射表中的所有本地图标文件均真实存在
for (const [domain, iconPath] of Object.entries(FAVICON_MAP)) {
  const absIcon = path.resolve(PUBLIC_DIR, iconPath.replace(/^\/+/, ''));
  if (!absIcon.startsWith(PUBLIC_DIR + path.sep) || !fs.existsSync(absIcon) || !fs.statSync(absIcon).isFile()) {
    errors.push(`[rehype-blog-content] FAVICON_MAP 中 ${domain} 指向的图标不存在: ${iconPath}`);
  }
}

const allFilesInPosts = walkFiles(POSTS_DIR);
const mdFiles = allFilesInPosts.filter((f) => {
  if (!f.endsWith('.md')) return false;
  const relParts = path.relative(POSTS_DIR, f).split(path.sep);
  return !relParts.includes('assets');
});

// 第一遍：收集并检测精确 / 大小写不敏感的 Slug 碰撞
const slugOwner = new Map();
const lowerSlugOwner = new Map();
const publishedSlugs = new Set();
const allSlugs = new Set();
const parsedPosts = [];

for (const mdPath of mdFiles) {
  postCount++;
  const relFromPosts = path.relative(POSTS_DIR, mdPath).replace(/\\/g, '/');
  const relMd = path.relative(ROOT, mdPath).replace(/\\/g, '/');
  const slug = normalizePostId(relFromPosts);
  const lowerSlug = slug.toLowerCase();

  if (slugOwner.has(slug)) {
    errors.push(`[${relMd}] Slug 冲突：与 "${slugOwner.get(slug)}" 映射到相同路由 /blog/${slug}/`);
  } else {
    slugOwner.set(slug, relMd);
  }

  if (lowerSlugOwner.has(lowerSlug) && lowerSlugOwner.get(lowerSlug) !== relMd && slugOwner.get(slug) === relMd) {
    errors.push(
      `[${relMd}] 跨平台大小写 Slug 冲突：与 "${lowerSlugOwner.get(lowerSlug)}" 在大小写不敏感文件系统上会碰撞`
    );
  } else {
    lowerSlugOwner.set(lowerSlug, relMd);
  }

  const raw = fs.readFileSync(mdPath, 'utf8');
  const parsed = parseFrontmatter(raw);
  const isDraft = parsed.data?.draft === 'true';
  if (isDraft) draftCount++;
  allSlugs.add(slug);
  if (!isDraft) publishedSlugs.add(slug);

  parsedPosts.push({ mdPath, relMd, slug, isDraft, parsed });
}

// 第二遍：校验 Frontmatter、站内链接、本地资源、软链逃逸与孤儿文件
for (const { mdPath, relMd, isDraft, parsed } of parsedPosts) {
  const { data, body, topKeys, shelfKeys, hasShelf, shelf } = parsed;

  if (!data) {
    errors.push(`[${relMd}] 缺少 YAML Frontmatter`);
    continue;
  }
  for (const k of topKeys) {
    if (!ALLOWED_TOP_KEYS.has(k)) {
      errors.push(`[${relMd}] 存在未定义或已废弃的 Frontmatter 字段: "${k}"（允许: ${[...ALLOWED_TOP_KEYS].join(', ')}）`);
    }
  }
  if (hasShelf) {
    if (data.shelf && data.shelf !== '') {
      errors.push(`[${relMd}] shelf 必须写成对象块（含 type: book 或 type: paper），不支持单行简写: "${data.shelf}"`);
    }
    if (shelf?.type !== 'book' && shelf?.type !== 'paper') {
      errors.push(`[${relMd}] 配置了 shelf 但缺少合法的 shelf.type（必须为 book 或 paper）`);
    }
    for (const sk of shelfKeys) {
      if (!ALLOWED_SHELF_KEYS.has(sk)) {
        errors.push(`[${relMd}] 存在未定义或已废弃的 shelf 字段: "shelf.${sk}"（允许: ${[...ALLOWED_SHELF_KEYS].join(', ')}）`);
      }
    }
    if (shelf?.color && !HEX_COLOR_RE.test(shelf.color)) {
      errors.push(`[${relMd}] shelf.color 格式非法（必须为 #RGB 或 #RRGGBB）: "${shelf.color}"`);
    }
    if (shelf?.pages !== undefined && shelf.pages !== '') {
      const n = Number(shelf.pages);
      if (!Number.isInteger(n) || n <= 0) {
        errors.push(`[${relMd}] shelf.pages 必须为正整数: "${shelf.pages}"`);
      }
    }
    if (shelf?.order !== undefined && shelf.order !== '') {
      const n = Number(shelf.order);
      if (!Number.isInteger(n)) {
        errors.push(`[${relMd}] shelf.order 必须为整数: "${shelf.order}"`);
      }
    }
  }
  if (!data.title) {
    errors.push(`[${relMd}] 缺少必填字段 title`);
  }
  if (!data.date || !isValidIsoDate(data.date)) {
    errors.push(`[${relMd}] 日期字段 date 缺失或非合法公历日期: "${data.date || ''}"`);
  }

  const postDir = path.dirname(mdPath);
  const { refs, legacyRefs, internalRoutes } = extractRefs(data, body);
  const resolvedReferenced = new Set();

  for (const legacy of legacyRefs) {
    warnings.push(`[${relMd}] 仍使用了旧版全局路径 "${legacy}"，建议移入本文 ./assets/ 目录`);
  }

  // 校验站内路由与 public/ 资产引用
  for (const route of internalRoutes) {
    if (route === '/' || route === '/blog' || route === '/blog/' || route === '/rss.xml') continue;

    if (route.startsWith('/blog/')) {
      const targetRaw = route.slice('/blog/'.length).replace(/\/+$/, '');
      let targetSlug = targetRaw;
      try {
        targetSlug = targetRaw.split('/').map(decodeURIComponent).join('/');
      } catch {}
      const validSet = isDraft ? allSlugs : publishedSlugs;
      if (!validSet.has(targetSlug)) {
        errors.push(`[${relMd}] 站内文章链接目标不存在或指向草稿: "${route}"`);
      }
      continue;
    }

    // 其余根路径资产（如 /favicons/...、/avatar.png）校验是否存在于 public/
    let decodedRoute = route;
    try {
      decodedRoute = decodeURIComponent(route);
    } catch {}
    const absPublic = path.resolve(PUBLIC_DIR, decodedRoute.replace(/^\/+/, ''));
    if (!absPublic.startsWith(PUBLIC_DIR + path.sep) || !fs.existsSync(absPublic) || !fs.statSync(absPublic).isFile()) {
      errors.push(`[${relMd}] 引用的站内公共资源不存在于 public/: "${route}"`);
      continue;
    }
    const realPublicTarget = fs.realpathSync(absPublic);
    if (!realPublicTarget.startsWith(REAL_PUBLIC_DIR + path.sep)) {
      errors.push(`[${relMd}] 公共资源软链越界 public/ 目录: "${route}"`);
    }
  }

  for (const ref of refs) {
    let decoded = ref;
    try {
      decoded = decodeURIComponent(ref);
    } catch {}
    const absTarget = path.resolve(postDir, decoded);
    if (!absTarget.startsWith(POSTS_DIR + path.sep)) {
      errors.push(`[${relMd}] 资源路径越界 posts/ 目录: "${ref}"`);
      continue;
    }
    if (!fs.existsSync(absTarget) || !fs.statSync(absTarget).isFile()) {
      errors.push(`[${relMd}] 引用的本地资源不存在: "${ref}"`);
      continue;
    }
    const realTarget = fs.realpathSync(absTarget);
    if (!realTarget.startsWith(REAL_POSTS_DIR + path.sep)) {
      errors.push(`[${relMd}] 本地资源软链越界 posts/ 目录: "${ref}"`);
      continue;
    }
    resolvedReferenced.add(path.normalize(absTarget));

    const stat = fs.statSync(realTarget);
    const ext = path.extname(absTarget).toLowerCase();
    if (IMAGE_EXTS.has(ext) && stat.size > MAX_IMAGE_BYTES) {
      warnings.push(`[${relMd}] 图片体积偏大 (${formatMB(stat.size)} > 3 MB): ${ref}`);
    } else if (!IMAGE_EXTS.has(ext) && stat.size > MAX_ATTACHMENT_BYTES) {
      warnings.push(`[${relMd}] 附件体积偏大 (${formatMB(stat.size)} > 15 MB)，建议改用 GitHub Releases: ${ref}`);
    }
  }

  // 若该文章位于独立子目录盒子（该目录仅含这 1 篇 .md，无论是否叫 index.md），检查盒内孤儿文件
  if (postDir !== POSTS_DIR) {
    const siblingMds = fs.readdirSync(postDir).filter((f) => f.endsWith('.md'));
    if (siblingMds.length === 1) {
      const bundleFiles = walkFiles(postDir).filter((f) => path.normalize(f) !== path.normalize(mdPath));
      for (const bf of bundleFiles) {
        if (!resolvedReferenced.has(path.normalize(bf))) {
          const relOrphan = path.relative(ROOT, bf).replace(/\\/g, '/');
          warnings.push(`[${relMd}] 发现未被引用的孤儿资源: ${relOrphan}`);
        }
      }
    }
  }
}

console.log(`博客内容体检完成：共扫描 ${postCount} 篇文章（其中草稿 ${draftCount} 篇）`);

if (warnings.length > 0) {
  console.log(`\n警告 (${warnings.length}):`);
  for (const w of warnings) console.log(`  - ${w}`);
}

if (errors.length > 0) {
  console.error(`\n错误 (${errors.length}):`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

console.log('状态: PASS（0 Slug 冲突，0 断链，0 软链越界，0 异常 Frontmatter，核心与 3D 书架引擎自检通过）');

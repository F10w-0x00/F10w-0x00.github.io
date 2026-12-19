#!/usr/bin/env node
// scripts/verify-dist.mjs
// 构建产物门禁验证：校验 dist/ 关键文件、零外链 CDN、全站零断链、首页 3D 书架零 JS 降级与无障碍不变量、RSS XML 合法性及冷启动体积预算

import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { normalizePostId } from '../src/utils/post-helpers.mjs';

const ROOT = process.cwd();
const DIST_DIR = path.join(ROOT, 'dist');
const POSTS_DIR = path.join(ROOT, 'posts');
const SITE_ORIGIN = 'https://f10w-0x00.github.io';

const HOME_FCP_BROTLI_BUDGET = 13 * 1024; // <= 13 KB (single 14 KB TCP initcwnd)
const ARCHIVE_CSS_BROTLI_BUDGET = 5.5 * 1024; // <= 5.5 KB CSS br on /blog/
const PLAIN_POST_CSS_BROTLI_BUDGET = 7.2 * 1024; // <= 7.2 KB CSS br on plain blog posts (essay-length independent)
// Classes renamed with a `katex-` prefix in KaTeX 0.19+ (checked bidirectionally between rendered HTML and inlined CSS)
const KATEX_DRIFT_BASE_CLASSES = [
  'accent', 'base', 'fix', 'hbox', 'hdashline', 'hline', 'inner', 'newline',
  'overlay', 'overline', 'root', 'rule', 'sizing', 'smash', 'sout', 'stretchy',
  'strut', 'tag', 'thinbox', 'underline', 'vbox',
];
const KATEX_DRIFT_CLASS_SET = new Set([
  ...KATEX_DRIFT_BASE_CLASSES,
  ...KATEX_DRIFT_BASE_CLASSES.map((c) => `katex-${c}`),
]);

function extractKatexHtmlClasses(html) {
  const used = new Set();
  const marker = '<span class="katex-html"';
  let pos = 0;
  while ((pos = html.indexOf(marker, pos)) !== -1) {
    let i = pos;
    let depth = 0;
    while (i < html.length) {
      const nextOpen = html.indexOf('<span', i);
      const nextClose = html.indexOf('</span>', i);
      if (nextClose === -1) break;
      if (nextOpen !== -1 && nextOpen < nextClose) {
        const tagEnd = html.indexOf('>', nextOpen);
        if (tagEnd === -1) break;
        const openTag = html.slice(nextOpen, tagEnd + 1);
        const classMatch = openTag.match(/\bclass\s*=\s*"([^"]*)"/i);
        if (classMatch) {
          for (const tok of classMatch[1].split(/\s+/)) {
            if (tok) used.add(tok);
          }
        }
        depth++;
        i = tagEnd + 1;
      } else {
        depth--;
        i = nextClose + 7;
        if (depth <= 0) break;
      }
    }
    pos = i;
  }
  return used;
}

const errors = [];
const warnings = [];

function walkFiles(dir) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkFiles(full));
    else out.push(full);
  }
  return out;
}

function decodeHtmlEntities(str) {
  return String(str)
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>');
}

function formatKB(bytes) {
  return `${(bytes / 1024).toFixed(2)} KB`;
}

function measureCompressed(buf) {
  return {
    raw: buf.length,
    gz: zlib.gzipSync(buf, { level: 9 }).length,
    br: zlib.brotliCompressSync(buf, {
      params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 11 },
    }).length,
  };
}

function resolveDistPath(urlPath) {
  const clean = decodeHtmlEntities(urlPath).split('?')[0].split('#')[0];
  if (!clean.startsWith('/')) return null;

  const segments = clean
    .split('/')
    .filter(Boolean)
    .map((s) => {
      try {
        return decodeURIComponent(s);
      } catch {
        return s;
      }
    });

  if (segments.length === 0) {
    const rootIndex = path.join(DIST_DIR, 'index.html');
    return fs.existsSync(rootIndex) ? rootIndex : null;
  }

  const direct = path.resolve(DIST_DIR, ...segments);
  if (!direct.startsWith(DIST_DIR + path.sep)) return null;

  if (fs.existsSync(direct) && fs.statSync(direct).isFile()) return direct;

  const dirIndex = path.join(direct, 'index.html');
  if (fs.existsSync(dirIndex) && fs.statSync(dirIndex).isFile()) return dirIndex;

  return null;
}

function collectDraftSlugs() {
  const drafts = new Set();
  if (!fs.existsSync(POSTS_DIR)) return drafts;
  for (const file of walkFiles(POSTS_DIR)) {
    if (!file.endsWith('.md')) continue;
    const relParts = path.relative(POSTS_DIR, file).split(path.sep);
    if (relParts.includes('assets')) continue;
    const raw = fs.readFileSync(file, 'utf8');
    const fm = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
    if (fm && /^\s*draft\s*:\s*true(?:\s|#|$)/m.test(fm[1])) {
      drafts.add(normalizePostId(path.relative(POSTS_DIR, file)));
    }
  }
  return drafts;
}

if (!fs.existsSync(DIST_DIR)) {
  console.error('错误: 未找到 dist/ 目录，请先执行 pnpm build');
  process.exit(1);
}

// 1. 必备核心文件存在性
for (const reqFile of ['index.html', 'blog/index.html', '404.html', 'rss.xml', '.nojekyll']) {
  const full = path.join(DIST_DIR, reqFile);
  if (!fs.existsSync(full) || !fs.statSync(full).isFile()) {
    errors.push(`[required] 缺少必备产物文件: dist/${reqFile}`);
  }
}

const allDistFiles = walkFiles(DIST_DIR);
const htmlFiles = allDistFiles.filter((f) => f.endsWith('.html'));
const cssFiles = allDistFiles.filter((f) => f.endsWith('.css'));
const jsFiles = allDistFiles.filter((f) => f.endsWith('.js'));

// 2. 扫描全站 HTML：零外链运行时 CDN 泄露 + 全站零站内断链/缺失资产
const checkedLocalAssets = new Set();
for (const htmlPath of htmlFiles) {
  const relHtml = path.relative(DIST_DIR, htmlPath).replace(/\\/g, '/');
  const html = fs.readFileSync(htmlPath, 'utf8');

  // 2a. 外链 <script src="http..."> 禁令
  for (const m of html.matchAll(/<script\b[^>]*\bsrc\s*=\s*["']([^"']+)["'][^>]*>/gi)) {
    const src = m[1].trim();
    if (/^(?:https?:)?\/\//i.test(src)) {
      errors.push(`[cdn-leak] ${relHtml} 引入了外部脚本: ${src}`);
    }
  }

  // 2b. 外链 <link> 运行时资源禁令（允许 canonical / alternate 指向本站）
  for (const m of html.matchAll(/<link\b[^>]*>/gi)) {
    const tag = m[0];
    const relMatch = tag.match(/\brel\s*=\s*["']([^"']+)["']/i);
    const hrefMatch = tag.match(/\bhref\s*=\s*["']([^"']+)["']/i);
    if (!hrefMatch) continue;
    const rel = (relMatch ? relMatch[1] : '').toLowerCase();
    const href = hrefMatch[1].trim();
    if (/^(?:https?:)?\/\//i.test(href)) {
      const isAllowedMetaLink =
        (rel === 'canonical' || rel === 'alternate') && href.startsWith(SITE_ORIGIN);
      if (!isAllowedMetaLink) {
        errors.push(`[cdn-leak] ${relHtml} 引入了外部 <link rel="${rel}">: ${href}`);
      }
    }
  }

  // 2c. 外链 <img src="http..."> 禁令（确保图片/图标 100% 自托管）
  for (const m of html.matchAll(/<img\b[^>]*\bsrc\s*=\s*["']([^"']+)["'][^>]*>/gi)) {
    const src = m[1].trim();
    if (/^(?:https?:)?\/\//i.test(src)) {
      errors.push(`[cdn-leak] ${relHtml} 包含外链图片（非自托管）: ${src}`);
    }
  }

  // 2d. 内联 <style> 禁止外部 url(http...) 或 @import url(http...)，并校验内联 CSS 中所有字体/资源 url() 路径有效
  const inlineStyles = [];
  for (const m of html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)) {
    const cssText = m[1]
      .replace(/data:image\/svg\+xml[^)"']+/gi, '')
      .replace(/https?:\/\/www\.w3\.org\/(?:2000\/svg|1999\/xlink|1998\/Math\/MathML)/gi, '');
    inlineStyles.push(cssText);
    const extUrl = cssText.match(/(?:@import\s+(?:url\()?["']?|url\(\s*["']?)(?:https?:)?\/\/[^)"'\s]+/i);
    if (extUrl) {
      errors.push(`[cdn-leak] ${relHtml} 内联样式包含外部资产 URL: ${extUrl[0]}`);
    }
    for (const um of cssText.matchAll(/url\(\s*["']?([^)"'\s]+)["']?\s*\)/gi)) {
      const ref = um[1].trim();
      if (!ref || ref.startsWith('data:') || ref.startsWith('#') || /^(?:https?:)?\/\//i.test(ref)) continue;
      if (!ref.startsWith('/')) {
        errors.push(`[broken-css-url] ${relHtml} 内联样式存在未改写的相对资源路径: "${ref}"`);
        continue;
      }
      if (!checkedLocalAssets.has(ref)) {
        if (!resolveDistPath(ref)) {
          errors.push(`[broken-css-url] ${relHtml} 内联样式引用了不存在的站内资源: "${ref}"`);
        } else {
          checkedLocalAssets.add(ref);
        }
      }
    }
  }

  // 2d-katex. 校验 KaTeX 零编译报错，且内联 CSS 双向覆盖渲染 HTML 实际用到的全部易漂移类名（防 0.16 vs 0.19+ 错配）
  const htmlNoRawText = html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '')
    .replace(/<pre\b[^>]*>[\s\S]*?<\/pre>/gi, '');
  if (/<[^>]*\bclass\s*=\s*["'][^"']*\bkatex-error\b/i.test(htmlNoRawText)) {
    errors.push(`[katex] ${relHtml} 存在未成功渲染的 .katex-error 公式`);
  }
  const usedKatexClasses = extractKatexHtmlClasses(htmlNoRawText);
  if (usedKatexClasses.size > 0) {
    const allInlineCss = inlineStyles.join('\n');
    const missingClasses = [];
    for (const cls of usedKatexClasses) {
      if (!KATEX_DRIFT_CLASS_SET.has(cls)) continue;
      const selectorRe = new RegExp(`\\.${cls}(?![A-Za-z0-9_-])`);
      if (!selectorRe.test(allInlineCss)) {
        missingClasses.push(cls);
      }
    }
    if (missingClasses.length > 0) {
      errors.push(
        `[katex-css-mismatch] ${relHtml} 渲染的 KaTeX HTML 使用了内联 CSS 中缺失的类: ${missingClasses.sort().join(', ')}（疑似 katex 与 rehype-katex 版本错配）`
      );
    }
  }

  // 2e. 校验所有根相对路径 href / src / srcset 均解析到 dist/ 内真实文件（先剥离 script/style/pre 防代码块误报）
  const htmlMarkupOnly = html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '')
    .replace(/<pre\b[^>]*>[\s\S]*?<\/pre>/gi, '');

  const localAttrUrls = [];
  for (const m of htmlMarkupOnly.matchAll(/\b(?:href|src)\s*=\s*(?:"(\/[^"]*)"|'(\/[^']*)')/gi)) {
    const u = m[1] || m[2];
    if (u && !u.startsWith('//')) localAttrUrls.push(u);
  }
  for (const m of htmlMarkupOnly.matchAll(/\b(?:srcset|imagesrcset)\s*=\s*(?:"([^"]*)"|'([^']*)')/gi)) {
    const rawSet = m[1] || m[2] || '';
    for (const part of rawSet.split(',')) {
      const candidate = part.trim().split(/\s+/)[0];
      if (candidate && candidate.startsWith('/') && !candidate.startsWith('//')) {
        localAttrUrls.push(candidate);
      }
    }
  }

  for (const u of localAttrUrls) {
    const cacheKey = `${u}`;
    if (checkedLocalAssets.has(cacheKey)) continue;
    const resolved = resolveDistPath(u);
    if (!resolved) {
      errors.push(`[broken-link] ${relHtml} 引用了不存在的站内路径: "${u}"`);
    } else {
      checkedLocalAssets.add(cacheKey);
    }
  }

  // 2f. 校验文章左侧目录每个 #id 锚点均存在于当前 HTML 文档
  const docIds = new Set();
  for (const m of htmlMarkupOnly.matchAll(/\bid\s*=\s*(?:"([^"]+)"|'([^']+)')/gi)) {
    const rawId = decodeHtmlEntities(m[1] || m[2] || '');
    if (rawId) docIds.add(rawId);
  }
  for (const m of htmlMarkupOnly.matchAll(/<a\b[^>]*\bclass\s*=\s*["'][^"']*\barticle-toc-link\b[^"']*["'][^>]*\bhref\s*=\s*["']#([^"']+)["'][^>]*>/gi)) {
    const rawFrag = decodeHtmlEntities(m[1] || '');
    let decodedFrag = rawFrag;
    try {
      decodedFrag = decodeURIComponent(rawFrag);
    } catch {}
    if (!docIds.has(rawFrag) && !docIds.has(decodedFrag)) {
      errors.push(`[toc-anchor] ${relHtml} 目录链接 "#${rawFrag}" 未在同页找到对应 id`);
    }
  }
}

// 3. 扫描外部 CSS / JS 产物：零外链 CDN 泄露
for (const assetPath of [...cssFiles, ...jsFiles]) {
  const rel = path.relative(DIST_DIR, assetPath).replace(/\\/g, '/');
  const content = fs.readFileSync(assetPath, 'utf8');
  const scrubbed = content
    .replace(/https?:\/\/www\.w3\.org\/(?:2000\/svg|1999\/xlink|1998\/Math\/MathML)/gi, '')
    .replace(/https?:\/\/f10w-0x00\.github\.io/gi, '');

  if (assetPath.endsWith('.css')) {
    const extMatch = scrubbed.match(/(?:@import\s+(?:url\()?["']?|url\(\s*["']?)(?:https?:)?\/\/[^)"'\s]+/i);
    if (extMatch) {
      errors.push(`[cdn-leak] ${rel} 包含外部 CSS URL: ${extMatch[0]}`);
    }
  } else {
    const extMatch = scrubbed.match(/https?:\/\/[^\s"'`)]+/i);
    if (extMatch) {
      errors.push(`[cdn-leak] ${rel} 包含外部脚本 URL: ${extMatch[0]}`);
    }
  }
}

// 4. 首页 3D 书架静态 HTML 不变量校验
const homeHtmlPath = path.join(DIST_DIR, 'index.html');
if (fs.existsSync(homeHtmlPath)) {
  const homeHtml = fs.readFileSync(homeHtmlPath, 'utf8');

  if (/class\s*=\s*["'][^"']*\bshelf-topbar\b[^"']*["']/i.test(homeHtml)) {
    errors.push('[shelf-ui] dist/index.html 仍存在已移除的 .shelf-topbar 顶栏');
  }

  if (/<template\b[^>]*id\s*=\s*["']shelf-modal-art-/i.test(homeHtml)) {
    errors.push('[shelf-perf] dist/index.html 仍存在冗余的 <template id="shelf-modal-art-*">');
  }

  if (/jetbrains-mono[^"'\s)]*\.woff2/i.test(homeHtml)) {
    errors.push('[shelf-perf] dist/index.html 意外加载了 JetBrains Mono 字体');
  }

  if (/KaTeX_[^"'\s)]*\.woff2|katex\.min\.css/i.test(homeHtml)) {
    errors.push('[shelf-perf] dist/index.html 意外加载了 KaTeX 样式/字体');
  }

  // 检查是否包含 aria-hidden="true" 的可聚焦书架槽位（防 aria-hidden-focus 违规）
  const slotOpenTags = [...homeHtml.matchAll(/<div\b[^>]*\bdata-shelf-slot\b[^>]*>/gi)];
  for (const m of slotOpenTags) {
    if (/\baria-hidden\s*=\s*["']true["']/i.test(m[0])) {
      errors.push('[shelf-a11y] dist/index.html 中存在带 aria-hidden="true" 的 SSR 书架槽位（应仅 1× 渲染真实项）');
    }
  }

  // 校验 shelf-items-data JSON 载荷及零 JS 可点击链接
  const jsonMatch = homeHtml.match(
    /<script\b[^>]*id\s*=\s*["']shelf-items-data["'][^>]*>([\s\S]*?)<\/script>/i
  );
  if (jsonMatch) {
    const rawJson = jsonMatch[1];
    if (rawJson.includes('<')) {
      errors.push('[shelf-xss] #shelf-items-data JSON 中存在未转义的 "<" 字符');
    }
    let parsedItems = [];
    try {
      parsedItems = JSON.parse(rawJson);
      if (!Array.isArray(parsedItems)) throw new Error('not an array');
    } catch (e) {
      errors.push(`[shelf-json] #shelf-items-data JSON 解析失败: ${e.message}`);
    }

    // 校验 1× 渲染且每一项均具备真实 <a href="..." class="shelf-hit">（零 JS 降级与爬虫可索引）
    if (slotOpenTags.length !== parsedItems.length) {
      errors.push(
        `[shelf-dom] SSR 槽位数量 (${slotOpenTags.length}) 与逻辑条目数 (${parsedItems.length}) 不一致（应为 1× 渲染）`
      );
    }

    const hitLinkTags = [...homeHtml.matchAll(/<a\b[^>]*\bclass\s*=\s*["'][^"']*\bshelf-hit\b[^"']*["'][^>]*>/gi)].map(
      (m) => m[0]
    );
    for (const item of parsedItems) {
      const hasLink = hitLinkTags.some((tag) => {
        const hrefM = tag.match(/\bhref\s*=\s*["']([^"']+)["']/i);
        return hrefM && decodeHtmlEntities(hrefM[1]) === item.url;
      });
      if (!hasLink) {
        errors.push(`[shelf-nojs] 首页缺少指向 ${item.url} 的真实 <a class="shelf-hit"> 链接`);
      }
    }
  }
}

// 5. RSS 2.0 XML 合法性与零草稿泄露校验
const rssPath = path.join(DIST_DIR, 'rss.xml');
if (fs.existsSync(rssPath)) {
  const rss = fs.readFileSync(rssPath, 'utf8');
  if (!rss.startsWith('<?xml version="1.0" encoding="UTF-8"?>')) {
    errors.push('[rss] dist/rss.xml 缺少标准 UTF-8 XML 声明');
  }
  if (!rss.includes('<rss version="2.0"') || !rss.trimEnd().endsWith('</rss>')) {
    errors.push('[rss] dist/rss.xml 根标签 <rss version="2.0"> 结构不完整');
  }
  if (/[\x00-\x08\x0B\x0C\x0E-\x1F\uFFFE\uFFFF]/.test(rss)) {
    errors.push('[rss] dist/rss.xml 包含非法 XML 1.0 控制字符');
  }

  // 检查 CDATA 外部是否存在未转义的裸 &
  const withoutCdata = rss.replace(/<!\[CDATA\[[\s\S]*?\]\]>/g, '');
  const badAmp = withoutCdata.match(/&(?!(?:amp|lt|gt|quot|apos|#\d+|#x[0-9a-fA-F]+);)/);
  if (badAmp) {
    errors.push('[rss] dist/rss.xml 在 CDATA 外存在未转义的 "&" 字符');
  }

  const draftSlugs = collectDraftSlugs();
  const itemLinks = [...rss.matchAll(/<item>[\s\S]*?<link>([^<]+)<\/link>[\s\S]*?<\/item>/g)].map((m) =>
    decodeHtmlEntities(m[1].trim())
  );

  for (const link of itemLinks) {
    if (!link.startsWith(`${SITE_ORIGIN}/blog/`)) {
      errors.push(`[rss] RSS 条目链接前缀异常: ${link}`);
      continue;
    }
    const routePath = link.slice(SITE_ORIGIN.length);
    if (!resolveDistPath(routePath)) {
      errors.push(`[rss] RSS 条目链接指向不存在的构建产物: ${link}`);
    }
    const slugDecoded = routePath
      .slice('/blog/'.length)
      .replace(/\/+$/, '')
      .split('/')
      .map((s) => {
        try {
          return decodeURIComponent(s);
        } catch {
          return s;
        }
      })
      .join('/');
    if (draftSlugs.has(slugDecoded)) {
      errors.push(`[rss] 草稿文章意外泄露至 RSS: ${slugDecoded}`);
    }
  }
}

// 6. 冷启动体积预算度量与门禁断言
function measurePageCriticalPath(relHtmlPath) {
  const full = path.join(DIST_DIR, relHtmlPath);
  if (!fs.existsSync(full)) return null;
  const htmlBuf = fs.readFileSync(full);
  const htmlStr = htmlBuf.toString('utf8');
  const htmlSizes = measureCompressed(htmlBuf);

  let extCssRaw = 0;
  let extCssGz = 0;
  let extCssBr = 0;
  const seenCss = new Set();
  for (const m of htmlStr.matchAll(/<link\b[^>]*rel\s*=\s*["']stylesheet["'][^>]*>/gi)) {
    const hrefM = m[0].match(/\bhref\s*=\s*["']([^"']+)["']/i);
    if (!hrefM) continue;
    const resolved = resolveDistPath(hrefM[1]);
    if (!resolved || seenCss.has(resolved)) continue;
    seenCss.add(resolved);
    const s = measureCompressed(fs.readFileSync(resolved));
    extCssRaw += s.raw;
    extCssGz += s.gz;
    extCssBr += s.br;
  }

  const inlineCssChunks = [...htmlStr.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)].map((m) => m[1]);
  const inlineCssBuf = Buffer.from(inlineCssChunks.join('\n'), 'utf8');
  const inlineCssSizes = inlineCssBuf.length > 0 ? measureCompressed(inlineCssBuf) : { raw: 0, gz: 0, br: 0 };

  return {
    relHtmlPath,
    html: htmlSizes,
    externalCssCount: seenCss.size,
    css: {
      raw: inlineCssSizes.raw + extCssRaw,
      gz: inlineCssSizes.gz + extCssGz,
      br: inlineCssSizes.br + extCssBr,
    },
    fcp: {
      raw: htmlSizes.raw + extCssRaw,
      gz: htmlSizes.gz + extCssGz,
      br: htmlSizes.br + extCssBr,
    },
    htmlStr,
  };
}

const plainPostRel = 'blog/2026-07-20-my-wisdom-tooth-extraction-experience/index.html';
const showcasePostRel = 'blog/2026-11-24-style-and-syntax-showcase/index.html';

const pagesToAudit = [
  { label: '/ (Home)', rel: 'index.html' },
  { label: '/blog/ (Archive)', rel: 'blog/index.html' },
  { label: 'Plain Post', rel: plainPostRel },
  { label: 'Showcase Post (Math+Code+Italic)', rel: showcasePostRel },
];

console.log('构建产物冷启动关键路径（HTML + 阻塞 CSS）：');
for (const entry of pagesToAudit) {
  const m = measurePageCriticalPath(entry.rel);
  if (!m) {
    warnings.push(`[budget] 未找到示例页面用于体积审计: dist/${entry.rel}`);
    continue;
  }
  console.log(
    `  - ${entry.label}: FCP raw ${formatKB(m.fcp.raw)} | gz ${formatKB(m.fcp.gz)} | br ${formatKB(m.fcp.br)} | CSS br ${formatKB(m.css.br)} (external CSS: ${m.externalCssCount})`
  );

  if (entry.rel === 'index.html' && m.fcp.br > HOME_FCP_BROTLI_BUDGET) {
    errors.push(
      `[budget] 首页冷启动关键路径 Brotli 超出预算: ${formatKB(m.fcp.br)} > ${formatKB(HOME_FCP_BROTLI_BUDGET)}`
    );
  }
  if (entry.rel === 'blog/index.html' && m.css.br > ARCHIVE_CSS_BROTLI_BUDGET) {
    errors.push(
      `[budget] 归档页 CSS Brotli 超出预算: ${formatKB(m.css.br)} > ${formatKB(ARCHIVE_CSS_BROTLI_BUDGET)}`
    );
  }
  if (entry.rel === plainPostRel) {
    if (m.css.br > PLAIN_POST_CSS_BROTLI_BUDGET) {
      errors.push(
        `[budget] 纯文本文章 CSS Brotli 超出预算: ${formatKB(m.css.br)} > ${formatKB(PLAIN_POST_CSS_BROTLI_BUDGET)}`
      );
    }
    if (/KaTeX_[^"'\s)]*\.woff2|katex\.min\.css/i.test(m.htmlStr)) {
      errors.push(`[budget] 纯文本文章意外包含 KaTeX 资源: dist/${entry.rel}`);
    }
    if (/jetbrains-mono[^"'\s)]*\.woff2/i.test(m.htmlStr)) {
      errors.push(`[budget] 纯文本文章意外包含 JetBrains Mono 资源: dist/${entry.rel}`);
    }
    if (/figtree-[^"'\s)]*italic[^"'\s)]*\.woff2/i.test(m.htmlStr)) {
      errors.push(`[budget] 纯文本文章意外包含 Figtree Italic 资源: dist/${entry.rel}`);
    }
  }
}

if (warnings.length > 0) {
  console.log(`\n警告 (${warnings.length}):`);
  for (const w of warnings) console.log(`  - ${w}`);
}

if (errors.length > 0) {
  console.error(`\n错误 (${errors.length}):`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

console.log(
  `状态: PASS（已扫描 ${htmlFiles.length} 个 HTML、${cssFiles.length} 个 CSS、${jsFiles.length} 个 JS；0 外链 CDN，0 断链，RSS 与冷启动预算全部达标）`
);

// src/utils/post-helpers.mjs
// 纯 Node 兼容的文章辅助方法（日期解析、Slug 规范化、URL 编码、特征探测、WCAG 对比度与字数统计）

const FALLBACK_DATE_ISO = '2026-01-01T00:00:00.000Z';

export const HEX_COLOR_RE = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;

/**
 * @param {string} entryPath
 * @returns {string}
 */
export function normalizePostId(entryPath) {
  return String(entryPath)
    .replace(/\\/g, '/')
    .replace(/^\/+/, '')
    .replace(/\/index\.md$/i, '')
    .replace(/\.md$/i, '');
}

/**
 * 统一构造分段编码的文章 URL（与 RSS / 书架 / 归档 / 文章页保持 100% 一致）
 * @param {string} slug
 * @returns {string}
 */
export function buildPostUrl(slug) {
  const clean = normalizePostId(slug).replace(/^\/+|\/+$/g, '');
  if (!clean) return '/blog/';
  const encoded = clean
    .split('/')
    .filter(Boolean)
    .map((seg) => encodeURIComponent(seg))
    .join('/');
  return `/blog/${encoded}/`;
}

/**
 * 严格校验公历日期有效性（拒绝 2026-02-30、2026-13-01 等 V8 静默进位日期）
 * @param {unknown} input
 * @returns {boolean}
 */
export function isValidIsoDate(input) {
  if (input instanceof Date) {
    return !Number.isNaN(input.getTime());
  }
  if (typeof input !== 'string') return false;
  const trimmed = input.trim();
  if (!trimmed) return false;

  const ymdMatch = trimmed.match(/^(\d{4})-(\d{2})-(\d{2})(?:$|T|\s)/);
  if (ymdMatch) {
    const year = Number(ymdMatch[1]);
    const month = Number(ymdMatch[2]);
    const day = Number(ymdMatch[3]);
    if (month < 1 || month > 12 || day < 1 || day > 31) return false;
    const utc = new Date(Date.UTC(year, month - 1, day));
    if (
      utc.getUTCFullYear() !== year ||
      utc.getUTCMonth() !== month - 1 ||
      utc.getUTCDate() !== day
    ) {
      return false;
    }
    const parsed = new Date(trimmed);
    return !Number.isNaN(parsed.getTime());
  }

  return false;
}

/**
 * @param {unknown} dateInput
 * @returns {Date}
 */
export function parseDate(dateInput) {
  if (dateInput instanceof Date && !Number.isNaN(dateInput.getTime())) {
    return dateInput;
  }
  if (typeof dateInput === 'string') {
    if (isValidIsoDate(dateInput)) {
      const parsed = new Date(dateInput.trim());
      if (!Number.isNaN(parsed.getTime())) return parsed;
    }
    return new Date(FALLBACK_DATE_ISO);
  }
  if (typeof dateInput === 'number' && Number.isFinite(dateInput)) {
    const parsed = new Date(dateInput);
    if (!Number.isNaN(parsed.getTime())) {
      return parsed;
    }
  }
  return new Date(FALLBACK_DATE_ISO);
}

/**
 * @param {unknown} dateInput
 * @param {number} [referenceYear]
 * @returns {string}
 */
export function formatChineseDate(dateInput, referenceYear = new Date().getUTCFullYear()) {
  if (!dateInput) return '';
  const d = parseDate(dateInput);
  const y = d.getUTCFullYear();
  const m = d.getUTCMonth() + 1;
  const day = d.getUTCDate();
  return y === referenceYear ? `${m}月${day}日` : `${y}年${m}月${day}日`;
}

/**
 * @param {unknown} dateInput
 * @returns {string}
 */
export function formatISODate(dateInput) {
  if (!dateInput) return '';
  return parseDate(dateInput).toISOString();
}

/**
 * @param {unknown} hex
 * @returns {boolean}
 */
export function isValidHexColor(hex) {
  return typeof hex === 'string' && HEX_COLOR_RE.test(hex.trim());
}

/**
 * 根据 WCAG 2.1 相对亮度自动为自定义书脊 HEX 主题色选择最高对比度前景色
 * @param {string} hex
 * @returns {'#1d1d1f' | '#f7f8f9'}
 */
export function pickContrastForeground(hex) {
  const LIGHT_FG = '#f7f8f9';
  const DARK_FG = '#1d1d1f';
  if (!isValidHexColor(hex)) return LIGHT_FG;

  const clean = hex.trim().slice(1);
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean;

  const r = parseInt(full.slice(0, 2), 16) / 255;
  const g = parseInt(full.slice(2, 4), 16) / 255;
  const b = parseInt(full.slice(4, 6), 16) / 255;

  const toLinear = (c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  const bgLum = 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);

  // Relative luminance of #1d1d1f (~0.0124) and #f7f8f9 (~0.9355)
  const darkLum = 0.0124;
  const lightLum = 0.9355;
  const contrastWithDark = (Math.max(bgLum, darkLum) + 0.05) / (Math.min(bgLum, darkLum) + 0.05);
  const contrastWithLight = (Math.max(bgLum, lightLum) + 0.05) / (Math.min(bgLum, lightLum) + 0.05);

  return contrastWithDark > contrastWithLight ? DARK_FG : LIGHT_FG;
}

/**
 * 检测 Markdown 正文是否包含数学公式、代码块/行内代码、斜体文本（用于按需加载 KaTeX / 等宽 / 斜体字体）
 * @param {string} rawMarkdown
 * @returns {{ hasMath: boolean, hasCode: boolean, hasItalic: boolean }}
 */
export function detectContentFeatures(rawMarkdown) {
  if (typeof rawMarkdown !== 'string' || !rawMarkdown.trim()) {
    return { hasMath: false, hasCode: false, hasItalic: false };
  }

  const noComments = rawMarkdown.replace(/<!--[\s\S]*?-->/g, ' ');

  // 1. 剥离围栏代码块（同时支持 ``` 与 ~~~，至少 3 个字符）
  const backtickFenceRe = /^[ \t]*`{3,}[^\n]*\r?\n[\s\S]*?^[ \t]*`{3,}[ \t]*$/gm;
  const tildeFenceRe = /^[ \t]*~{3,}[^\n]*\r?\n[\s\S]*?^[ \t]*~{3,}[ \t]*$/gm;
  const hasFencedCode = backtickFenceRe.test(noComments) || tildeFenceRe.test(noComments);

  backtickFenceRe.lastIndex = 0;
  tildeFenceRe.lastIndex = 0;
  const noFences = noComments.replace(backtickFenceRe, ' ').replace(tildeFenceRe, ' ');

  const inlineCodeRe = /`[^`\n]+`/g;
  const hasInlineCode = inlineCodeRe.test(noFences);
  const hasHtmlCode = /<(?:pre|code)(?:\s|>)/i.test(noFences);
  const hasCode = hasFencedCode || hasInlineCode || hasHtmlCode;

  // 2. 剥离行内代码后再检测 LaTeX 公式，避免代码中的 $ 误报
  inlineCodeRe.lastIndex = 0;
  const noCode = noFences.replace(inlineCodeRe, ' ');
  const blockMathRe = /\$\$[\s\S]+?\$\$/g;
  const inlineMathRe = /(?<!\\)\$(?!\$|\s)(?:\\.|[^$\\\n])+(?<!\s|\\)\$(?!\$)/g;
  const hasMath = blockMathRe.test(noCode) || inlineMathRe.test(noCode);

  // 3. 剥离公式与链接 URL 后再检测斜体（避免 URL 下划线、列表项 * item 与纯粗体 **text** 误报）
  blockMathRe.lastIndex = 0;
  inlineMathRe.lastIndex = 0;
  const proseOnly = noCode
    .replace(blockMathRe, ' ')
    .replace(inlineMathRe, ' ')
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/<https?:\/\/[^>]+>/gi, ' ')
    .replace(/https?:\/\/\S+/gi, ' ');

  const hasBoldItalic = /(?<!\\)(?:\*\*\*|___)(?!\s)[^\n]+?(?<!\s)(?:\*\*\*|___)/.test(proseOnly);
  const hasStarItalic = /(?<!\*|\\)\*(?!\*|\s)[^*\n]+?(?<!\s|\*)\*(?!\*)/.test(proseOnly);
  const hasUnderItalic =
    /(?:^|[\s(（【「“"'])_(?!_|\s)[^_\n]+?(?<!\s|_)_(?=$|[\s.,;:!?)\]）】」”"'])/m.test(proseOnly);
  const hasHtmlItalic = /<(?:em|i)(?:\s|>)/i.test(proseOnly);
  const hasItalic = hasBoldItalic || hasStarItalic || hasUnderItalic || hasHtmlItalic;

  return { hasMath, hasCode, hasItalic };
}

/**
 * @param {string} rawMarkdown
 * @returns {number}
 */
export function countWords(rawMarkdown) {
  if (typeof rawMarkdown !== 'string' || !rawMarkdown.trim()) return 0;

  const cleaned = rawMarkdown
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/^[ \t]*(?:`{3,}|~{3,})[^\n]*$/gm, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[`*_~>#|]/g, ' ');

  const cjkMatches = cleaned.match(/[\u4e00-\u9fff\u3400-\u4dbf\uf900-\ufaff]/g) || [];
  const withoutCjk = cleaned.replace(/[\u4e00-\u9fff\u3400-\u4dbf\uf900-\ufaff]/g, ' ');
  const latinMatches = withoutCjk.match(/[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*/g) || [];

  return cjkMatches.length + latinMatches.length;
}

/**
 * @param {string} rawMarkdown
 * @param {number} [maxCount]
 * @returns {string[]}
 */
export function extractMarkdownHeadings(rawMarkdown, maxCount = 12) {
  if (typeof rawMarkdown !== 'string' || !rawMarkdown.trim()) return [];

  const withoutCode = rawMarkdown
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/^[ \t]*`{3,}[^\n]*\r?\n[\s\S]*?^[ \t]*`{3,}[ \t]*$/gm, '')
    .replace(/^[ \t]*~{3,}[^\n]*\r?\n[\s\S]*?^[ \t]*~{3,}[ \t]*$/gm, '')
    .replace(/```[\s\S]*?```/g, '')
    .replace(/~~~[\s\S]*?~~~/g, '');

  const cleanHeadingText = (raw) =>
    raw
      .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
      .replace(/`([^`]+)`/g, '$1')
      .replace(/[*_~]/g, '')
      .replace(/\s+#+\s*$/, '')
      .trim();

  const h2s = [];
  const h3s = [];

  for (const line of withoutCode.split(/\r?\n/)) {
    const m2 = line.match(/^##\s+(.+)$/);
    if (m2) {
      const text = cleanHeadingText(m2[1]);
      if (text) h2s.push(text);
      continue;
    }
    const m3 = line.match(/^###\s+(.+)$/);
    if (m3) {
      const text = cleanHeadingText(m3[1]);
      if (text) h3s.push(text);
    }
  }

  const chosen = h2s.length >= 3 ? h2s : [...h2s, ...h3s];
  return chosen.slice(0, maxCount);
}

const REDUNDANT_TYPE_LABELS = new Set([
  'book',
  'books',
  'paper',
  'papers',
  'reading',
  'reading-notes',
  'paper-note',
  '书',
  '书籍',
  '图书',
  '读书',
  '读后感',
  '论文',
  '文献',
]);

const UPPERCASE_DOMAIN_ACRONYMS = new Set([
  'ai',
  'ml',
  'dl',
  'llm',
  'llms',
  'cv',
  'nlp',
  'rl',
  'os',
  'db',
  'gpu',
  'cuda',
  'rag',
  'cs',
  'hpc',
  'hci',
]);

/**
 * 规范化领域名称，自动过滤与载体（Books/Papers）重复的标签，并保留中英文惯用大小写
 * @param {unknown} raw
 * @returns {string | null}
 */
export function normalizeDomainLabel(raw) {
  if (typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  const lower = trimmed.toLowerCase();
  if (REDUNDANT_TYPE_LABELS.has(lower)) return null;
  if (UPPERCASE_DOMAIN_ACRONYMS.has(lower)) return lower.toUpperCase();
  if (/^[a-z0-9][a-z0-9\s\-/&+]*$/.test(trimmed)) {
    return trimmed
      .replace(/[-_]+/g, ' ')
      .split(/\s+/)
      .filter(Boolean)
      .map((w) => (UPPERCASE_DOMAIN_ACRONYMS.has(w) ? w.toUpperCase() : w[0].toUpperCase() + w.slice(1)))
      .join(' ');
  }
  return trimmed;
}

/**
 * 解析显式 shelf 配置（仅当 Frontmatter 中写了 shelf 对象时上架，不依赖任何隐式标签）
 * @param {{ shelf?: unknown, title?: string, date?: Date | string | number }} [opts]
 */
export function resolveShelfMeta({ shelf, title = '', date } = {}) {
  if (!shelf || typeof shelf !== 'object') return null;

  const shelfObj = /** @type {Record<string, unknown>} */ (shelf);
  if (shelfObj.type !== 'book' && shelfObj.type !== 'paper') {
    return null;
  }

  const type = shelfObj.type;

  const yearStr =
    shelfObj.year !== undefined && shelfObj.year !== null && String(shelfObj.year).trim()
      ? String(shelfObj.year).trim()
      : String(parseDate(date).getUTCFullYear());

  const domain = normalizeDomainLabel(shelfObj.domain);
  const group = domain ?? (type === 'paper' ? 'Papers' : 'Books');

  const spineTitle =
    typeof shelfObj.title === 'string' && shelfObj.title.trim() ? shelfObj.title.trim() : String(title).trim();

  const author =
    typeof shelfObj.author === 'string' && shelfObj.author.trim() ? shelfObj.author.trim() : yearStr;

  const color =
    typeof shelfObj.color === 'string' && isValidHexColor(shelfObj.color) ? shelfObj.color.trim() : null;

  const order =
    typeof shelfObj.order === 'number' && Number.isFinite(shelfObj.order) ? Math.round(shelfObj.order) : null;

  const pages =
    typeof shelfObj.pages === 'number' && Number.isFinite(shelfObj.pages) && shelfObj.pages > 0
      ? Math.round(shelfObj.pages)
      : null;

  const { spineWidth, heightScale, coverRatio } = computeShelfDimensions({ type, pages });

  return {
    type,
    domain,
    group,
    spineTitle,
    author,
    year: yearStr,
    pages,
    spineWidth,
    heightScale,
    coverRatio,
    color,
    order,
  };
}

/**
 * 根据类型（书 / 论文）与真实页数计算实体物理厚度与开本比例
 * - 论文：真实纤薄纸叠（10px – 18px，默认 12px）
 * - 书籍：真实精装厚度阶梯（38px 薄书 – 86px 砖头书，默认 56px）
 * @param {{ type?: string, pages?: number | null }} [opts]
 */
export function computeShelfDimensions({ type = 'book', pages = null } = {}) {
  const clamp = (val, min, max) => Math.max(min, Math.min(max, val));
  const isPaper = type === 'paper';

  let spineWidth;
  if (typeof pages === 'number' && Number.isFinite(pages) && pages > 0) {
    if (isPaper) {
      spineWidth = Math.round(clamp(8 + Math.log2(Math.max(pages, 2)) * 1.15, 10, 18));
    } else {
      spineWidth = Math.round(clamp(28 + Math.sqrt(Math.max(pages, 40)) * 1.46, 38, 86));
    }
  } else {
    spineWidth = isPaper ? 12 : 56;
  }

  // 论文采用 Letter/A4 略高开本，书籍随厚薄自然微调高度，全部底边齐平搁板基准线
  let heightScale;
  if (isPaper) {
    heightScale = 1.03;
  } else if (spineWidth >= 74) {
    heightScale = 1.01;
  } else if (spineWidth <= 46) {
    heightScale = 0.94;
  } else {
    heightScale = 0.98;
  }

  const coverRatio = isPaper ? 0.77 : 0.74;

  return { spineWidth, heightScale, coverRatio };
}

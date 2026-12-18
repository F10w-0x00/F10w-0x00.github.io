// src/utils/posts.ts
// 基于 Astro 5 Content Collections 的统一文章与首页书架查询层
import { getCollection, type CollectionEntry } from 'astro:content';
import type { ImageMetadata } from 'astro';
import {
  buildPostUrl,
  countWords,
  detectContentFeatures,
  extractMarkdownHeadings,
  formatChineseDate,
  parseDate,
  pickContrastForeground,
  resolveShelfMeta,
} from './post-helpers.mjs';

export interface ShelfPalette {
  band: string;
  bandFg: string;
  spineBg: string;
  spineFg: string;
  coverBg: string;
  coverFg: string;
  coverMuted: string;
  accent: string;
}

export interface ShelfItem {
  index: number;
  numberLabel: string;
  slug: string;
  url: string;
  type: 'book' | 'paper';
  typeLabel: string;
  domain: string | null;
  group: string;
  postTitle: string;
  spineTitle: string;
  author: string;
  year: string;
  pages: number | null;
  spineWidth: number;
  heightScale: number;
  coverRatio: number;
  description: string;
  dateFormatted: string;
  dateISO: string;
  words: string;
  category: string;
  cover?: ImageMetadata;
  outline: string[];
  palette: ShelfPalette;
  order: number | null;
  timestamp: number;
}

export interface ShelfDomainGroup {
  name: string;
  firstIndex: number;
  count: number;
}

export interface ShelfSection {
  type: 'book' | 'paper';
  label: 'Books' | 'Papers';
  firstIndex: number;
  count: number;
  domains: ShelfDomainGroup[];
}

export interface ShelfGroup {
  name: string;
  firstIndex: number;
  count: number;
}

export interface BlogPost {
  slug: string;
  url: string;
  entry: CollectionEntry<'blog'>;
  title: string;
  description: string;
  date: Date;
  dateFormatted: string;
  dateISO: string;
  year: number;
  timestamp: number;
  cover?: ImageMetadata;
  category: string;
  words: string;
  rawWords: number;
  draft: boolean;
  hasMath: boolean;
  hasCode: boolean;
  hasItalic: boolean;
}

// 莫兰迪书脊与精装封面色板（高对比度、深浅模式皆自然融洽）
const BOOK_PALETTES: ShelfPalette[] = [
  {
    band: '#4a6b7c',
    bandFg: '#f7f8f9',
    spineBg: '#f8f7f4',
    spineFg: '#1f2529',
    coverBg: '#f6f5f1',
    coverFg: '#1c2328',
    coverMuted: '#586670',
    accent: '#4a6b7c',
  },
  {
    band: '#a77763',
    bandFg: '#fbf8f6',
    spineBg: '#23201e',
    spineFg: '#f2ece6',
    coverBg: '#262321',
    coverFg: '#f4efe9',
    coverMuted: '#b7aba2',
    accent: '#c59580',
  },
  {
    band: '#416fae',
    bandFg: '#f5f8fc',
    spineBg: '#f1f4f8',
    spineFg: '#1b2636',
    coverBg: '#eef2f7',
    coverFg: '#1a2534',
    coverMuted: '#556880',
    accent: '#416fae',
  },
  {
    band: '#637a67',
    bandFg: '#f5f8f5',
    spineBg: '#242e27',
    spineFg: '#ecf1ed',
    coverBg: '#28332b',
    coverFg: '#eef3ef',
    coverMuted: '#a6b6a9',
    accent: '#87a38c',
  },
  {
    band: '#857894',
    bandFg: '#f8f6fa',
    spineBg: '#f4f1f7',
    spineFg: '#25212b',
    coverBg: '#f4f1f7',
    coverFg: '#24202a',
    coverMuted: '#655c72',
    accent: '#857894',
  },
  {
    band: '#b38b54',
    bandFg: '#fbf8f2',
    spineBg: '#f6f2e8',
    spineFg: '#2a241b',
    coverBg: '#f6f1e6',
    coverFg: '#2a231a',
    coverMuted: '#736552',
    accent: '#a67d45',
  },
];

// 论文抽印本（Bound Offprint / Monograph）专属温润纸张色板
const PAPER_PALETTES: ShelfPalette[] = [
  {
    band: '#a77763',
    bandFg: '#fdfaf8',
    spineBg: '#f5f2eb',
    spineFg: '#231f1d',
    coverBg: '#f6f3ec',
    coverFg: '#1f1d1b',
    coverMuted: '#686058',
    accent: '#9b6b57',
  },
  {
    band: '#5f7d86',
    bandFg: '#f6fafb',
    spineBg: '#f1f4f4',
    spineFg: '#1f292c',
    coverBg: '#f3f6f6',
    coverFg: '#1c2629',
    coverMuted: '#58696e',
    accent: '#54737c',
  },
  {
    band: '#7d738d',
    bandFg: '#faf8fc',
    spineBg: '#f4f2f6',
    spineFg: '#24202b',
    coverBg: '#f5f3f7',
    coverFg: '#221e28',
    coverMuted: '#665e73',
    accent: '#786d88',
  },
  {
    band: '#6d7e6c',
    bandFg: '#f7faf7',
    spineBg: '#f2f4f0',
    spineFg: '#212721',
    coverBg: '#f3f5f1',
    coverFg: '#1f261f',
    coverMuted: '#5d695c',
    accent: '#617460',
  },
];

function buildPalette(type: 'book' | 'paper', idx: number, customColor: string | null): ShelfPalette {
  const pool = type === 'paper' ? PAPER_PALETTES : BOOK_PALETTES;
  const base = pool[idx % pool.length];
  if (!customColor) return base;
  return {
    ...base,
    band: customColor,
    bandFg: pickContrastForeground(customColor),
    accent: customColor,
  };
}

export async function getAllPosts(options: { includeDrafts?: boolean } = {}): Promise<BlogPost[]> {
  const includeDrafts = options.includeDrafts ?? import.meta.env.DEV;
  const entries = await getCollection('blog', ({ data }) => includeDrafts || !data.draft);

  // 以全站最新文章年份作为确定性参考年份，避免静态站点随构建机器时钟发生跨年漂移
  const parsedDates = entries.map((entry) => parseDate(entry.data.date));
  const referenceYear =
    parsedDates.reduce((maxY, d) => Math.max(maxY, d.getUTCFullYear()), 0) || 2026;

  const posts: BlogPost[] = entries.map((entry, idx) => {
    const dateObj = parsedDates[idx];
    const body = entry.body ?? '';
    const rawWords = countWords(body);
    const { hasMath, hasCode, hasItalic } = detectContentFeatures(body);

    return {
      slug: entry.id,
      url: buildPostUrl(entry.id),
      entry,
      title: entry.data.title,
      description: entry.data.description,
      date: dateObj,
      dateFormatted: formatChineseDate(dateObj, referenceYear),
      dateISO: dateObj.toISOString(),
      year: dateObj.getUTCFullYear(),
      timestamp: dateObj.getTime(),
      cover: entry.data.cover,
      category: entry.data.category,
      words: `${rawWords} 字`,
      rawWords,
      draft: entry.data.draft,
      hasMath,
      hasCode,
      hasItalic,
    };
  });

  // 按发布日期降序排序（最新在前），同日按 slug 稳定排序
  posts.sort((a, b) => b.timestamp - a.timestamp || b.slug.localeCompare(a.slug));

  return posts;
}

export async function getShelfData(options: { includeDrafts?: boolean } = {}): Promise<{
  items: ShelfItem[];
  sections: ShelfSection[];
  groups: ShelfGroup[];
}> {
  const posts = await getAllPosts(options);

  const rawItems: Array<{
    post: BlogPost;
    meta: NonNullable<ReturnType<typeof resolveShelfMeta>>;
    shelfCover?: ImageMetadata;
  }> = [];

  for (const post of posts) {
    const shelfField = post.entry.data.shelf;
    const meta = resolveShelfMeta({
      shelf: shelfField,
      title: post.title,
      date: post.date,
    });
    if (!meta) continue;

    const shelfCover = shelfField?.cover;

    rawItems.push({ post, meta, shelfCover });
  }

  // 一级按载体严格分区（Books 在左，Papers 在右），二级在各自载体内部按领域连续聚类，三级按 order / 日期排序
  const compareWithinBucket = (
    a: (typeof rawItems)[number],
    b: (typeof rawItems)[number]
  ) => {
    const aHas = a.meta.order !== null;
    const bHas = b.meta.order !== null;
    if (aHas && bHas) {
      return (
        (a.meta.order as number) - (b.meta.order as number) ||
        b.post.timestamp - a.post.timestamp ||
        a.post.slug.localeCompare(b.post.slug)
      );
    }
    if (aHas) return -1;
    if (bHas) return 1;
    return b.post.timestamp - a.post.timestamp || a.post.slug.localeCompare(b.post.slug);
  };

  // 先为每个 (type, domain) 桶计算优先排序键（该领域内最早 order / 最新时间戳），保证领域聚簇连续不乱跳
  const domainRank = new Map<string, { minOrder: number; maxTs: number }>();
  for (const entry of rawItems) {
    const t = entry.meta.type === 'paper' ? 'paper' : 'book';
    const dKey = `${t}::${entry.meta.domain ?? '__none__'}`;
    const prev = domainRank.get(dKey);
    const ord = entry.meta.order !== null ? entry.meta.order : Number.POSITIVE_INFINITY;
    if (!prev) {
      domainRank.set(dKey, { minOrder: ord, maxTs: entry.post.timestamp });
    } else {
      if (ord < prev.minOrder) prev.minOrder = ord;
      if (entry.post.timestamp > prev.maxTs) prev.maxTs = entry.post.timestamp;
    }
  }

  rawItems.sort((a, b) => {
    const aType = a.meta.type === 'paper' ? 'paper' : 'book';
    const bType = b.meta.type === 'paper' ? 'paper' : 'book';
    if (aType !== bType) return aType === 'book' ? -1 : 1;

    const aDom = a.meta.domain;
    const bDom = b.meta.domain;
    if (aDom !== bDom) {
      if (!aDom) return 1;
      if (!bDom) return -1;
      const ra = domainRank.get(`${aType}::${aDom}`)!;
      const rb = domainRank.get(`${bType}::${bDom}`)!;
      if (ra.minOrder !== rb.minOrder) return ra.minOrder - rb.minOrder;
      if (ra.maxTs !== rb.maxTs) return rb.maxTs - ra.maxTs;
      return aDom.localeCompare(bDom);
    }

    return compareWithinBucket(a, b);
  });

  let bookColorIdx = 0;
  let paperColorIdx = 0;

  const items: ShelfItem[] = rawItems.map(({ post, meta, shelfCover }, idx) => {
    const shelfType: 'book' | 'paper' = meta.type === 'paper' ? 'paper' : 'book';
    const colorIdx = shelfType === 'paper' ? paperColorIdx++ : bookColorIdx++;
    const palette = buildPalette(shelfType, colorIdx, meta.color);

    return {
      index: idx,
      numberLabel: String(idx + 1).padStart(2, '0'),
      slug: post.slug,
      url: buildPostUrl(post.slug),
      type: shelfType,
      typeLabel: shelfType === 'paper' ? 'Paper' : 'Book',
      domain: meta.domain,
      group: meta.group,
      postTitle: post.title,
      spineTitle: meta.spineTitle,
      author: meta.author,
      year: meta.year,
      pages: meta.pages,
      spineWidth: meta.spineWidth,
      heightScale: meta.heightScale,
      coverRatio: meta.coverRatio,
      description: post.description,
      dateFormatted: post.dateFormatted,
      dateISO: post.dateISO,
      words: post.words,
      category: post.category,
      cover: shelfCover ?? post.cover,
      outline: extractMarkdownHeadings(post.entry.body ?? ''),
      palette,
      order: meta.order,
      timestamp: post.timestamp,
    };
  });

  // 构建两级结构：一级载体（Books / Papers），二级该载体下的领域列表
  const sectionMap = new Map<'book' | 'paper', ShelfSection>();
  const domainMaps: Record<'book' | 'paper', Map<string, ShelfDomainGroup>> = {
    book: new Map(),
    paper: new Map(),
  };

  items.forEach((item, idx) => {
    let sec = sectionMap.get(item.type);
    if (!sec) {
      sec = {
        type: item.type,
        label: item.type === 'paper' ? 'Papers' : 'Books',
        firstIndex: idx,
        count: 0,
        domains: [],
      };
      sectionMap.set(item.type, sec);
    }
    sec.count += 1;

    if (item.domain) {
      const dMap = domainMaps[item.type];
      const existingDom = dMap.get(item.domain);
      if (existingDom) {
        existingDom.count += 1;
      } else {
        const entry: ShelfDomainGroup = { name: item.domain, firstIndex: idx, count: 1 };
        dMap.set(item.domain, entry);
        sec.domains.push(entry);
      }
    }
  });

  const sections = (['book', 'paper'] as const)
    .map((t) => sectionMap.get(t))
    .filter((s): s is ShelfSection => Boolean(s));

  const groups: ShelfGroup[] = sections.map((sec) => ({
    name: sec.label,
    firstIndex: sec.firstIndex,
    count: sec.count,
  }));

  return {
    items,
    sections,
    groups,
  };
}

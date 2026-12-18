#!/usr/bin/env node
// scripts/new-post.mjs
// 一键创建「一文一盒」文章目录：posts/YYYY-MM-DD-<slug>/index.md + assets/
// 用法:
//   pnpm new my-first-post
//   pnpm new "如何搭建个人知识库" --slug personal-kb --category 学习

import fs from 'node:fs';
import path from 'node:path';
import { isValidIsoDate } from '../src/utils/post-helpers.mjs';

function parseArgs(argv) {
  const positional = [];
  const flags = {};
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg.startsWith('--')) {
      const key = arg.slice(2);
      const next = argv[i + 1];
      if (next && !next.startsWith('--')) {
        flags[key] = next;
        i++;
      } else {
        flags[key] = true;
      }
    } else {
      positional.push(arg);
    }
  }
  return { positional, flags };
}

function getLocalDateString() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function toSafeSlug(raw) {
  return String(raw)
    .trim()
    .toLowerCase()
    .replace(/[\\/:*?"<>|\0]/g, '')
    .replace(/\.+/g, '-')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

function escapeYamlDoubleQuoted(value) {
  return String(value ?? '')
    .replace(/\\/g, '\\\\')
    .replace(/"/g, '\\"')
    .replace(/\r/g, '\\r')
    .replace(/\n/g, '\\n')
    .replace(/\t/g, '\\t');
}

const { positional, flags } = parseArgs(process.argv.slice(2));
const input = positional.join(' ').trim();

if (!input && !flags.slug && !flags.title) {
  console.log(`用法:
  pnpm new <slug-or-title> [--title "文章标题"] [--slug url-slug] [--category 分类] [--date YYYY-MM-DD] [--book | --paper] [--draft]

示例:
  pnpm new my-note --title "我的第一篇笔记" --category 学习
  pnpm new ddia-notes --book --title "精读 DDIA" --category 学习
  pnpm new attention-paper --paper --title "精读 Attention Is All You Need" --category 学习
`);
  process.exit(1);
}

let dateStr = getLocalDateString();
if (flags.date !== undefined) {
  if (typeof flags.date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(flags.date) || !isValidIsoDate(flags.date)) {
    console.error(`错误: --date 必须为合法公历日期 YYYY-MM-DD，收到: "${String(flags.date)}"`);
    process.exit(1);
  }
  dateStr = flags.date;
}

const title = typeof flags.title === 'string' ? flags.title : input || flags.slug;
const rawSlug = typeof flags.slug === 'string' ? flags.slug : input || title;
const safeSlug = toSafeSlug(rawSlug);

if (!safeSlug) {
  console.error('错误: 无法生成有效的文章目录名，请通过 --slug 指定英文短名。');
  process.exit(1);
}

const dirName = /^\d{4}-\d{2}-\d{2}-/.test(safeSlug) ? safeSlug : `${dateStr}-${safeSlug}`;
const category = typeof flags.category === 'string' && flags.category.trim() ? flags.category.trim() : '日常';
const isDraft = Boolean(flags.draft);
const shelfType = flags.paper ? 'paper' : flags.book ? 'book' : null;

const postsDir = path.resolve(process.cwd(), 'posts');
const postDir = path.resolve(postsDir, dirName);
if (!postDir.startsWith(postsDir + path.sep) || path.dirname(postDir) !== postsDir) {
  console.error(`错误: 目标目录路径非法: "${dirName}"`);
  process.exit(1);
}

const assetsDir = path.join(postDir, 'assets');
const indexMdPath = path.join(postDir, 'index.md');

if (fs.existsSync(postDir)) {
  console.error(`错误: 文章目录已存在: posts/${dirName}/`);
  process.exit(1);
}

fs.mkdirSync(assetsDir, { recursive: true });

const escapedTitle = escapeYamlDoubleQuoted(title);
const escapedCategory = escapeYamlDoubleQuoted(category);
const shelfLines = shelfType
  ? [
      '',
      '# === 首页 3D 书架配置（删除整个 shelf 块即不上架） ===',
      'shelf:',
      `  type: ${shelfType}               # 必填：book（精装书）或 paper（学术论文叠）`,
      `  domain: "${shelfType === 'paper' ? 'AI' : 'Systems'}"           # 可选：书架二级领域筛选标签`,
      `  title: "${escapedTitle}"   # 可选：书脊与封面标题（默认取文章 title）`,
      '  # author: "作者或出处"      # 可选：书脊与封面落款（默认取 year）',
      `  # year: ${dateStr.slice(0, 4)}                # 可选：出版或发表年份（默认取 date 年份）`,
      `  # pages: ${shelfType === 'paper' ? '15' : '400'}               # 可选：真实页数，自动映射物理厚度`,
      '  # color: "#4a6b7c"          # 可选：自定义书脊主题色（默认莫兰迪色板）',
      `  # cover: ./assets/${shelfType === 'paper' ? 'paper-page1.png' : 'shelf-cover.jpg'}  # 可选：书架竖版封面`,
      '  # order: 1                  # 可选：同领域内排序权重，越小越靠前',
    ]
  : [
      '',
      "# 可选：取消下方注释即可上架首页 F10w's Shelf（不写即不上架）",
      '# shelf:',
      '#   type: book                # 必填：book（精装书）或 paper（学术论文叠）',
      '#   domain: "Systems"         # 可选：书架二级领域筛选标签（如 Systems / AI / Math）',
      '#   title: "短书名"           # 可选：书脊与封面标题（默认取文章 title）',
      '#   author: "作者或出处"      # 可选：书脊与封面落款（默认取 year）',
      `#   year: ${dateStr.slice(0, 4)}                # 可选：出版或发表年份（默认取 date 年份）`,
      '#   pages: 400                # 可选：真实页数，自动映射物理厚度',
      '#   color: "#4a6b7c"          # 可选：自定义书脊主题色',
      '#   cover: ./assets/shelf.jpg # 可选：书架竖版封面',
      '#   order: 1                  # 可选：同领域内排序权重，越小越靠前',
    ];

const frontmatter = [
  '---',
  `title: "${escapedTitle}"`,
  `date: ${dateStr}`,
  `category: "${escapedCategory}"`,
  'description: ""',
  '# cover: ./assets/cover.png   # 可选：文章横版头图',
  isDraft ? 'draft: true' : '# draft: true                 # 可选：true 时仅本地预览可见，线上与 RSS 隐藏',
  ...shelfLines,
  '---',
  '',
  '## 开篇',
  '',
  '在这里开始写作。',
  '',
].join('\n');

fs.writeFileSync(indexMdPath, frontmatter, 'utf8');

console.log(`已创建文章盒子:
  正文: posts/${dirName}/index.md
  资源: posts/${dirName}/assets/
  预览链接: /blog/${dirName}/

写作提示:
  插入图片: ![说明](./assets/pic.png "可选图注")
  插入附件: [资料.pdf](./assets/guide.pdf)
`);

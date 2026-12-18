// src/content.config.ts
// Astro 5 Content Layer：统一托管根目录 posts/（支持「一文一盒」与单文件 .md）
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { HEX_COLOR_RE, isValidIsoDate, normalizePostId, parseDate } from './utils/post-helpers.mjs';

const blog = defineCollection({
  loader: glob({
    pattern: ['**/*.md', '!**/assets/**'],
    base: './posts',
    generateId: ({ entry }) => normalizePostId(entry),
  }),
  schema: ({ image }) =>
    z
      .object({
        // === 文章基础信息 ===
        /** 必填：文章主标题 */
        title: z.string().trim().min(1, '文章标题 title 不能为空'),
        /** 必填：发布日期（YYYY-MM-DD，严格校验真实公历日期） */
        date: z
          .union([z.date(), z.string()])
          .refine((val) => isValidIsoDate(val), '日期 date 必须为合法公历日期（YYYY-MM-DD）')
          .transform((val) => parseDate(val)),
        /** 推荐：唯一文章分类（归档页按类型筛选、文章顶部分类与文末同分类目录，默认「未分类」） */
        category: z.string().trim().min(1).default('未分类'),
        /** 可选：一句话简介（归档卡片摘要、文章副标题、书架弹窗简介与 RSS） */
        description: z.string().default(''),
        /** 可选：文章横版头图（./assets/xxx.png，归档卡片与文章页顶部展示） */
        cover: image().optional(),
        /** 可选：草稿开关（true 时仅本地预览可见，生产构建与 RSS 自动隐藏） */
        draft: z.boolean().default(false),

        // === 首页 3D 书架配置（显式开关：写了即上架，不写即不上架） ===
        shelf: z
          .object({
            /** 必填：book（精装书）或 paper（学术论文叠），决定首页书架一级分区 */
            type: z.enum(['book', 'paper']),
            /** 可选：书架二级领域筛选标签（如 Systems / AI / Math） */
            domain: z.string().optional(),
            /** 可选：书脊与封面短标题（不填默认使用文章 title） */
            title: z.string().optional(),
            /** 可选：书脊与封面落款，如作者或会议出处（不填默认使用 year） */
            author: z.string().optional(),
            /** 可选：出版或发表年份（不填默认取文章 date 的年份） */
            year: z.union([z.string(), z.number().int()]).optional(),
            /** 可选：真实页数，自动换算实体书脊/论文叠物理厚度 */
            pages: z.number().int().positive().optional(),
            /** 可选：自定义书脊主题色 HEX（仅允许 #RGB / #RRGGBB，防止 CSS 注入） */
            color: z
              .string()
              .trim()
              .regex(HEX_COLOR_RE, 'shelf.color 必须为合法 HEX 色值（如 #4a6b7c 或 #abc）')
              .optional(),
            /** 可选：书架竖版封面图，独立于文章横版 cover（不填自动生成排版封面） */
            cover: image().optional(),
            /** 可选：同领域内排序权重，数字越小越靠前（不填按日期倒序） */
            order: z.number().int().optional(),
          })
          .strict()
          .optional(),
      })
      .strict(),
});

export const collections = { blog };

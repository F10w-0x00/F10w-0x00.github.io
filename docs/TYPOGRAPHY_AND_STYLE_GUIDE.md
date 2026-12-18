# 博客排版与内容编写全量规范指南 (Typography & Style Guide)

> 本文不仅是技术文档，更是一份**全特性的排版活范例**。日常写作**无需在本地运行 `pnpm`**——只需按本文格式把 `.md`（或 `文件夹/index.md + assets/`）放进 `posts/` 推送/上传到 GitHub，云端会自动压缩图片、统计字数并发布上线。

---

## 目录
1. [文章 Frontmatter 元数据规范](#1-文章-frontmatter-元数据规范)
2. [正文结构与层级规范](#2-正文结构与层级规范)
3. [文本格式与中英文混排（盘古之白）](#3-文本格式与中英文混排盘古之白)
4. [超链接系统：站内蓝链与外链 Favicon](#4-超链接系统站内蓝链与外链-favicon)
5. [图片排版与图片下方小字说明（Caption）](#5-图片排版与图片下方小字说明caption)
6. [多图排版说明](#6-多图排版说明)
7. [代码块高保真系统（Shiki 语法高亮、语言徽标与一键复制）](#7-代码块高保真系统shiki-语法高亮语言徽标与一键复制)
8. [引用块与虚线笔记框（`> [!NOTE]`）](#8-引用块与虚线笔记框-note)
9. [表格排版与列宽策略](#9-表格排版与列宽策略)
10. [字体系统深度解析与自选字体指南](#10-字体系统深度解析与自选字体指南)
11. [文件资产与下载卡片规范（PDF / 压缩包等）](#11-文件资产与下载卡片规范pdf--压缩包等)
12. [LaTeX 数学公式规范（KaTeX 编译期渲染）](#12-latex-数学公式规范katex-编译期渲染)

---

## 1. 文章 Frontmatter 元数据规范

博客中的每篇文档都具备严格校验的 YAML Frontmatter（由 `src/content.config.ts` 的 Zod `.strict()` 约束），分为**文章基础信息**与可选的**首页 3D 书架配置（`shelf`）**两部分，字段职责唯一、无隐式魔法（字数自动统计，无 `tags` / `words` 字段）：

```yaml
---
# === 文章基础信息 ===
title: "我是怎么使用 Obsidian 的"
date: 2026-10-01
category: "学习"                # 推荐：唯一分类（归档页筛选 + 文末同分类目录，默认「未分类」）
description: "一句话简介"        # 可选：归档卡片摘要、文章副标题、书架弹窗简介与 RSS
cover: ./assets/cover.png       # 可选：文章横版头图（相对路径，构建时自动优化）
draft: false                    # 可选：true 时仅本地预览可见，线上与 RSS 自动隐藏

# === 首页 3D 书架配置（可选：写了即上架，删掉即不上架） ===
# shelf:
#   type: book                  # 必填：book（精装书）或 paper（学术论文叠）
#   domain: "Systems"           # 可选：书架二级领域筛选标签（如 Systems / AI / Math）
#   title: "短书名"             # 可选：书脊与封面标题（默认取文章 title）
#   author: "作者或出处"         # 可选：书脊与封面落款（默认取 year）
#   year: 2017                  # 可选：出版或发表年份（默认取 date 年份）
#   pages: 611                  # 可选：真实页数，自动换算物理厚度
#   color: "#ce263c"            # 可选：自定义书脊主题色
#   cover: ./assets/shelf.jpg   # 可选：书架竖版封面，独立于文章横版 cover
#   order: 1                    # 可选：同领域内排序权重，数字越小越靠前
---
```

### 字段说明表（文章基础信息）
| 字段 | 类型 | 是否必填 | 作用（页面渲染位置） |
| :--- | :--- | :---: | :--- |
| `title` | `string` | 必填 | 网页标题、文章主标题、归档卡片标题与 RSS 标题。 |
| `date` | `date` | 必填 | 格式为 `YYYY-MM-DD`，用于文章排序、年份筛选与日期展示。 |
| `category` | `string` | 推荐 | 唯一文章分类：归档页「按类型筛选」、文章顶部分类链接、文末同分类目录，默认「未分类」。 |
| `description` | `string` | 可选 | 归档卡片正文摘录、文章副标题、书架弹窗简介及 `<meta name="description">`。 |
| `cover` | `image` | 可选 | 文章横版头图（`./assets/` 相对路径，建议 `2:1`），显示在归档卡片右侧与文章页顶部。 |
| `draft` | `boolean` | 可选 | 设为 `true` 进入草稿态，仅本地开发可见，生产打包与 RSS 自动过滤。 |

### 字段说明表（首页 3D 书架 `shelf`，整块可选）
| 字段 | 类型 | 是否必填 | 作用（书架渲染位置） |
| :--- | :--- | :---: | :--- |
| `shelf.type` | `'book' \| 'paper'` | 必填（开启 `shelf` 时） | 决定实体形态（精装书 / 学术论文叠）与首页顶部 `Books` / `Papers` 一级分区。 |
| `shelf.domain` | `string` | 可选 | 书架二级领域筛选标签（如 `Systems` / `AI` / `Math`），同领域自动连续聚类。 |
| `shelf.title` | `string` | 可选 | 书脊与排版封面的短标题，不填默认取文章 `title`。 |
| `shelf.author` | `string` | 可选 | 书脊与封面底部落款（作者或会议出处），不填默认取 `year`。 |
| `shelf.year` | `string \| number` | 可选 | 出版或发表年份，不填默认取 `date` 年份。 |
| `shelf.pages` | `number` | 可选 | 真实页数，自动换算物理厚度（论文 `10–18px` / 精装书 `38–86px`）。 |
| `shelf.color` | `string` | 可选 | 自定义书脊主题色（HEX），不填自动分配莫兰迪色板。 |
| `shelf.cover` | `image` | 可选 | 书架竖版封面图（独立于文章横版 `cover`），不填自动生成莫兰迪排版封面。 |
| `shelf.order` | `number` | 可选 | 同领域内排序权重，数字越小越靠前，不填按 `date` 倒序。 |

---

## 2. 正文结构与层级规范

- **h1（一级标题）**：通常已被模版用于渲染文章主标题。正文内部**不要**使用一级标题。
- **h2（二级标题）**：篇章主核心章节，例如 `## 哲学基石：本地优先`。
- **h3（三级标题）**：章节下的小专题，例如 `### 卡片盒笔记法的改良`。
- **h4（四级标题）**：细微步骤或补充说明。

---

## 3. 文本格式与中英文混排（盘古之白）

1. **盘古之白**：中文与英文、中文与数字之间，建议保留一个半角空格，例如：`使用 Astro 和 Tailwind` 而非 `使用Astro和Tailwind`。
2. **强调与删除线**：
   - 粗体：`**核心观点**` -> 呈现加粗深色文字。
   - 斜体：`*专有名词*` -> 呈现倾斜体。
   - 删除线：`~~过时论点~~` -> 呈现贯穿删除线。
3. **内联代码（Inline Code）**：
   - 使用单个反引号包裹：`` `const site = "f10w-0x00";` ``，自动应用等宽字体与莫兰迪浅蓝底色。

---

## 4. 超链接系统：站内蓝链与外链 Favicon

博客站对超链接做了严密的视觉语义设计：

### 4.1 站内链接（蓝链）
指向站内其他文档或同页锚点的链接为莫兰迪蓝色：
```markdown
[本博客站的视觉和交互设计](/blog/2026-06-10-visual-and-interaction-design-of-this-blog-site/)
```

### 4.2 外部链接（棕链 + Favicon）
指向外网的链接会在编译期由 `rehype-blog-content.mjs` 自动转为莫兰迪棕色并新标签页打开；命中 `faviconMap` 的站点还会自动注入本地 Favicon：
```markdown
[Obsidian 官网](https://obsidian.md)
```

---

## 5. 图片排版与图片下方小字说明（Caption）

### 5.1 如何在图片下写小字说明（重点）

博客推荐两种方式为图片添加居中、柔和灰度的说明小字：

#### 方式一：标准 Markdown 带 `title` 属性（最简洁，推荐）
将图片放入当前文章目录的 `./assets/` 下，在独占一行的 Markdown 图片语法中加上引号图注；Astro 会自动压缩图片为 WebP，`rehype-blog-content.mjs` 会自动将其转为语义化的 `<figure class="post-image-figure">` + `<figcaption class="post-image-caption">`：
```markdown
![Obsidian 网状关系图谱](./assets/graph.png "Obsidian 网状关系图谱：过早编织的复杂网状图往往沦为视觉摆设")
```

#### 方式二：无图注标准 Markdown 图片
```markdown
![Obsidian 界面截图](./assets/screenshot.png)
```
- **视觉效果**：图片自适应容器，带图注时下方带有微距贴合的小字，字体为 `--muted` 灰色，字号为 `0.92rem`，多行居中。

---

## 6. 多图排版说明

本站坚持轻量化静态阅读流，不引入重型轮播或灯箱脚本。多张配图建议各自独占一行编写标准 Markdown 图片语法（可附带图注），在桌面端与移动端均会自适应等比展示。

---

## 7. 代码块高保真系统（Shiki 语法高亮、语言徽标与一键复制）

代码块具备以下特性：
1. **左上角浮动语言药丸徽章**（通过 `data-language` / `data-code-language` 自动显示）
2. **右上角圆形质感一键复制按钮**（自动读取代码纯文本，带有复制成功对勾动画）
3. **全文完整展示**：不折叠截断，长行原生支持横向平滑滚动。

### 7.1 代码块范例
````markdown
```sql
SELECT title, date FROM posts WHERE category = '学习' ORDER BY date DESC;
```
````

---

## 8. 引用块与虚线笔记框（`> [!NOTE]`）

### 8.1 常规引用块（带紫色装饰角标）
```markdown
> 知识管理工具的最终目的不是为了展示自己“收集了多少知识”，而是为了在需要调用的时候能够快速检索，并在思考碰撞中产出自己的表达。
```

### 8.2 带标题的虚线笔记框（例题 / 附言）
在 Markdown 中使用 `> [!NOTE]` 启动极简四边虚线框，标题支持行内公式与加粗：
```markdown
> [!NOTE] [例] 求下列三阶行列式
> 这里写例题、推导过程或附言。
```

### 8.3 无标题的纯虚线笔记框
单独写一行 `> [!NOTE]` 后直接换行，**不会**自动插入 `NOTE` 标题，直接以虚线框包围正文：
```markdown
> [!NOTE]
> 有时发炎，所以想要拔。但想到看牙医很可怕，终于拔掉后，只会感觉解脱了……
```

---

## 9. 表格排版与列宽策略

博客表格默认继承了防换行列宽策略：
```html
<table>
  <thead>
    <tr>
      <th>维度</th>
      <th>缺陷现象</th>
      <th>应对策略</th>
      <th align="right">恢复周期</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>移动端体验</td>
      <td>启动缓慢，插件过多时内存占用高</td>
      <td>移动端仅用于速记收集，定期在桌面端归档整理</td>
      <td align="right">即时</td>
    </tr>
  </tbody>
</table>
```
- 左侧列作为属性定义，自动赋予适度冗余空间以防换行；
- 数值或费用类字段建议使用 `align="right"` 靠右对齐。

---

## 10. 字体系统深度解析与自选字体指南

针对你关心的字体选择与定制方案，以下是深度专业分析与实施建议：

### 10.1 当前博客使用的是什么字体？
查看设计变量样式表 `src/styles/tokens.css` 与全局骨架 `src/layouts/BaseLayout.astro`，当前站点采用**「自托管开源西文/代码可变字体 + 系统原生 Hinting 中文」**的黄金组合（西文与代码均为 SIL OFL 1.1 协议，通过 `@fontsource-variable/*` 构建期自托管）：
```css
/* 正文全局字体栈（Figtree 温润西文 + 系统原生高清晰中文：Mac 苹方 / Win 微软雅黑） */
--font-sans: 'Figtree Variable', -apple-system, BlinkMacSystemFont, "SF Pro SC", "PingFang SC", "Hiragino Sans GB", "Segoe UI", "Microsoft YaHei", system-ui, sans-serif;

/* 代码与等宽字体栈（JetBrains Mono 可变字体） */
--font-mono: 'JetBrains Mono Variable', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
```
**当前方案的核心优势**：
- **中文极致锐利不发虚、0 体积加载**：中文直接交给操作系统自带、经过底层像素网格 Hinting 的原生字体（Windows 走 ClearType 优化的微软雅黑，macOS/iOS 走苹方），避免无 Hinting 的 Web 中文字体在 Windows 非 4K 屏上发细发虚，同时免去近 1MB 中文切片下载。
- **西文与代码全开源高质感**：英文和数字走自托管 `Figtree Variable`（降级态也先走 `Segoe UI` 绝不落入雅黑拉丁），代码块走 `JetBrains Mono Variable`，全部 SIL OFL 1.1 无版权风险、无外部 CDN 依赖，总字体开销仅约 80 KB。
- **排版精调（`src/styles/article.css`）**：
  1. **克制标题字重 + 轻负字距**：H1–H5 字重为 `680 / 650 / 620 / 600`，H1–H3 配合 `-0.018em` 至 `-0.006em` 轻微负字距；
  2. **扎实正文节奏**：正文 `font-weight: 400`、`letter-spacing: 0`、`line-height: 1.82`、`strong` 字重 `620`；
  3. **表格与元信息等宽数字**：全面启用 `font-variant-numeric: tabular-nums`，日期、字数与表格列精准对齐。

---

### 10.2 兼顾 Win 与 Mac 的默认字体方案选型

如果你希望调整整体视觉风格，推荐以下三种成熟的免下载原生字体组合：

#### 方案 A：现代冷淡极简风（原版采用，强烈推荐）
```css
--font-sans: -apple-system, BlinkMacSystemFont, "SF Pro SC", "SF Pro Text", "PingFang SC", "Segoe UI", "Microsoft YaHei", system-ui, sans-serif;
```
- **适用场景**：技术博客、产品设计、知识管理。
- **视觉感受**：冷淡、专注、现代、类似 Safari 阅读器。

#### 方案 B：人文阅读书卷风（系统衬线体）
```css
--font-serif: "Songti SC", "Source Han Serif SC", "Noto Serif CJK SC", "STSong", "SimSun", Georgia, Cambria, serif;
```
- **适用场景**：文学杂谈、长篇散文、日常随笔。
- **视觉感受**：具有纸质书刊出版物的呼吸感与沉静感。

#### 方案 C：中性工整风（优先思源黑体）
```css
--font-sans-neutral: system-ui, -apple-system, "Noto Sans SC", "PingFang SC", "Microsoft YaHei", sans-serif;
```
- **适用场景**：跨多操作系统的一致排版。

---

### 10.3 如果我想使用“自选字体”该怎么做？

中文字体库通常包含 6,000 至 20,000+ 个汉字，文件体积极大（通常单个 `.ttf` 或 `.otf` 达到 10MB ~ 30MB）。如果在博客中直接全量引入，会导致首屏加载变慢数秒甚至几十秒。

如果你想使用自选字体，推荐按以下三条路线实施：

#### 策略 1：仅自选中英文字体中的“英文字体”（极力推荐，性价比最高）
因为英文字体文件通常只有几十 KB（20KB ~ 50KB），引入完全没有性能负担。你可以将英文和数字换成你喜欢的现代字体（例如 **Inter**, **Geist**, **JetBrains Mono** 或 **Fira Code**），而中文依然使用系统自带的苹方 / 微软雅黑：
```css
@import url('https://fonts.googleapis.com/css2?family=Geist:wght@400;500;700&display=swap');

:root {
  font-family: 'Geist', -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Microsoft YaHei', sans-serif;
}
```

#### 策略 2：通过 Google Fonts 引入支持动态分片（Unicode Range）的中文字体
Google Fonts 针对部分开源中文字体（如 **Noto Sans SC 思源黑体**、**Noto Serif SC 思源宋体**、**Ma Shan Zheng 马善政楷书**）做了智能分包（根据页面实际出现的字符动态下载对应的 30KB 小切片包）：
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@400;600&display=swap" rel="stylesheet">
```
然后在 CSS 中声明：
```css
:root {
  font-family: 'Noto Serif SC', -apple-system, "PingFang SC", "Microsoft YaHei", serif;
}
```

#### 策略 3：自托管开源轻量中文字体（如：霞鹜文楷 Lite）
如果非常喜欢某种特殊中文风格（如手写楷体风格的「霞鹜文楷」），可以采用社区优化后的 **LXGW WenKai Screen / Lite** 的 `.woff2` 格式，放置在 `public/fonts/` 目录下并通过 `@font-face` 声明：
```css
@font-face {
  font-family: 'LXGW WenKai';
  src: url('/fonts/LXGWWenKai-Regular.woff2') format('woff2');
  font-weight: normal;
  font-style: normal;
  font-display: swap; /* 确保字体下载完成前先使用系统字体渲染，避免白屏 */
}
```
并在 `src/styles/tokens.css` 中将 `font-family` 赋值给需要的容器或正文。

---

## 11. 文件资产与下载卡片规范（PDF / 压缩包等）

博客内置了**极简圆角附件下载卡片**，支持在文章中引用 PDF、Markdown、ZIP、EPUB 等各类附件，并在编译期**全自动读取真实文件大小与格式**，无需手动标注。

### 11.1 文件存放与目录结构
推荐将文章专属附件直接放进**当前文章盒子**的 `assets/` 子目录下（删文章时自动一并清除，零残留）：
```text
posts/
└── 2026-07-20-my-wisdom-tooth-extraction-experience/
    ├── index.md
    └── assets/
        └── wisdom-tooth-care-guide.pdf
```
编译时由 `post-attachments` 集成自动发布至 `/post-assets/<slug>/assets/...`，开发模式下同样开箱即用。

### 11.2 编写语法（零配置单行引用）

只需在 Markdown 中**单行独立引用**同目录相对路径：

#### 基础用法：纯单行文件名引用
```markdown
[wisdom-tooth-care-guide.pdf](./assets/wisdom-tooth-care-guide.pdf)
```
- **自动效果**：
  - 左侧：柔和蓝灰圆角方块 + 干净的线框折角文档图标；
  - 中间：第一行主标题 `wisdom-tooth-care-guide.pdf`，第二行静默副标 `PDF 文档 · 500 B`（编译期自动换算 `B / KB / MB / GB`）；
  - 右侧：默认留白，悬停时底色柔和提亮并浮现极简下载图标（点击整卡任意位置直接下载）。

#### 进阶用法：自定义中文描述标题
```markdown
[拔牙术后全周期护理指南](./assets/wisdom-tooth-care-guide.pdf)
```
- **效果**：
  - 第一行主标题显示为中文：`拔牙术后全周期护理指南`；
  - 第二行副标显示：`PDF 文档 · 500 B`；
  - 触发下载时自动保存为真实文件名。

#### 引用 GitHub Releases 或外部下载链接
若文件体积极大（如几百 MB 的数据集或安装包），建议上传到 GitHub Releases 或网盘，并直接引用：
```markdown
[macOS-Obsidian-Theme-v2.0.zip](https://github.com/f10w-0x00/blog/releases/download/v2.0/theme.zip)
```
系统会自动识别扩展名为 `ZIP 压缩包` 并生成对应的极简下载卡片。

### 11.3 支持的文件类型标签
| 扩展名 | 分类标签 |
| :--- | :--- |
| `.pdf` | PDF 文档 |
| `.md`, `.txt`, `.csv` | Markdown 文档 / 文本文件 / CSV 数据 |
| `.zip`, `.tar`, `.gz`, `.7z`, `.rar` | 压缩包 / 归档 |
| `.epub`, `.mobi`, `.azw3` | 电子书 |
| `.dmg`, `.pkg`, `.ipa` | Apple 镜像 / 安装包 |
| `.exe`, `.msi` | Windows 程序 / 安装包 |
| `.apk` | Android 安装包 |
| `.doc`, `.docx` | Word 文档 |
| `.xls`, `.xlsx` | Excel 表格 |
| `.ppt`, `.pptx` | PPT 演示 |
| `.mp3`, `.wav`, `.flac` | 音频文件 / 无损音频 |
| `.mp4`, `.mov` | 视频文件 |

---

## 12. LaTeX 数学公式规范（KaTeX 编译期渲染）

博客在编译阶段通过 `remark-math` + `rehype-katex` 将 LaTeX 数学公式直接预编译为静态 HTML，**零客户端 JS 运行时开销**，并自托管 KaTeX 样式与数学字体（无外部 CDN 依赖）：

- **行内公式**：使用单美元符号 `$...$` 包裹，如 `$E = mc^2$`、`$\mathcal{O}(n \log n)$`。
- **块级公式**：使用双美元符号 `$$` 独占起止行，支持多行对齐（`aligned`）、矩阵（`pmatrix` / `bmatrix`）、积分与求和等全部 KaTeX 语法；移动端超宽公式自动支持横向平滑滚动。
- **活范例参考**：可直接打开 `posts/2026-11-24-style-and-syntax-showcase/index.md` 查看全部语法的实装效果。


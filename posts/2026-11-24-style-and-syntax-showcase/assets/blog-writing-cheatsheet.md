# 博客 Markdown & LaTeX 写作速查手册

> 将本文件或任意 PDF / ZIP / EPUB 放进当前文章目录的 `./assets/`，在 Markdown 中单行独立引用即可自动生成极简下载卡片。

## 1. 标准文章头（YAML Frontmatter）

```yaml
---
# === 文章基础信息（仅 title 与 date 必填，其余全可选） ===
title: "文章标题"
date: 2026-12-18
category: "学习"              # 唯一文章分类（归档页筛选 + 文末同分类目录，默认「未分类」）
description: "一句话简介"      # 可选：归档卡片摘要、文章副标题、书架弹窗简介
cover: ./assets/cover.png     # 可选：文章横版头图
# draft: true                 # 可选：设为 true 仅本地开发可见，线上与 RSS 自动隐藏

# === 首页 3D 书架配置（可选：写了即上架，删掉即不上架） ===
# shelf:
#   type: book                # 必填：book（精装书）或 paper（学术论文叠）
#   domain: "Systems"         # 可选：二级领域筛选标签（如 Systems / AI / Math）
#   title: "短书名"           # 可选：书脊与封面标题（默认取文章 title）
#   author: "作者或出处"      # 可选：书脊与封面落款（默认取 year）
#   year: 2017                # 可选：出版或发表年份（默认取 date 年份）
#   pages: 611                # 可选：真实页数，自动映射物理厚度
#   color: "#ce263c"          # 可选：书脊主题色（默认莫兰迪色板）
#   cover: ./assets/shelf.jpg # 可选：书架竖版封面（独立于文章横版 cover）
#   order: 1                  # 可选：同领域内排序权重，数字越小越靠前
---
```

## 2. 图片与附件

```markdown
![图片说明](./assets/diagram.png "居中灰色图注文字")
[下载指南.pdf](./assets/guide.pdf)
```

## 3. 虚线笔记框（仅支持 `> [!NOTE]`）

```markdown
> [!NOTE] [例] 求下列三阶行列式
> 这里写例题、推导步骤或公式（标题可选，支持行内公式）。

> [!NOTE]
> 不写标题时不会自动插入 "NOTE"，直接以四边虚线框包裹正文。
```

## 4. LaTeX 数学公式

- 行内公式：`$E = mc^2$`
- 块级公式：

```latex
$$
\int_{-\infty}^{\infty} e^{-x^2}\,dx = \sqrt{\pi}
$$
```

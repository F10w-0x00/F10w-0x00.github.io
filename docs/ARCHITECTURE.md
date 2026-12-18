# 系统架构设计说明 (Architecture)

## 1. 核心架构理念（长期主义「一文一盒」+ 100 年抗脆弱静态架构）

本博客遵循**三层严格分离**与**零运行时第三方依赖**原则，确保写作 10–100 年也不会演变为孤儿图片、死链与臃肿依赖堆积的“屎山”：

1. **纯内容层 (`posts/`)**：采用 **Page Bundle（一文一盒）** 结构，每篇文章拥有独立文件夹 `posts/YYYY-MM-DD-slug/index.md` 与 `assets/` 子目录，同时兼容无图单文件 `posts/YYYY-MM-DD-slug.md`。100% 标准 Markdown + 相对路径，与框架完全解耦。
2. **全站公共资产层 (`public/` & `src/assets/`)**：`public/` 仅存放站点级共享静态资产（Favicon、外链 Favicon、`.nojekyll`），永不混入单篇文章配图或附件；西文与代码字体由 `@fontsource-variable/*` 在构建期按需自托管输出至 `dist/_astro/`，中文走操作系统原生 Hinting 字体（Win 微软雅黑 / Mac 苹方）。
3. **纯程序层 (`src/` & `scripts/`)**：
   - **Astro 5 Content Layer (`src/content.config.ts`)**：通过 `glob()` loader 托管 `posts/`，配合 Zod 强类型 Schema（严格公历日期校验、`shelf.color` HEX 防注入校验与原生 `image()` 校验），构建期由内置 `sharp` 自动输出响应式 AVIF/WebP。
   - **按路由拆分的极速冷启动管线**：`astro.config.mjs` 启用 `inlineStylesheets: 'always'`、`assetsInlineLimit: 0` 与 `prefetch`；各页面仅引入自身所需 CSS/脚本，文章页依据 `detectContentFeatures()` 按需加载 `MathStyles.astro`（KaTeX）、`MonoFont.astro`（JetBrains Mono + 一键复制）与 `ItalicFont.astro`（Figtree Italic）。
   - **同构 O(1) 3D 书架引擎 (`src/utils/shelf-layout.mjs` + `src/scripts/shelf.js`)**：编译期直出 Frame-0 几何位姿与真实 `<a class="shelf-hit">` 链接（零 JS / 崩溃时自动降级为可点击横滑画廊）；运行时以视口自适应窗口惰性计算布局，支持 0–200+ 条目恒定 O(1) 帧耗与零闲置 rAF。
   - **Markdown 编译扩展**：`remark-math` + `rehype-katex`（编译期零 JS 渲染公式）+ `rehype-blog-content.mjs`（极简下载卡片、行内同目录附件自动改写、图注、`[!NOTE]` 虚线笔记框、精确外链 Favicon 与 `realpathSync` 软链防护）+ `post-attachments.mjs` 附件集成。
   - **自动化防劣化与 CI 门禁 (`scripts/` & `.github/workflows/deploy.yml`)**：`pnpm new` 标准化创建文章盒子，`pnpm check` 执行内容/断链/Slug 冲突/软链/单测体检，`pnpm typecheck` 执行 TypeScript 检查，`pnpm verify:dist` 验证构建产物零外链 CDN、零站内断链、RSS XML 合法性与冷启动体积预算；GitHub Actions 在 `push` 与 `pull_request` 上全量串行门禁通过后才发布 Pages。

---

## 2. 工程目录拓扑

```text
.
├── .github/workflows/deploy.yml          # CI 门禁（check -> typecheck -> build -> verify:dist）与 Pages 部署
├── posts/                                # 核心内容层（一文一盒：index.md + assets/）
├── public/                               # 全站公共静态资产（favicon、外链 favicons、.nojekyll）
├── scripts/
│   ├── new-post.mjs                      # 一键创建文章盒子（严格 YAML 转义与日期/路径校验）
│   ├── check-blog.mjs                    # 构建前内容/断链/Slug 碰撞/软链/孤儿资源体检与核心单测
│   └── verify-dist.mjs                   # 构建后 dist/ 产物零 CDN/零断链/书架不变量/RSS/体积预算门禁
├── docs/                                 # 系统设计与排版规范文档
├── src/
│   ├── assets/                           # 构建期优化的站点级图片资产（如顶栏 WebP 头像）
│   ├── components/
│   │   ├── ShelfCover.astro              # 首页 3D 书架封面组件（响应式 AVIF/WebP + 断图排版降级）
│   │   ├── MathStyles.astro              # 按需加载 KaTeX 样式
│   │   ├── MonoFont.astro                # 按需加载 JetBrains Mono 与代码复制脚本
│   │   └── ItalicFont.astro              # 按需加载 Figtree Italic 字体
│   ├── content.config.ts                 # Astro 5 Content Collections Schema
│   ├── integrations/
│   │   └── post-attachments.mjs          # 同目录附件 dev/build 集成（含 realpathSync 软链防护）
│   ├── layouts/
│   │   └── BaseLayout.astro              # 全局骨架、零 FOUC 主题脚本、Canonical、顶栏与设置抽屉
│   ├── pages/
│   │   ├── index.astro                   # 首页：极简 100vh 物理 3D 书架与 0ms 预览弹窗
│   │   ├── 404.astro                     # 静态自定义 404 页面
│   │   ├── blog/
│   │   │   ├── index.astro               # 文档归档页（分类/年份过滤、60° 排序、已读打勾）
│   │   │   └── [...slug].astro           # 动态文章详情页（兼容任意子目录路径与按需资产加载）
│   │   └── rss.xml.js                    # 确定性 RSS 2.0 订阅源（自动过滤草稿、XML 控制字符净化）
│   ├── plugins/
│   │   └── rehype-blog-content.mjs       # Rehype 插件（下载卡片、行内附件改写、图注、虚线框、外链图标）
│   ├── scripts/
│   │   ├── settings.js                   # 全局设置抽屉与 View Transitions 主题切换
│   │   ├── visited.js                    # 文档归档与文章页已读打勾
│   │   ├── code-copy.js                  # 代码块一键复制（含非 HTTPS 降级）
│   │   ├── archive.js                    # 归档筛选与排序交互
│   │   └── shelf.js                      # 首页 O(1) 弹簧物理 3D 书架引擎
│   ├── styles/
│   │   ├── tokens.css                    # Design Tokens 与字体声明
│   │   ├── base.css                      # 基础重置、顶栏、设置抽屉与 404 样式
│   │   ├── shelf.css                     # 首页 3D 书架、零 JS 降级画廊与预览弹窗样式
│   │   ├── archive.css                   # 文档归档页与响应式样式
│   │   └── article.css                   # 文章正文、代码块、虚线笔记框与下载卡片样式
│   └── utils/
│       ├── post-helpers.mjs              # 纯 Node 辅助方法（日期、Slug、URL、特征探测、WCAG 对比度、字数）
│       ├── shelf-layout.mjs              # 同构纯 3D 投影与 O(1) 视窗布局计算模块
│       └── posts.ts                      # 统一文章查询、确定性排序与书架元数据层
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

---

## 3. 发布与本地校验命令

- **日常发布（零命令行）**：直接将单篇 `.md` 或「一文一盒」文件夹放入 `posts/` 并推送/网页上传至 GitHub `main` 分支，GitHub Actions 会自动串行执行 `pnpm check` → `pnpm typecheck` → `pnpm build` → `pnpm verify:dist`，全部通过后自动发布至 GitHub Pages。
- **可选本地命令**（仅在本地预览、改造代码或运行快捷脚本时需要）：

```bash
pnpm install        # 安装依赖（含 astro 与 sharp）
pnpm new <slug>     # 可选：快捷创建新文章盒子
pnpm start          # 可选：启动本地开发服务（http://localhost:4321）
pnpm check          # 运行内容体检、Slug 冲突、站内断链与核心/书架算法单测
pnpm typecheck      # 运行 TypeScript 静态类型检查
pnpm build          # 本地静态打包至 dist/（自动优化图片并过滤草稿）
pnpm verify:dist    # 校验构建产物零外链 CDN、零断链、书架不变量、RSS 与冷启动预算
pnpm preview        # 本地预览 dist/
```

// src/plugins/rehype-blog-content.mjs
import fs from 'node:fs';
import path from 'node:path';

export const FAVICON_MAP = {
  "obsidian.md": "/favicons/external-links/obsidian-md.png",
  "bilibili.com": "/favicons/external-links/bilibili-com.ico",
  "space.bilibili.com": "/favicons/external-links/bilibili-com.ico",
  "www.bilibili.com": "/favicons/external-links/bilibili-com.ico",
  "apple.com": "/favicons/external-links/www-apple-com-cn.png",
  "apple.com.cn": "/favicons/external-links/www-apple-com-cn.png",
  "www.apple.com.cn": "/favicons/external-links/www-apple-com-cn.png",
  "github.com": "/favicons/external-links/github-com.png",
  "yashjawale.github.io": "/favicons/external-links/yashjawale-github-io.png",
  "ggame.gledos.science": "/favicons/external-links/ggame-gledos-science.png",
  "zh.wikipedia.org": "/favicons/external-links/zh-wikipedia-org.ico"
};

const EXT_LABELS = {
  pdf: 'PDF 文档',
  md: 'Markdown 文档',
  txt: '文本文件',
  csv: 'CSV 数据',
  zip: 'ZIP 压缩包',
  rar: 'RAR 压缩包',
  '7z': '7Z 压缩包',
  tar: 'TAR 归档',
  gz: 'GZ 压缩包',
  dmg: 'macOS 镜像',
  pkg: 'macOS 安装包',
  exe: 'Windows 程序',
  msi: 'Windows 安装包',
  apk: 'Android 安装包',
  ipa: 'iOS 安装包',
  epub: 'EPUB 电子书',
  mobi: 'MOBI 电子书',
  azw3: 'Kindle 电子书',
  doc: 'Word 文档',
  docx: 'Word 文档',
  xls: 'Excel 表格',
  xlsx: 'Excel 表格',
  ppt: 'PPT 演示',
  pptx: 'PPT 演示',
  mp3: '音频文件',
  wav: '音频文件',
  flac: '无损音频',
  mp4: '视频文件',
  mov: '视频文件'
};

const IMAGE_EXTS = new Set(['png', 'jpg', 'jpeg', 'webp', 'avif', 'gif', 'svg', 'bmp', 'ico']);

function formatBytes(bytes) {
  if (!Number.isFinite(bytes) || bytes <= 0) return '';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
}

function getNodeDeepText(n) {
  if (!n) return '';
  if (n.type === 'text') return n.value || '';
  if (n.children && Array.isArray(n.children)) {
    return n.children.map(getNodeDeepText).join('');
  }
  return '';
}

function normalizeClassList(className) {
  if (Array.isArray(className)) return className.map(String);
  if (typeof className === 'string') return className.trim().split(/\s+/).filter(Boolean);
  return [];
}

function safeRealpath(dirPath) {
  try {
    return fs.realpathSync(dirPath);
  } catch {
    return dirPath;
  }
}

function isContainedRealFile(candidatePath, baseDir, realBaseDir) {
  if (!candidatePath.startsWith(baseDir + path.sep)) return { ok: false, size: null };
  try {
    if (!fs.existsSync(candidatePath)) return { ok: false, size: null };
    const realTarget = fs.realpathSync(candidatePath);
    if (!realTarget.startsWith(realBaseDir + path.sep)) return { ok: false, size: null };
    const st = fs.statSync(realTarget);
    if (!st.isFile()) return { ok: false, size: null };
    return { ok: true, size: st.size, realTarget };
  } catch {
    return { ok: false, size: null };
  }
}

function splitHrefSuffix(href) {
  const match = href.match(/^([^?#]+)([?#][\s\S]*)?$/);
  return {
    cleanUrl: match ? match[1] : href,
    suffix: match && match[2] ? match[2] : '',
  };
}

function safeDecode(str) {
  try {
    return decodeURIComponent(str);
  } catch {
    return str;
  }
}

function isExternalOrSpecialHref(href) {
  return /^(?:https?:|\/\/|#|mailto:|tel:|data:|javascript:)/i.test(href);
}

export default function rehypeBlogContent() {
  const postsDir = path.resolve(process.cwd(), "posts");
  const publicDir = path.resolve(process.cwd(), "public");
  const realPostsDir = safeRealpath(postsDir);
  const realPublicDir = safeRealpath(publicDir);

  return function transformer(tree, vfile) {
    const sourceFile = (vfile && Array.isArray(vfile.history) && vfile.history[0]) || (vfile && vfile.path) || "";

    function resolveCoLocatedAsset(rawHref) {
      const { cleanUrl, suffix } = splitHrefSuffix(rawHref);
      const decodedClean = safeDecode(cleanUrl);
      const physicalName = path.basename(decodedClean) || "download";

      if (isExternalOrSpecialHref(rawHref)) {
        return { resolvedHref: rawHref, fileSizeBytes: null, physicalName, cleanUrl, isLocalPostAsset: false };
      }

      if (rawHref.startsWith("/")) {
        // 兼容旧版 public/ 绝对路径（如 /files/...）
        const relativePath = decodedClean.replace(/^\/+/, "");
        const localPath = path.resolve(publicDir, relativePath);
        const check = isContainedRealFile(localPath, publicDir, realPublicDir);
        return {
          resolvedHref: rawHref,
          fileSizeBytes: check.ok ? check.size : null,
          physicalName,
          cleanUrl,
          isLocalPostAsset: false,
        };
      }

      if (sourceFile) {
        // 「一文一盒」同目录相对路径（如 ./assets/guide.pdf）
        const localPath = path.resolve(path.dirname(sourceFile), decodedClean);
        if (localPath.startsWith(postsDir + path.sep)) {
          const check = isContainedRealFile(localPath, postsDir, realPostsDir);
          // 若磁盘上存在但为越界软链接，拒绝改写
          if (fs.existsSync(localPath) && !check.ok) {
            return {
              resolvedHref: rawHref,
              fileSizeBytes: null,
              physicalName,
              cleanUrl,
              isLocalPostAsset: false,
            };
          }
          const relFromPosts = path.relative(postsDir, localPath);
          const encodedRel = relFromPosts.split(path.sep).map(encodeURIComponent).join("/");
          return {
            resolvedHref: `/post-assets/${encodedRel}${suffix}`,
            fileSizeBytes: check.ok ? check.size : null,
            physicalName,
            cleanUrl,
            isLocalPostAsset: true,
          };
        }
      }

      return { resolvedHref: rawHref, fileSizeBytes: null, physicalName, cleanUrl, isLocalPostAsset: false };
    }

    function visit(node) {
      if (!node) return;

      if (node.type === "element") {
        // 0. 单行文件引用自动转换为极简附件下载卡片（支持同目录相对路径 ./assets/xxx、传统 /files/xxx 与外链）
        if (node.tagName === "p" && node.children && Array.isArray(node.children)) {
          const nonWhitespace = node.children.filter(c => !(c.type === "text" && !c.value.trim()));
          if (nonWhitespace.length === 1 && nonWhitespace[0].tagName === "a") {
            const aNode = nonWhitespace[0];
            let href = (aNode.properties && aNode.properties.href) ? String(aNode.properties.href).trim() : "";
            const isExplicitDownload = href.startsWith("download:") || aNode.properties?.download !== undefined;
            if (href.startsWith("download:")) {
              href = href.replace(/^download:/, "");
            }
            const { cleanUrl } = splitHrefSuffix(href);
            const extMatch = cleanUrl.match(/\.([a-z0-9]+)$/i);
            const ext = extMatch ? extMatch[1].toLowerCase() : "";
            const isFilesDir = cleanUrl.includes("/files/");
            const isDownloadable = isExplicitDownload || isFilesDir || (ext && EXT_LABELS[ext]);

            if (isDownloadable) {
              const { resolvedHref, fileSizeBytes, physicalName } = resolveCoLocatedAsset(href);

              const formattedSize = formatBytes(fileSizeBytes);
              const typeLabel = EXT_LABELS[ext] || (ext ? `${ext.toUpperCase()} 文件` : "文件");
              const rawUserText = getNodeDeepText(aNode).trim();
              let displayTitle = physicalName;
              if (rawUserText && rawUserText !== href && rawUserText !== cleanUrl) {
                displayTitle = rawUserText;
              }
              const displayMeta = formattedSize ? `${typeLabel} · ${formattedSize}` : typeLabel;

              node.tagName = "a";
              node.properties = {
                href: resolvedHref,
                download: physicalName,
                className: ["file-asset-card"],
                target: "_blank",
                rel: "noopener noreferrer",
                "data-file-ext": ext || "file",
                title: `${displayTitle} (${physicalName})`
              };
              node.children = [
                {
                  type: "element",
                  tagName: "span",
                  properties: { className: ["file-asset-icon"], ariaHidden: "true" },
                  children: [
                    {
                      type: "element",
                      tagName: "svg",
                      properties: {
                        viewBox: "0 0 24 24",
                        fill: "none",
                        stroke: "currentColor",
                        strokeWidth: "1.85",
                        strokeLinecap: "round",
                        strokeLinejoin: "round",
                        width: 19,
                        height: 19,
                        ariaHidden: "true",
                        focusable: "false"
                      },
                      children: [
                        {
                          type: "element",
                          tagName: "path",
                          properties: {
                            d: "M14.5 3.5H7.5A2 2 0 0 0 5.5 5.5v13a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2V8.5L14.5 3.5Z"
                          },
                          children: []
                        },
                        {
                          type: "element",
                          tagName: "path",
                          properties: { d: "M14 3.5v4.5a1 1 0 0 0 1 1h3.5" },
                          children: []
                        }
                      ]
                    }
                  ]
                },
                {
                  type: "element",
                  tagName: "span",
                  properties: { className: ["file-asset-body"] },
                  children: [
                    {
                      type: "element",
                      tagName: "span",
                      properties: { className: ["file-asset-title"] },
                      children: [{ type: "text", value: displayTitle }]
                    },
                    {
                      type: "element",
                      tagName: "span",
                      properties: { className: ["file-asset-meta"] },
                      children: [{ type: "text", value: displayMeta }]
                    }
                  ]
                },
                {
                  type: "element",
                  tagName: "span",
                  properties: { className: ["file-asset-download"], ariaHidden: "true" },
                  children: [
                    {
                      type: "element",
                      tagName: "svg",
                      properties: {
                        viewBox: "0 0 24 24",
                        fill: "none",
                        stroke: "currentColor",
                        strokeWidth: "1.85",
                        strokeLinecap: "round",
                        strokeLinejoin: "round",
                        width: 20,
                        height: 20,
                        ariaHidden: "true",
                        focusable: "false"
                      },
                      children: [
                        {
                          type: "element",
                          tagName: "path",
                          properties: { d: "M12 4.5v11" },
                          children: []
                        },
                        {
                          type: "element",
                          tagName: "path",
                          properties: { d: "m7.75 11.25 4.25 4.25 4.25-4.25" },
                          children: []
                        },
                        {
                          type: "element",
                          tagName: "path",
                          properties: { d: "M5.5 19.5h13" },
                          children: []
                        }
                      ]
                    }
                  ]
                }
              ];
              return;
            }
          }
        }

        // 1. 图注 Figure 转换: p > img[title]
        if (node.tagName === "p" && node.children && node.children.length === 1 && node.children[0].tagName === "img") {
          const img = node.children[0];
          const title = img.properties && (img.properties.title || img.properties["data-caption"]);
          if (title) {
            node.tagName = "figure";
            node.properties = node.properties || {};
            node.properties.className = ["post-image-figure"];
            img.properties.loading = "lazy";
            img.properties.decoding = "async";
            node.children = [
              img,
              {
                type: "element",
                tagName: "figcaption",
                properties: { className: ["post-image-caption"] },
                children: [{ type: "text", value: title }]
              }
            ];
          }
        }

        // 2. 独立 img 补充 loading/decoding
        if (node.tagName === "img") {
          node.properties = node.properties || {};
          node.properties.loading = node.properties.loading || "lazy";
          node.properties.decoding = node.properties.decoding || "async";
        }

        // 3. 虚线笔记框转换（仅支持 > [!NOTE] 语法，可选自定义标题；不写标题时不插入默认标题）
        if (node.tagName === "blockquote") {
          const firstEl = node.children && node.children.find(c => c.type === "element");
          const firstP = firstEl && firstEl.tagName === "p" ? firstEl : null;
          if (firstP && firstP.children && firstP.children[0] && firstP.children[0].type === "text") {
            const firstText = firstP.children[0].value;
            const match = firstText.match(/^\s*\[!NOTE\](?=[ \t\r\n]|$)/i);
            if (match) {
              node.properties = node.properties || {};
              node.properties.className = ["callout", "callout-note"];

              // 剥离 [!NOTE] 标记及其后的行内空白
              firstP.children[0].value = firstText.substring(match[0].length).replace(/^[ \t]+/, "");

              // 将首段中第一个换行（\n 或 <br>）之前的内容作为可选标题（支持行内公式、加粗等富文本）
              const titleChildren = [];
              const bodyChildren = [];
              let inTitle = true;

              for (const child of firstP.children) {
                if (!inTitle) {
                  bodyChildren.push(child);
                  continue;
                }
                if (child.type === "text") {
                  const nlMatch = child.value.match(/\r?\n/);
                  if (nlMatch) {
                    const before = child.value.slice(0, nlMatch.index);
                    const after = child.value.slice(nlMatch.index + nlMatch[0].length).replace(/^(?:\r?\n)+/, "");
                    if (before) titleChildren.push({ type: "text", value: before });
                    if (after) bodyChildren.push({ type: "text", value: after });
                    inTitle = false;
                  } else if (child.value) {
                    titleChildren.push(child);
                  }
                } else if (child.type === "element" && child.tagName === "br") {
                  inTitle = false;
                } else {
                  titleChildren.push(child);
                }
              }

              // 清理标题首尾纯空白节点与尾部空格
              while (titleChildren.length > 0 && titleChildren[0].type === "text" && !titleChildren[0].value.trim()) {
                titleChildren.shift();
              }
              while (
                titleChildren.length > 0 &&
                titleChildren[titleChildren.length - 1].type === "text" &&
                !titleChildren[titleChildren.length - 1].value.trim()
              ) {
                titleChildren.pop();
              }
              if (titleChildren.length > 0 && titleChildren[titleChildren.length - 1].type === "text") {
                titleChildren[titleChildren.length - 1].value = titleChildren[titleChildren.length - 1].value.replace(/[ \t]+$/, "");
              }

              // 清理正文前导空行
              while (bodyChildren.length > 0 && bodyChildren[0].type === "text") {
                bodyChildren[0].value = bodyChildren[0].value.replace(/^(?:\r?\n)+/, "");
                if (!bodyChildren[0].value) {
                  bodyChildren.shift();
                } else {
                  break;
                }
              }

              firstP.children = bodyChildren;

              // 仅当作者显式写了标题时插入 .callout-title
              if (titleChildren.length > 0) {
                node.children.unshift({
                  type: "element",
                  tagName: "p",
                  properties: { className: ["callout-title"] },
                  children: titleChildren
                });
              }

              // 如果首个 p 剥离后为空则移除
              if (firstP.children.length === 0) {
                const pIdx = node.children.indexOf(firstP);
                if (pIdx !== -1) node.children.splice(pIdx, 1);
              }
            }
          }
        }

        // 4. 行内同目录附件改写 + 外链自动注入 Favicon（跳过下载卡片）
        if (node.tagName === "a" && node.properties && node.properties.href) {
          const classes = normalizeClassList(node.properties.className);
          if (classes.includes("file-asset-card")) {
            return;
          }

          let href = String(node.properties.href).trim();
          const hasDownloadPrefix = href.startsWith("download:");
          if (hasDownloadPrefix) {
            href = href.replace(/^download:/, "");
            node.properties.href = href;
          }

          // 4a. 行内同目录相对附件链接（如句子中的 [指南](./assets/guide.pdf)）自动改写为 /post-assets/...，杜绝生产 404
          if (!isExternalOrSpecialHref(href) && !href.startsWith("/") && sourceFile) {
            const { cleanUrl } = splitHrefSuffix(href);
            const extMatch = cleanUrl.match(/\.([a-z0-9]+)$/i);
            const ext = extMatch ? extMatch[1].toLowerCase() : "";
            const inAssetsFolder = /(?:^|\/)assets\//.test(cleanUrl);
            const isInlineAsset =
              hasDownloadPrefix ||
              node.properties.download !== undefined ||
              (ext && Boolean(EXT_LABELS[ext])) ||
              (inAssetsFolder && ext && !IMAGE_EXTS.has(ext));

            if (isInlineAsset) {
              const { resolvedHref, physicalName, isLocalPostAsset } = resolveCoLocatedAsset(href);
              if (isLocalPostAsset) {
                node.properties.href = resolvedHref;
                if (hasDownloadPrefix && node.properties.download === undefined) {
                  node.properties.download = physicalName;
                }
              }
            }
          }

          // 4b. 外链自动注入 Favicon（精确主机名判定，兼容字符串/数组 className）
          if (href.startsWith("http://") || href.startsWith("https://")) {
            try {
              const url = new URL(href);
              const host = url.hostname.toLowerCase().replace(/^www\./, "");
              if (host !== "f10w-0x00.github.io") {
                node.properties.target = "_blank";
                node.properties.rel = "noopener noreferrer";
                if (!classes.includes("external-link-with-favicon")) {
                  classes.push("external-link-with-favicon");
                }
                node.properties.className = classes;
                node.properties["data-link-reading-kind"] = "external";

                let iconSrc = null;
                const exactHostname = url.hostname.toLowerCase();
                for (const [domain, iconPath] of Object.entries(FAVICON_MAP)) {
                  if (exactHostname === domain || exactHostname.endsWith("." + domain)) {
                    iconSrc = iconPath;
                    break;
                  }
                }

                if (iconSrc) {
                  const hasFavicon =
                    node.children &&
                    node.children.some(
                      (c) =>
                        c.tagName === "img" &&
                        c.properties &&
                        normalizeClassList(c.properties.className).includes("external-link-favicon")
                    );
                  if (!hasFavicon) {
                    node.children.unshift({
                      type: "element",
                      tagName: "img",
                      properties: {
                        src: iconSrc,
                        alt: "",
                        className: ["external-link-favicon"],
                        width: 16,
                        height: 16,
                        loading: "lazy",
                        decoding: "async",
                        ariaHidden: "true"
                      },
                      children: []
                    });
                  }
                }
              }
            } catch {}
          }
        }
      }

      if (node.children && Array.isArray(node.children)) {
        for (let i = 0; i < node.children.length; i++) {
          visit(node.children[i]);
        }
      }
    }

    visit(tree);
  };
}

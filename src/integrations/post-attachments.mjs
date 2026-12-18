// src/integrations/post-attachments.mjs
// 将文章同目录（posts/<slug>/assets/...）中的下载附件自动接入 dev 服务器与静态构建产物
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const POST_ASSETS_PREFIX = '/post-assets/';

const MIME_TYPES = {
  '.pdf': 'application/pdf',
  '.zip': 'application/zip',
  '.gz': 'application/gzip',
  '.tar': 'application/x-tar',
  '.7z': 'application/x-7z-compressed',
  '.rar': 'application/vnd.rar',
  '.md': 'text/markdown; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.csv': 'text/csv; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.epub': 'application/epub+zip',
  '.doc': 'application/msword',
  '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  '.xls': 'application/vnd.ms-excel',
  '.xlsx': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  '.ppt': 'application/vnd.ms-powerpoint',
  '.pptx': 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
  '.flac': 'audio/flac',
  '.mp4': 'video/mp4',
  '.mov': 'video/quicktime',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.svg': 'image/svg+xml',
};

function walkHtmlFiles(dir) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkHtmlFiles(full));
    } else if (entry.name.endsWith('.html')) {
      results.push(full);
    }
  }
  return results;
}

function decodeHtmlEntities(str) {
  return String(str)
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&#(\d+);/g, (_, num) => String.fromCodePoint(Number(num)))
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)));
}

function decodePathSegments(urlPath) {
  return urlPath
    .split('/')
    .filter(Boolean)
    .map((seg) => {
      try {
        return decodeURIComponent(seg);
      } catch {
        return seg;
      }
    });
}

function hasUnsafeSegment(segments) {
  return segments.some((s) => !s || s === '.' || s === '..' || s.includes('\0') || s.includes('\\'));
}

function isPostSourceMarkdown(segments) {
  const filename = segments[segments.length - 1] || '';
  if (!filename.toLowerCase().endsWith('.md')) return false;
  // 允许位于 assets/ 子目录下的 Markdown 附件（如 blog-writing-cheatsheet.md），拦截文章源码 index.md 等
  const parentDirs = segments.slice(0, -1).map((s) => s.toLowerCase());
  return !parentDirs.includes('assets');
}

function resolveContainedRealFile(postsDir, realPostsDir, segments) {
  if (segments.length === 0 || hasUnsafeSegment(segments)) return null;
  const candidate = path.resolve(postsDir, ...segments);
  if (!candidate.startsWith(postsDir + path.sep)) return null;
  try {
    if (!fs.existsSync(candidate)) return null;
    const realTarget = fs.realpathSync(candidate);
    if (!realTarget.startsWith(realPostsDir + path.sep)) return null;
    if (!fs.statSync(realTarget).isFile()) return null;
    return realTarget;
  } catch {
    return null;
  }
}

export default function postAttachments() {
  const postsDir = path.resolve(process.cwd(), 'posts');
  let realPostsDir = postsDir;
  try {
    realPostsDir = fs.realpathSync(postsDir);
  } catch {}

  return {
    name: 'post-attachments',
    hooks: {
      // 开发模式（pnpm dev）直接从 posts/ 实时提供 /post-assets/ 附件下载（防路径穿越、软链逃逸与源码泄露）
      'astro:server:setup': ({ server }) => {
        server.middlewares.use((req, res, next) => {
          const rawUrl = req.url ? req.url.split('?')[0].split('#')[0] : '';
          if (!rawUrl.startsWith(POST_ASSETS_PREFIX)) {
            return next();
          }

          const relUrl = rawUrl.slice(POST_ASSETS_PREFIX.length);
          const segments = decodePathSegments(relUrl);
          if (segments.length === 0) return next();

          if (isPostSourceMarkdown(segments)) {
            res.statusCode = 404;
            res.end('Not Found');
            return;
          }

          const realPath = resolveContainedRealFile(postsDir, realPostsDir, segments);
          if (!realPath) {
            res.statusCode = 404;
            res.end('Not Found');
            return;
          }

          const ext = path.extname(realPath).toLowerCase();
          res.setHeader('Content-Type', MIME_TYPES[ext] || 'application/octet-stream');
          fs.createReadStream(realPath).pipe(res);
        });
      },

      // 生产构建（pnpm build）仅拷贝已发布 HTML 实际引用的附件至 dist/post-assets/
      'astro:build:done': ({ dir, logger }) => {
        const outDir = path.resolve(fileURLToPath(dir));
        const outAssetsRoot = path.resolve(outDir, 'post-assets');
        const htmlFiles = walkHtmlFiles(outDir);
        const referenced = new Set();

        const attrRegex = /\b(?:href|src)\s*=\s*(?:"(\/post-assets\/[^"#?]+)"|'(\/post-assets\/[^'#?]+)')/gi;

        for (const htmlPath of htmlFiles) {
          const html = fs.readFileSync(htmlPath, 'utf8');
          for (const match of html.matchAll(attrRegex)) {
            const rawCaptured = match[1] || match[2];
            if (rawCaptured) {
              referenced.add(decodeHtmlEntities(rawCaptured));
            }
          }
        }

        let copiedCount = 0;
        for (const assetUrl of referenced) {
          const relUrl = assetUrl.slice(POST_ASSETS_PREFIX.length);
          const segments = decodePathSegments(relUrl);
          const realSrcPath = resolveContainedRealFile(postsDir, realPostsDir, segments);

          if (!realSrcPath) {
            throw new Error(`[post-attachments] 引用的文章附件不存在或越界（含软链逃逸检查）: ${assetUrl}`);
          }

          const dstPath = path.resolve(outAssetsRoot, ...segments);
          if (!dstPath.startsWith(outAssetsRoot + path.sep)) {
            throw new Error(`[post-attachments] 目标输出路径越界: ${assetUrl}`);
          }

          fs.mkdirSync(path.dirname(dstPath), { recursive: true });
          fs.copyFileSync(realSrcPath, dstPath);
          copiedCount++;
        }

        if (copiedCount > 0) {
          logger.info(`Copied ${copiedCount} co-located post attachment(s) to dist/post-assets/`);
        }
      },
    },
  };
}

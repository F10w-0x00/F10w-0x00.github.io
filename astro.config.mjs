import { defineConfig } from 'astro/config';
import remarkMath from 'remark-math';
import remarkMermaid from './src/plugins/remark-mermaid.mjs';
import rehypeKatex from 'rehype-katex';
import postAttachments from './src/integrations/post-attachments.mjs';
import rehypeBlogContent from './src/plugins/rehype-blog-content.mjs';

// https://astro.build/config
export default defineConfig({
  site: 'https://f10w-0x00.github.io',
  output: 'static',
  build: {
    format: 'directory',
    inlineStylesheets: 'always',
  },
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'hover',
  },
  vite: {
    build: {
      assetsInlineLimit: 0,
    },
  },
  integrations: [postAttachments()],
  markdown: {
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
      wrap: false,
    },
    remarkPlugins: [remarkMermaid, remarkMath],
    rehypePlugins: [rehypeKatex, rehypeBlogContent],
  },
});

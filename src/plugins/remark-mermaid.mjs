// src/plugins/remark-mermaid.mjs
// Build-time Mermaid -> static inline SVG renderer (zero client JS, zero external CDN, theme-aware via CSS vars).
import { renderMermaidSVG } from 'beautiful-mermaid';

function normalizeMermaidSvg(rawSvg, idx) {
  // Strip any external Google Fonts @import emitted by beautiful-mermaid (strict zero-CDN policy)
  // and drop the repeated per-SVG <style> block since styles live centrally in article.css.
  let svg = rawSvg.replace(/<style>[\s\S]*?<\/style>\s*/i, '');

  // Scope internal SVG IDs (e.g., arrowheads/markers) per diagram so multiple charts never collide.
  const prefix = `mmd-${idx}-`;
  const ids = new Set();
  for (const m of svg.matchAll(/\bid="([^"]+)"/g)) ids.add(m[1]);
  for (const id of ids) {
    const escaped = id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    svg = svg
      .replace(new RegExp(`\\bid="${escaped}"`, 'g'), `id="${prefix}${id}"`)
      .replace(new RegExp(`url\\(#${escaped}\\)`, 'g'), `url(#${prefix}${id})`)
      .replace(new RegExp(`href="#${escaped}"`, 'g'), `href="#${prefix}${id}"`);
  }

  // Ensure responsive crisp rendering and accessibility without hardcoded inline palette overrides.
  svg = svg
    .replace(/\s+style="[^"]*"/, '')
    .replace('<svg ', '<svg class="mermaid-svg" role="img" aria-label="Diagram" ');

  return svg.trim();
}

export default function remarkMermaid() {
  return function transformer(tree) {
    let idx = 0;

    function visit(node, parent, index) {
      if (!node) return;
      if (node.type === 'code' && typeof node.lang === 'string' && node.lang.trim().toLowerCase() === 'mermaid') {
        const source = String(node.value || '').trim();
        if (!source) return;
        idx += 1;
        const rawSvg = renderMermaidSVG(source, {
          bg: 'var(--bg)',
          fg: 'var(--text)',
          line: 'var(--muted)',
          border: 'var(--border-soft)',
          accent: 'var(--muted-strong)',
          muted: 'var(--muted)',
          surface: 'var(--bg-soft)',
          font: 'Figtree Variable',
          padding: 18,
          nodeSpacing: 22,
          layerSpacing: 28,
          transparent: true,
        });
        const cleanSvg = normalizeMermaidSvg(rawSvg, idx);
        if (parent && Array.isArray(parent.children) && typeof index === 'number') {
          parent.children[index] = {
            type: 'html',
            value: `<figure class="mermaid-figure">${cleanSvg}</figure>`,
          };
        }
        return;
      }

      if (Array.isArray(node.children)) {
        for (let i = 0; i < node.children.length; i++) {
          visit(node.children[i], node, i);
        }
      }
    }

    visit(tree, null, null);
  };
}

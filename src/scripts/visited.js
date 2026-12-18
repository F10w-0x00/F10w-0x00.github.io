// src/scripts/visited.js
// 已读博文（Visited Checkmark）本地标记（仅在文档列表页与文章详情页加载）

(() => {
  const STORAGE_PREFIX = document.documentElement.dataset.storageNamespace || 'KenShelter';
  const visitedKey = `${STORAGE_PREFIX}-visited-posts`;
  let bound = false;

  function getVisitedSet() {
    try {
      const raw = window.localStorage?.getItem(visitedKey);
      if (!raw) return new Set();
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? new Set(parsed.filter((v) => typeof v === 'string')) : new Set();
    } catch {
      return new Set();
    }
  }

  function saveVisited(slug) {
    if (!slug) return;
    try {
      const visited = getVisitedSet();
      if (visited.has(slug)) return;
      visited.add(slug);
      window.localStorage?.setItem(visitedKey, JSON.stringify([...visited]));
    } catch {}
  }

  function updateMarks() {
    const cards = document.querySelectorAll('[data-reading-post-slug]');
    if (cards.length === 0) return;
    const visited = getVisitedSet();
    cards.forEach((card) => {
      const slug = card.getAttribute('data-reading-post-slug');
      const icon = card.querySelector('[data-post-visited-icon]');
      if (slug && icon) {
        icon.classList.toggle('is-visited', visited.has(slug));
      }
    });
  }

  function initVisitedMarks() {
    const readingElem = document.querySelector('[data-post-reading]');
    if (readingElem) {
      const slug = readingElem.getAttribute('data-reading-post-slug');
      if (slug) saveVisited(slug);
    }

    if (!bound) {
      bound = true;
      window.addEventListener('pageshow', updateMarks);

      document.addEventListener(
        'click',
        (e) => {
          const target = e.target;
          if (!(target instanceof Element)) return;
          const link = target.closest('a[href^="/blog/"]');
          if (!link) return;
          const href = link.getAttribute('href') || '';
          if (href === '/blog/' || href.startsWith('/blog/?')) return;
          const card = link.closest('[data-reading-post-slug]');
          if (!card) return;
          const slug = card.getAttribute('data-reading-post-slug');
          if (!slug) return;
          saveVisited(slug);
          const icon = card.querySelector('[data-post-visited-icon]');
          if (icon) icon.classList.add('is-visited');
        },
        { passive: true }
      );
    }

    updateMarks();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initVisitedMarks, { once: true });
  } else {
    initVisitedMarks();
  }
})();

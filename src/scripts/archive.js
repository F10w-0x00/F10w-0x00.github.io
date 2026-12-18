// src/scripts/archive.js
// 文档归档筛选与 60 度旋转排序交互（独立延迟模块，仅在 /blog/ 加载）

(() => {
  function initArchive(archiveEl) {
    if (!archiveEl || archiveEl.dataset.initialized === 'true') return;
    archiveEl.dataset.initialized = 'true';

    const filterButtons = Array.from(archiveEl.querySelectorAll('.archive-filter-button'));
    const sortButton = archiveEl.querySelector('.archive-sort-button');
    const postsContainer = archiveEl.querySelector('[data-blog-archive-posts]');
    const postItems = Array.from(archiveEl.querySelectorAll('[data-blog-post]'));
    const emptyEl = archiveEl.querySelector('[data-blog-archive-empty]');
    const categoryBtn = archiveEl.querySelector('[data-blog-filter="category"]');
    const yearBtn = archiveEl.querySelector('[data-blog-filter="year"]');

    if (!postsContainer) return;

    function closeAllMenus(exceptButton) {
      filterButtons.forEach((btn) => {
        if (btn !== exceptButton) {
          btn.setAttribute('aria-expanded', 'false');
          const control = btn.closest('.archive-filter-control');
          const menu = control?.querySelector('.archive-filter-menu');
          if (menu) menu.setAttribute('hidden', '');
        }
      });
    }

    function updateList(reorder = true) {
      const selectedCategory = categoryBtn?.dataset.filterValue || '';
      const selectedYear = yearBtn?.dataset.filterValue || '';
      const sortOrder = sortButton?.dataset.blogSort || 'desc';

      let visibleCount = 0;

      const list = reorder
        ? [...postItems].sort((a, b) => {
            const dateA = Number(a.dataset.date || 0);
            const dateB = Number(b.dataset.date || 0);
            return sortOrder === 'asc' ? dateA - dateB : dateB - dateA;
          })
        : postItems;

      const frag = reorder ? document.createDocumentFragment() : null;
      list.forEach((item) => {
        const matchCategory = !selectedCategory || item.dataset.category === selectedCategory;
        const matchYear = !selectedYear || item.dataset.year === selectedYear;
        const isVisible = matchCategory && matchYear;

        item.hidden = !isVisible;
        if (isVisible) visibleCount++;
        if (frag) frag.appendChild(item);
      });

      if (frag) {
        if (emptyEl && emptyEl.parentNode === postsContainer) {
          postsContainer.insertBefore(frag, emptyEl);
        } else {
          postsContainer.appendChild(frag);
        }
      }

      if (emptyEl) {
        emptyEl.hidden = visibleCount > 0;
      }
    }

    function syncUrlParams() {
      try {
        const params = new URLSearchParams(window.location.search);
        const catVal = categoryBtn?.dataset.filterValue || '';
        const yearVal = yearBtn?.dataset.filterValue || '';
        if (catVal) params.set('category', catVal);
        else params.delete('category');
        if (yearVal) params.set('year', yearVal);
        else params.delete('year');
        const query = params.toString();
        const newUrl = `${window.location.pathname}${query ? `?${query}` : ''}${window.location.hash}`;
        window.history.replaceState(null, '', newUrl);
      } catch {}
    }

    function selectOption(btn, optionEl) {
      const control = btn.closest('.archive-filter-control');
      const label = btn.querySelector('[data-filter-label]');
      const options = Array.from(control?.querySelectorAll('[data-filter-option]') || []);
      const val = optionEl.dataset.filterOption || '';
      btn.dataset.filterValue = val;
      if (label) {
        label.textContent = optionEl.dataset.optionLabel || optionEl.textContent?.trim() || '';
      }
      options.forEach((opt) => {
        opt.setAttribute('aria-selected', String(opt === optionEl));
      });
    }

    let hasInitialUrlFilter = false;
    try {
      const currentParams = new URLSearchParams(window.location.search);
      filterButtons.forEach((btn) => {
        const filterName = btn.dataset.blogFilter;
        const urlVal = filterName ? currentParams.get(filterName) : null;
        if (!urlVal) return;
        const control = btn.closest('.archive-filter-control');
        const options = Array.from(control?.querySelectorAll('[data-filter-option]') || []);
        const matchingOpt = options.find((opt) => (opt.dataset.filterOption || '') === urlVal);
        if (matchingOpt) {
          selectOption(btn, matchingOpt);
          hasInitialUrlFilter = true;
        }
      });
    } catch {}

    filterButtons.forEach((btn) => {
      const control = btn.closest('.archive-filter-control');
      const menu = control?.querySelector('.archive-filter-menu');
      const options = Array.from(control?.querySelectorAll('[data-filter-option]') || []);

      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = btn.getAttribute('aria-expanded') === 'true';
        closeAllMenus(btn);
        btn.setAttribute('aria-expanded', String(!isOpen));
        if (menu) {
          if (isOpen) menu.setAttribute('hidden', '');
          else menu.removeAttribute('hidden');
        }
      });

      options.forEach((opt) => {
        opt.addEventListener('click', (e) => {
          e.stopPropagation();
          selectOption(btn, opt);
          closeAllMenus();
          syncUrlParams();
          updateList(false);
        });
      });
    });

    document.addEventListener('click', (e) => {
      const target = e.target;
      if (target instanceof Node && !archiveEl.contains(target)) {
        closeAllMenus();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeAllMenus();
    });

    if (sortButton) {
      sortButton.addEventListener('click', () => {
        const currentSort = sortButton.dataset.blogSort === 'asc' ? 'desc' : 'asc';
        const labelEl = sortButton.querySelector('[data-sort-label]');
        const prevRotation = Number(sortButton.dataset.sortRotation || 180);
        const nextRotation = prevRotation + 60;

        sortButton.dataset.blogSort = currentSort;
        sortButton.dataset.sortRotation = String(nextRotation);
        sortButton.style.setProperty('--sort-triangle-rotation', `${nextRotation}deg`);

        if (labelEl) {
          labelEl.textContent =
            currentSort === 'asc'
              ? sortButton.dataset.sortLabelAsc || '从旧到新'
              : sortButton.dataset.sortLabelDesc || '从新到旧';
        }

        updateList(true);
      });
    }

    if (hasInitialUrlFilter) {
      updateList(false);
    }
  }

  function boot() {
    document.querySelectorAll('[data-blog-archive]').forEach(initArchive);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
})();

// src/scripts/settings.js
// 轻量全局设置抽屉脚本：主题切换（支持 View Transition）、字号与阅读宽度偏好

(() => {
  const STORAGE_PREFIX = document.documentElement.dataset.storageNamespace || 'KenShelter';

  function readStorage(key) {
    try {
      return window.localStorage?.getItem(key) ?? null;
    } catch {
      return null;
    }
  }

  function writeStorage(key, value) {
    try {
      window.localStorage?.setItem(key, value);
    } catch {}
  }

  function removeStorage(key) {
    try {
      window.localStorage?.removeItem(key);
    } catch {}
  }

  function initSettingsPanel() {
    const toggleBtn = document.querySelector('[data-settings-toggle]');
    const panel = document.querySelector('[data-settings-panel]');
    if (!toggleBtn || !panel || panel.dataset.settingsReady === 'true') return;
    panel.dataset.settingsReady = 'true';

    const root = document.documentElement;
    const isReducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    const getSystemTheme = () => (window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    const resolveTheme = (t) => (t === 'light' || t === 'dark' ? t : getSystemTheme());

    const optionButtons = Array.from(panel.querySelectorAll('[data-setting-option]'));
    const optionsByName = new Map();
    for (const btn of optionButtons) {
      const name = btn.getAttribute('data-setting-name');
      if (!name) continue;
      let group = optionsByName.get(name);
      if (!group) {
        group = { btns: [], control: btn.closest('.segmented-control') };
        optionsByName.set(name, group);
      }
      group.btns.push(btn);
    }

    const updateSettingState = (name, value) => {
      const group = optionsByName.get(name);
      if (!group) return;
      const activeIdx = group.btns.findIndex((b) => b.dataset.settingValue === value);
      if (group.control && activeIdx >= 0) {
        group.control.dataset.activeIndex = String(activeIdx);
      }
      for (const b of group.btns) {
        const isActive = b.dataset.settingValue === value;
        b.classList.toggle('is-active', isActive);
        b.setAttribute('aria-pressed', String(isActive));
      }
    };

    let themeTransitionCounter = 0;
    const setThemeWithTransition = (newThemeMode, onApplied, animateTheme = false) => {
      const curResolved = resolveTheme(root.dataset.themeMode || 'auto');
      const targetResolved = resolveTheme(newThemeMode);
      const viewTransition = document.startViewTransition?.bind(document);

      const applyTheme = () => {
        if (newThemeMode === 'auto') {
          delete root.dataset.theme;
          removeStorage(`${STORAGE_PREFIX}-theme`);
        } else {
          root.dataset.theme = newThemeMode;
          writeStorage(`${STORAGE_PREFIX}-theme`, newThemeMode);
        }
        root.dataset.themeMode = newThemeMode;
        onApplied();
      };

      if (!(animateTheme && curResolved !== targetResolved && !isReducedMotion() && typeof viewTransition === 'function')) {
        applyTheme();
        return;
      }

      const transitionClass = targetResolved === 'dark' ? 'is-theme-transition-to-dark' : 'is-theme-transition-to-light';
      const curCount = ++themeTransitionCounter;
      root.classList.remove('is-theme-transition-to-dark', 'is-theme-transition-to-light');
      root.classList.add('is-theme-transitioning', transitionClass);
      root.offsetHeight; // ensure snapshot starts in transitioning state

      const cleanup = () => {
        if (themeTransitionCounter === curCount) {
          root.classList.remove('is-theme-transitioning', transitionClass);
        }
      };

      try {
        viewTransition(() => {
          applyTheme();
        }).finished.then(cleanup, cleanup);
      } catch {
        cleanup();
        applyTheme();
      }
    };

    const applySetting = (name, val, options = {}) => {
      if (name === 'theme') {
        setThemeWithTransition(val, () => updateSettingState(name, val), Boolean(options.animateTheme));
        return;
      }
      if (name === 'fontSize') {
        root.dataset.fontSize = val;
        writeStorage(`${STORAGE_PREFIX}-font-size`, val);
      } else if (name === 'contentWidth') {
        root.dataset.contentWidth = val;
        writeStorage(`${STORAGE_PREFIX}-content-width`, val);
      }
      updateSettingState(name, val);
    };

    function syncAllSettings() {
      const currentTheme = root.dataset.themeMode || readStorage(`${STORAGE_PREFIX}-theme`) || 'auto';
      const currentFontSize = root.dataset.fontSize || readStorage(`${STORAGE_PREFIX}-font-size`) || 'm';
      const currentWidth = root.dataset.contentWidth || readStorage(`${STORAGE_PREFIX}-content-width`) || 'm';

      updateSettingState('theme', currentTheme);
      updateSettingState('fontSize', currentFontSize);
      updateSettingState('contentWidth', currentWidth);
    }

    let closeTimer = 0;
    function finishClose() {
      clearTimeout(closeTimer);
      panel.hidden = true;
      panel.classList.remove('is-closing');
      toggleBtn.setAttribute('aria-expanded', 'false');
      toggleBtn.setAttribute('aria-label', '打开网站设置');
    }

    function closePanel() {
      if (panel.hidden || panel.classList.contains('is-closing')) return;
      toggleBtn.setAttribute('aria-expanded', 'false');
      toggleBtn.setAttribute('aria-label', '打开网站设置');
      if (isReducedMotion()) {
        finishClose();
        return;
      }
      panel.classList.add('is-closing');
      closeTimer = window.setTimeout(finishClose, 180);
    }

    function openPanel() {
      clearTimeout(closeTimer);
      syncAllSettings();
      panel.hidden = false;
      panel.classList.remove('is-closing');
      toggleBtn.setAttribute('aria-expanded', 'true');
      toggleBtn.setAttribute('aria-label', '关闭网站设置');
    }

    toggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (panel.hidden || panel.classList.contains('is-closing')) openPanel();
      else closePanel();
    });

    document.addEventListener('pointerdown', (e) => {
      if (panel.hidden) return;
      const target = e.target;
      if (target instanceof Node && !panel.contains(target) && !toggleBtn.contains(target)) {
        closePanel();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !panel.hidden) {
        closePanel();
        toggleBtn.focus({ preventScroll: true });
      }
    });

    panel.addEventListener('animationend', (e) => {
      if (e.target === panel && e.animationName === 'site-settings-panel-out' && panel.classList.contains('is-closing')) {
        finishClose();
      }
    });

    for (const btn of optionButtons) {
      btn.addEventListener('click', () => {
        const name = btn.getAttribute('data-setting-name');
        const val = btn.getAttribute('data-setting-value');
        if (!name || !val) return;
        applySetting(name, val, { animateTheme: name === 'theme' });
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSettingsPanel, { once: true });
  } else {
    initSettingsPanel();
  }
})();

// src/scripts/code-copy.js
// 代码块语言徽章容器与一键复制按钮（仅在包含代码的文章页按需加载）

(() => {
  const COPY_SVG =
    '<svg class="code-copy-button__copy-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
    '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"></rect>' +
    '<path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"></path>' +
    '</svg>' +
    '<svg class="code-copy-button__success-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
    '<polyline points="20 6 9 17 4 12"></polyline>' +
    '</svg>';

  async function copyText(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {}
    }
    // Non-HTTPS or restricted Clipboard API fallback
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.cssText = 'position:fixed;top:-9999px;left:-9999px;opacity:0;pointer-events:none;';
    document.body.appendChild(textarea);
    let copied = false;
    try {
      textarea.focus({ preventScroll: true });
      textarea.select();
      copied = document.execCommand('copy');
    } catch {
      copied = false;
    } finally {
      textarea.remove();
    }
    return copied;
  }

  function initCodeBlocks() {
    document.querySelectorAll('.prose pre').forEach((pre, idx) => {
      if (pre.dataset.codeReady === 'true') return;
      pre.dataset.codeReady = 'true';

      const code = pre.querySelector('code');
      const rawText = code ? code.textContent || '' : pre.textContent || '';
      const lang = pre.getAttribute('data-language') || pre.className.match(/language-(\w+)/)?.[1] || '';

      const wrapper = document.createElement('div');
      wrapper.className = 'code-block';
      if (lang) wrapper.dataset.codeLanguage = lang;

      pre.parentNode?.insertBefore(wrapper, pre);
      wrapper.append(pre);

      const copyBtn = document.createElement('button');
      copyBtn.type = 'button';
      copyBtn.className = 'code-copy-button';
      copyBtn.setAttribute('aria-label', `复制代码块 ${idx + 1}`);
      copyBtn.title = '复制代码';
      copyBtn.innerHTML = COPY_SVG;

      let resetTimer = 0;
      copyBtn.addEventListener('click', async (e) => {
        e.stopPropagation();
        clearTimeout(resetTimer);
        const ok = await copyText(rawText);
        if (ok) {
          copyBtn.dataset.state = 'copied';
          copyBtn.setAttribute('aria-label', '已复制');
        } else {
          copyBtn.dataset.state = 'error';
          copyBtn.setAttribute('aria-label', '复制失败');
        }
        resetTimer = window.setTimeout(() => {
          delete copyBtn.dataset.state;
          copyBtn.setAttribute('aria-label', `复制代码块 ${idx + 1}`);
        }, 1500);
      });

      pre.prepend(copyBtn);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCodeBlocks, { once: true });
  } else {
    initCodeBlocks();
  }
})();

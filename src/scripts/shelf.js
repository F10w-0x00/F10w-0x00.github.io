// src/scripts/shelf.js
// O(1) Antifragile 120fps Continuous Spring-Physics 3D Shelf Engine:
// - Lazy-memoized O(cullRadius) window projection via shared pure module shelf-layout.mjs
// - Diff-guarded GPU transform writes, zero idle rAF leaks, zero startup forced reflows
// - Edge-only ARIA-safe infinite cloning (inert + tabindex="-1"), 0ms modal cover clone,
//   full error boundary fallback to horizontal scroll-snap gallery

import {
  SHELF_PERSP,
  buildSlotGeometry,
  computeDynamicCullRadius,
  computeHitBounds,
  computeViewportMetrics,
  computeWindowLayout,
  safeDecodeShelfHash,
} from '../utils/shelf-layout.mjs';

function enterFallbackMode(root) {
  if (!root) return;
  root.classList.remove('is-physics', 'is-animating');
  root.classList.add('is-fallback');
  root.querySelector('[data-shelf-stage]')?.classList.remove('has-custom-cursor', 'is-dragging');
  root.querySelector('[data-shelf-cursor]')?.classList.remove('is-visible', 'is-open', 'is-dragging');
}

function addMediaListener(mql, handler) {
  if (!mql) return;
  if (typeof mql.addEventListener === 'function') {
    mql.addEventListener('change', handler);
  } else if (typeof mql.addListener === 'function') {
    mql.addListener(handler);
  }
}

function activateCoverFallback(artEl) {
  if (!artEl || artEl.classList.contains('is-fallback-cover')) return;
  const isPaper = artEl.dataset.coverType === 'paper';
  artEl.classList.remove('is-photo', 'is-paper-page');
  artEl.classList.add('is-fallback-cover', isPaper ? 'is-editorial-paper' : 'is-editorial-book');
  const pic = artEl.querySelector('.shelf-cover-picture');
  if (pic instanceof HTMLElement) pic.hidden = true;
  const fb = artEl.querySelector('.shelf-cover-fallback');
  if (fb instanceof HTMLElement) fb.hidden = false;
}

function bindCoverFallback(artEl, imgEl) {
  if (!artEl || !(imgEl instanceof HTMLImageElement)) return;
  if (imgEl.complete && imgEl.naturalWidth === 0) {
    activateCoverFallback(artEl);
    return;
  }
  imgEl.addEventListener('error', () => activateCoverFallback(artEl), { once: true });
}

function initShelf() {
  const root = document.querySelector('[data-shelf-root]');
  if (!root || root.dataset.shelfReady === 'true') return;
  root.dataset.shelfReady = 'true';

  try {
    const stage = root.querySelector('[data-shelf-stage]');
    const track = root.querySelector('[data-shelf-track]');
    const tabsWrap = root.querySelector('[data-shelf-tabs]');
    const tabIndicator = root.querySelector('[data-shelf-tab-indicator]');
    const domainsWrap = root.querySelector('[data-shelf-domains]');
    const cursorEl = root.querySelector('[data-shelf-cursor]');
    const liveEl = root.querySelector('[data-shelf-live]');
    const modal = document.querySelector('[data-shelf-modal]');
    const dataScript = document.getElementById('shelf-items-data');
    const siteShell = document.querySelector('.site-shell');
    const settingsPanel = document.querySelector('[data-settings-panel]');

    if (!stage || !track || !dataScript) return;

    let items = [];
    try {
      const parsed = JSON.parse(dataScript.textContent || '[]');
      items = Array.isArray(parsed) ? parsed : [];
    } catch {
      enterFallbackMode(root);
      return;
    }

    const N = items.length;
    if (N === 0) return;

    const origSlots = Array.from(track.querySelectorAll('[data-shelf-slot]'));
    if (origSlots.length === 0) {
      enterFallbackMode(root);
      return;
    }

    const isInfinite = root.dataset.shelfInfinite === 'true' && N >= 7;
    const tabs = Array.from(root.querySelectorAll('[data-shelf-type]'));
    const domainLists = Array.from(root.querySelectorAll('[data-domain-section]'));
    const domainChips = Array.from(root.querySelectorAll('[data-shelf-domain]'));
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const finePointer = window.matchMedia('(pointer: fine) and (hover: hover)');

    const SPRING_K = 195;
    const SPRING_D = 26.5;

    const clamp = (v, min, max) => (v < min ? min : v > max ? max : v);
    const lerp = (a, b, t) => a + (b - a) * t;

    // Portal modal directly to document.body so setting siteShell.inert = true never blocks modal itself
    if (modal && modal.parentElement !== document.body) {
      document.body.appendChild(modal);
    }

    // Bind cover image error fallbacks on all canonical slots
    origSlots.forEach((slot) => {
      const artEl = slot.querySelector('.shelf-cover-art');
      const imgEl = slot.querySelector('img.shelf-cover-photo');
      bindCoverFallback(artEl, imgEl);
    });

    // Extract static per-item physical descriptors once (zero DOM reads during animation)
    const origMeta = origSlots.map((slot, i) => ({
      isPaper: slot.dataset.itemType === 'paper',
      spineWidth: parseFloat(slot.dataset.thickness || '60') || 60,
      heightScale: parseFloat(slot.dataset.heightScale || '1') || 1,
      coverRatio: parseFloat(slot.dataset.coverRatio || '0.74') || 0.74,
      logicalIndex: i,
    }));

    // ==========================================
    // 1. Viewport Metrics, Edge Clones & Lazy O(1) Layout Cache
    // ==========================================
    let cachedScale = 1;
    let cachedBaseBookH = 420;
    let cachedViewportHalfW = Math.max(360, window.innerWidth * 0.5);
    let cullRadius = computeDynamicCullRadius(N, cachedViewportHalfW);
    let edgeCount = 0;

    let slots = [];
    let slotNodes = [];
    const slotNodeMap = new WeakMap();
    let baseGeos = [];
    const layoutCache = new Map();
    let renderedSlots = new Set();
    const decodedImages = new WeakSet();
    const tabMetrics = new Map();
    let tabHydrated = false;
    let hasMounted = false;
    let stageBounds = null;

    const getLogicalIndex = (slotIdx) => (((slotIdx - edgeCount) % N) + N) % N;

    function prepareClone(origSlot) {
      const clone = origSlot.cloneNode(true);
      clone.classList.remove('is-active', 'is-left', 'is-right', 'is-hovered');
      clone.classList.add('is-far');
      clone.style.removeProperty('z-index');
      clone.setAttribute('data-shelf-clone', 'true');
      clone.setAttribute('aria-hidden', 'true');
      clone.setAttribute('inert', '');
      if ('inert' in clone) {
        clone.inert = true;
      }
      clone.querySelectorAll('a, button, [tabindex]').forEach((el) => {
        el.setAttribute('tabindex', '-1');
        el.setAttribute('aria-hidden', 'true');
      });
      clone.querySelectorAll('img').forEach((img) => {
        img.loading = 'lazy';
        img.removeAttribute('fetchpriority');
      });
      const artEl = clone.querySelector('.shelf-cover-art');
      const imgEl = clone.querySelector('img.shelf-cover-photo');
      bindCoverFallback(artEl, imgEl);
      return clone;
    }

    function buildSlotNode(slot, idx) {
      const isPaper = slot.dataset.itemType === 'paper';
      const parsedLogical = Number.parseInt(slot.dataset.logicalIndex ?? '', 10);
      const logicalIndex =
        Number.isInteger(parsedLogical) && parsedLogical >= 0 && parsedLogical < N
          ? parsedLogical
          : getLogicalIndex(idx);
      const isClone = slot.dataset.shelfClone === 'true';
      const isFar = slot.classList.contains('is-far');

      const node = {
        idx,
        slot,
        isPaper,
        isClone,
        logicalIndex,
        bodyEl: slot.querySelector(isPaper ? '.paper-stack' : '.book-object'),
        sheet2: isPaper ? slot.querySelector('.paper-sheet-back.is-sheet-2') : null,
        sheet3: isPaper ? slot.querySelector('.paper-sheet-back.is-sheet-3') : null,
        hitBtn: slot.querySelector('.shelf-hit'),
        shadowEl: slot.querySelector('.shelf-contact-shadow'),
        coverImg: slot.querySelector('img.shelf-cover-photo'),
        hoverAmt: 0,
        isFar,
        lastSlotTransform: '',
        lastBodyTransform: '',
        lastSheet2Transform: '',
        lastSheet3Transform: '',
        lastShadowTransform: '',
        lastShadowOpacity: '',
        lastZIndex: slot.style.zIndex || '',
        lastHitW: '',
        lastHitLeft: '',
        lastHitZ: '',
        lastAriaLabel: '',
        lastMinX: 0,
        lastMaxX: 0,
      };
      slotNodeMap.set(slot, node);
      return node;
    }

    function syncEdgeClones() {
      const targetEdge = isInfinite ? Math.min(N, cullRadius + 2) : 0;
      if (slots.length > 0 && targetEdge === edgeCount) return;

      const prevEdge = edgeCount;
      const hadSlots = slots.length > 0;

      // Remove existing edge clones cleanly before re-building
      if (hadSlots) {
        track.querySelectorAll('[data-shelf-clone="true"]').forEach((el) => el.remove());
      }

      edgeCount = targetEdge;

      if (edgeCount > 0) {
        const leftFrag = document.createDocumentFragment();
        const rightFrag = document.createDocumentFragment();

        for (let i = 0; i < edgeCount; i++) {
          const leftOrigIdx = (N - edgeCount + i) % N;
          leftFrag.appendChild(prepareClone(origSlots[leftOrigIdx]));
          rightFrag.appendChild(prepareClone(origSlots[i % N]));
        }

        track.insertBefore(leftFrag, origSlots[0]);
        track.appendChild(rightFrag);
      }

      slots = Array.from(track.querySelectorAll('[data-shelf-slot]'));
      slotNodes = slots.map((slot, idx) => buildSlotNode(slot, idx));

      renderedSlots = new Set();
      for (let i = 0; i < slotNodes.length; i++) {
        if (!slotNodes[i].isFar) {
          renderedSlots.add(i);
        }
      }

      if (hadSlots) {
        const shift = edgeCount - prevEdge;
        currentPos += shift;
        targetPos += shift;
        if (isDragging) dragStartPos += shift;
        hoveredSlotIdx = -1;
        pointerOverNode = null;
        pointerOverActiveHit = false;
        lastSyncedCenterSlot = -1;
        lastSyncedHitSlot = -1;
      }
    }

    function updateViewportMetrics() {
      cachedViewportHalfW = Math.max(360, window.innerWidth * 0.5);
      const metrics = computeViewportMetrics(window.innerWidth, window.innerHeight);
      cachedBaseBookH = metrics.baseBookH;
      cachedScale = metrics.scale;
      cullRadius = computeDynamicCullRadius(N, cachedViewportHalfW);
      baseGeos = origMeta.map((meta) => buildSlotGeometry(meta, cachedBaseBookH, cachedScale));
      layoutCache.clear();
    }

    function getLayoutForLogical(logicalIdx) {
      let layout = layoutCache.get(logicalIdx);
      if (!layout) {
        layout = computeWindowLayout(baseGeos, logicalIdx, {
          isInfinite,
          cullRadius,
          viewportHalfW: cachedViewportHalfW,
          scale: cachedScale,
          persp: SHELF_PERSP,
        });
        layoutCache.set(logicalIdx, layout);
      }
      return layout;
    }

    function cacheTabMetrics() {
      tabMetrics.clear();
      tabs.forEach((btn) => {
        tabMetrics.set(btn, { left: btn.offsetLeft, width: btn.offsetWidth });
      });
    }

    function placeTabIndicator(activeBtn, animate) {
      if (!tabsWrap || !tabIndicator || !activeBtn) return;
      const metrics = tabMetrics.get(activeBtn) || {
        left: activeBtn.offsetLeft,
        width: activeBtn.offsetWidth,
      };
      if (animate && tabHydrated && !reducedMotion.matches) {
        tabsWrap.classList.add('is-animated');
      } else {
        tabsWrap.classList.remove('is-animated');
      }
      tabIndicator.style.transform = `translate3d(${metrics.left}px, 0, 0)`;
      tabIndicator.style.width = `${metrics.width}px`;
      if (!tabHydrated) {
        tabsWrap.classList.add('has-indicator');
        tabHydrated = true;
      }
    }

    function silentlyRepositionTabIndicator() {
      if (!tabsWrap || !tabIndicator || tabs.length === 0) return;
      cacheTabMetrics();
      const activeBtn = tabs.find((b) => b.classList.contains('is-active')) || tabs[0];
      placeTabIndicator(activeBtn, false);
    }

    function refreshStageBounds() {
      const rect = stage.getBoundingClientRect();
      stageBounds = {
        centerX: rect.left + rect.width * 0.5,
        top: rect.top,
        bottom: rect.bottom,
      };
    }

    // ==========================================
    // 2. Continuous Spring-Physics State & O(1) Render Kernel
    // ==========================================
    let currentPos = 0;
    let targetPos = 0;
    let velocity = 0;

    let hoveredSlotIdx = -1;
    let hoverSuppressed = false;
    let suppressMouseX = -999;
    let suppressMouseY = -999;
    let lastMouseX = -999;
    let lastMouseY = -999;
    let isDragging = false;
    let dragStartPos = 0;
    let wheelFree = false;
    let lastSyncedCenterSlot = -1;
    let lastSyncedHitSlot = -1;
    let lastAnnouncedLogical = -1;
    let rafId = 0;
    let lastFrameTime = 0;
    let pointerOverNode = null;
    let pointerOverActiveHit = false;

    function isShelfSettled() {
      return (
        !isDragging &&
        !wheelFree &&
        Math.abs(targetPos - currentPos) < 0.03 &&
        Math.abs(velocity) < 0.25
      );
    }

    function syncCursorOpenState() {
      if (!cursorEl) return;
      const isOverActive =
        pointerOverActiveHit ||
        Boolean(pointerOverNode && Math.abs(pointerOverNode.idx - currentPos) < 0.28);
      const shouldOpen = isOverActive && !hoverSuppressed && isShelfSettled() && !isDragging;
      cursorEl.classList.toggle('is-open', shouldOpen);
    }

    function suppressHoverUntilPointerMoves() {
      hoveredSlotIdx = -1;
      hoverSuppressed = true;
      suppressMouseX = lastMouseX;
      suppressMouseY = lastMouseY;
      cursorEl?.classList.remove('is-open');
    }

    function syncTabs(activeType, activeDomain, animate = true) {
      if (tabsWrap && tabIndicator && tabs.length > 0) {
        let activeBtn = tabs.find((b) => b.dataset.shelfType === activeType);
        if (!activeBtn) activeBtn = tabs[0];

        tabs.forEach((btn) => {
          const isAct = btn === activeBtn;
          btn.classList.toggle('is-active', isAct);
          btn.setAttribute('aria-selected', String(isAct));
        });

        if (activeBtn) {
          placeTabIndicator(activeBtn, animate);
        }
      }

      if (domainLists.length > 0) {
        let activeSectionHasDomains = false;
        domainLists.forEach((list) => {
          const isCurrentSection = list.dataset.domainSection === activeType;
          const chips = list.querySelectorAll('[data-shelf-domain]');
          const hasChips = chips.length > 0;
          list.hidden = !isCurrentSection || !hasChips;
          if (isCurrentSection && hasChips) {
            activeSectionHasDomains = true;
            chips.forEach((chip) => {
              const isAct = Boolean(activeDomain && chip.dataset.shelfDomain === activeDomain);
              chip.classList.toggle('is-active', isAct);
              chip.setAttribute('aria-pressed', String(isAct));
            });
          }
        });
        if (domainsWrap) {
          domainsWrap.hidden = !activeSectionHasDomains;
        }
      } else if (domainsWrap) {
        domainsWrap.hidden = true;
      }
    }

    function decodeNearbyCovers(centerSlot) {
      const from = Math.max(0, centerSlot - 2);
      const to = Math.min(slotNodes.length - 1, centerSlot + 2);
      for (let s = from; s <= to; s++) {
        const img = slotNodes[s]?.coverImg;
        if (!img || decodedImages.has(img)) continue;
        decodedImages.add(img);
        if (img.loading === 'lazy') {
          img.loading = 'eager';
        }
        if (typeof img.decode === 'function') {
          img.decode().catch(() => {});
        }
      }
    }

    function updateSlotSemantic(node, centerSlot) {
      if (!node) return;
      const dist = node.idx - centerSlot;
      const isAct = dist === 0;
      node.slot.classList.toggle('is-active', isAct);
      node.slot.classList.toggle('is-left', dist < 0);
      node.slot.classList.toggle('is-right', dist > 0);

      if (node.hitBtn && !node.isClone) {
        const logicalItem = items[node.logicalIndex];
        if (logicalItem) {
          const nextLabel = isAct
            ? `打开预览：${logicalItem.postTitle}`
            : `切换到 ${logicalItem.typeLabel} ${logicalItem.numberLabel}：${logicalItem.postTitle}`;
          if (nextLabel !== node.lastAriaLabel) {
            node.lastAriaLabel = nextLabel;
            node.hitBtn.setAttribute('aria-label', nextLabel);
          }
        }
      }
    }

    // O(cullRadius) semantic sync (never iterates full N slots)
    function syncActiveSemantics(centerSlot, force = false) {
      if (!force && centerSlot === lastSyncedCenterSlot) return;
      const prevCenter = lastSyncedCenterSlot;
      lastSyncedCenterSlot = centerSlot;

      if (prevCenter >= 0 && prevCenter < slotNodes.length && prevCenter !== centerSlot) {
        updateSlotSemantic(slotNodes[prevCenter], centerSlot);
      }

      const winStart = Math.max(0, centerSlot - cullRadius - 1);
      const winEnd = Math.min(slotNodes.length - 1, centerSlot + cullRadius + 1);
      for (let s = winStart; s <= winEnd; s++) {
        updateSlotSemantic(slotNodes[s], centerSlot);
      }

      const logicalCenter = getLogicalIndex(centerSlot);
      const activeItem = items[logicalCenter];
      if (activeItem) {
        syncTabs(activeItem.type, activeItem.domain, hasMounted);
        if (liveEl && hasMounted && logicalCenter !== lastAnnouncedLogical) {
          lastAnnouncedLogical = logicalCenter;
          liveEl.textContent = `${activeItem.typeLabel} ${activeItem.numberLabel} / ${N}：${activeItem.postTitle}`;
        }
      }

      decodeNearbyCovers(centerSlot);
    }

    // O(cullRadius) diff-guarded hit bounds update (zero layout reflow during fast glide)
    function syncHitBounds(centerSlot, force = false) {
      if (!force && centerSlot === lastSyncedHitSlot) return;
      lastSyncedHitSlot = centerSlot;

      const logicalCenter = getLogicalIndex(centerSlot);
      const poses = getLayoutForLogical(logicalCenter);
      const winStart = Math.max(0, centerSlot - cullRadius);
      const winEnd = Math.min(slotNodes.length - 1, centerSlot + cullRadius);

      for (let s = winStart; s <= winEnd; s++) {
        const node = slotNodes[s];
        if (!node || !node.hitBtn || node.isClone) continue;

        const dist = s - centerSlot;
        const pose = poses.get(logicalCenter + dist);
        if (!pose) continue;

        const isAct = dist === 0;
        const geo = baseGeos[node.logicalIndex];
        if (!geo) continue;

        const hit = computeHitBounds(pose, geo, isAct, SHELF_PERSP);
        const wStr = `${hit.width}px`;
        const lStr = `${hit.left}px`;
        const zStr = `translateZ(${hit.tz.toFixed(1)}px)`;

        if (wStr !== node.lastHitW) {
          node.lastHitW = wStr;
          node.hitBtn.style.width = wStr;
        }
        if (lStr !== node.lastHitLeft) {
          node.lastHitLeft = lStr;
          node.hitBtn.style.left = lStr;
        }
        if (zStr !== node.lastHitZ) {
          node.lastHitZ = zStr;
          node.hitBtn.style.transform = zStr;
        }
      }
    }

    function wrapInfinitePos() {
      if (!isInfinite) return;
      while (currentPos < edgeCount) {
        currentPos += N;
        targetPos += N;
        if (isDragging) dragStartPos += N;
        if (hoveredSlotIdx >= 0) {
          hoveredSlotIdx += N;
          if (hoveredSlotIdx >= slotNodes.length) hoveredSlotIdx = -1;
        }
      }
      while (currentPos >= edgeCount + N) {
        currentPos -= N;
        targetPos -= N;
        if (isDragging) dragStartPos -= N;
        if (hoveredSlotIdx >= 0) {
          hoveredSlotIdx -= N;
          if (hoveredSlotIdx < 0) hoveredSlotIdx = -1;
        }
      }
    }

    function renderShelfFrame(dt) {
      wrapInfinitePos();

      let overscrollX = 0;
      let clampedPos = currentPos;
      if (!isInfinite) {
        if (currentPos < 0) {
          clampedPos = 0;
          overscrollX = -currentPos * 145;
        } else if (currentPos > N - 1) {
          clampedPos = N - 1;
          overscrollX = -(currentPos - (N - 1)) * 145;
        }
      }

      const i0 = Math.floor(clampedPos);
      const i1 = isInfinite ? i0 + 1 : Math.min(N - 1, i0 + 1);
      const frac = clampedPos - i0;

      const log0 = getLogicalIndex(i0);
      const log1 = getLogicalIndex(i1);
      const layoutA = getLayoutForLogical(log0);
      const layoutB = frac > 0.0001 && i1 !== i0 ? getLayoutForLogical(log1) : layoutA;

      const nearestCenter = isInfinite
        ? clamp(Math.round(currentPos), 0, slotNodes.length - 1)
        : clamp(Math.round(clampedPos), 0, N - 1);

      syncActiveSemantics(nearestCenter, false);
      if (!isDragging && Math.abs(velocity) < 2.2) {
        syncHitBounds(nearestCenter, false);
      }

      const settled = isShelfSettled();
      const allowHover = !hoverSuppressed && settled;
      const hoverLerp = reducedMotion.matches || dt <= 0 ? 1 : 1 - Math.exp(-22 * dt);
      let hoverMoving = false;
      const cullEdge = cachedViewportHalfW + 420;

      const winStart = Math.max(0, i0 - cullRadius);
      const winEnd = Math.min(slotNodes.length - 1, i1 + cullRadius);
      const nextRendered = new Set();

      for (let s = winStart; s <= winEnd; s++) {
        const node = slotNodes[s];
        const dist = s - clampedPos;
        const absDist = Math.abs(dist);
        if (absDist > cullRadius + 0.001) continue;

        const pA = layoutA.get(log0 + (s - i0));
        const pB = layoutB === layoutA ? pA : layoutB.get(log1 + (s - i1));
        if (!pA || !pB) continue;

        const x = lerp(pA.x, pB.x, frac) + overscrollX;
        const minScreen = lerp(pA.minX, pB.minX, frac) + overscrollX;
        const maxScreen = lerp(pA.maxX, pB.maxX, frac) + overscrollX;

        if (maxScreen < -cullEdge || minScreen > cullEdge) continue;

        nextRendered.add(s);
        node.lastMinX = minScreen;
        node.lastMaxX = maxScreen;

        if (node.isFar) {
          node.isFar = false;
          node.slot.classList.remove('is-far');
        }

        const focus = clamp(1 - absDist, 0, 1);

        const wantHover = allowHover && s === hoveredSlotIdx && focus < 0.72 ? 1 : 0;
        const hDiff = wantHover - node.hoverAmt;
        if (Math.abs(hDiff) > 0.002) {
          node.hoverAmt += hDiff * hoverLerp;
          if (Math.abs(wantHover - node.hoverAmt) > 0.002) {
            hoverMoving = true;
          } else {
            node.hoverAmt = wantHover;
          }
        } else {
          node.hoverAmt = wantHover;
        }
        const h = node.hoverAmt;

        const z = lerp(pA.z, pB.z, frac);
        const ty = lerp(pA.ty, pB.ty, frac);
        const rz = lerp(pA.rz, pB.rz, frac);
        let ry = lerp(pA.ry, pB.ry, frac);
        const rx = lerp(pA.rx, pB.rx, frac);

        if (h > 0.001 && node.isPaper) {
          ry += (dist < 0 ? -14 : 14) * h;
        }

        const slotTransform = `translate3d(${x.toFixed(2)}px, ${ty.toFixed(2)}px, ${z.toFixed(2)}px) rotateZ(${rz.toFixed(2)}deg)`;
        if (slotTransform !== node.lastSlotTransform) {
          node.lastSlotTransform = slotTransform;
          node.slot.style.transform = slotTransform;
        }

        if (node.bodyEl) {
          const liftTy = -14 * h;
          const liftTz = h * (node.isPaper ? 30 : 26);
          const bodyTransform =
            h > 0.001
              ? `translate3d(0px, ${liftTy.toFixed(2)}px, ${liftTz.toFixed(2)}px) rotateY(${ry.toFixed(2)}deg) rotateX(${rx.toFixed(2)}deg)`
              : `rotateY(${ry.toFixed(2)}deg) rotateX(${rx.toFixed(2)}deg)`;
          if (bodyTransform !== node.lastBodyTransform) {
            node.lastBodyTransform = bodyTransform;
            node.bodyEl.style.transform = bodyTransform;
          }
        }

        if (node.isPaper && node.sheet2 && node.sheet3) {
          const fan = Math.max(focus, h * 0.78);
          const s2x = 2 + 3 * fan;
          const s2y = 1 + 2 * fan;
          const s2z = -4 - 1 * fan;
          const s2r = 0.5 + 0.8 * fan;
          const s3x = 4 + 6 * fan;
          const s3y = 2 + 4 * fan;
          const s3z = -8 - 2 * fan;
          const s3r = 1.0 + 1.6 * fan;
          const s2Transform = `translate3d(${s2x.toFixed(2)}px, ${s2y.toFixed(2)}px, ${s2z.toFixed(2)}px) rotateZ(${s2r.toFixed(2)}deg)`;
          const s3Transform = `translate3d(${s3x.toFixed(2)}px, ${s3y.toFixed(2)}px, ${s3z.toFixed(2)}px) rotateZ(${s3r.toFixed(2)}deg)`;
          if (s2Transform !== node.lastSheet2Transform) {
            node.lastSheet2Transform = s2Transform;
            node.sheet2.style.transform = s2Transform;
          }
          if (s3Transform !== node.lastSheet3Transform) {
            node.lastSheet3Transform = s3Transform;
            node.sheet3.style.transform = s3Transform;
          }
        }

        if (node.shadowEl) {
          const screenW = Math.max(40, maxScreen - minScreen);
          const sx = (screenW * (0.86 + 0.06 * focus)) / 140;
          const sy = 0.85 + 0.3 * focus + 0.12 * h;
          const liftY = focus * 14 + h * 14;
          const op = clamp(1 - focus * 0.28 - h * 0.42, 0.38, 1);
          const shadowTransform = `translate3d(-50%, ${liftY.toFixed(1)}px, -28px) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`;
          const shadowOp = op.toFixed(2);
          if (shadowTransform !== node.lastShadowTransform) {
            node.lastShadowTransform = shadowTransform;
            node.shadowEl.style.transform = shadowTransform;
          }
          if (shadowOp !== node.lastShadowOpacity) {
            node.lastShadowOpacity = shadowOp;
            node.shadowEl.style.opacity = shadowOp;
          }
        }

        const zIdx = String(Math.round(10 + focus * 90 - Math.min(9, absDist)));
        if (zIdx !== node.lastZIndex) {
          node.lastZIndex = zIdx;
          node.slot.style.zIndex = zIdx;
        }
      }

      // Cull only previously rendered slots that exited the active window (O(cullRadius))
      for (const oldIdx of renderedSlots) {
        if (!nextRendered.has(oldIdx)) {
          const node = slotNodes[oldIdx];
          if (node && !node.isFar) {
            node.isFar = true;
            node.hoverAmt = 0;
            node.slot.classList.add('is-far');
          }
        }
      }
      renderedSlots = nextRendered;

      if (settled) {
        syncCursorOpenState();
      }

      return hoverMoving;
    }

    function wakeEngine() {
      root.classList.add('is-animating');
      if (rafId) return;
      lastFrameTime = performance.now();
      rafId = window.requestAnimationFrame(tickEngine);
    }

    function tickEngine(now) {
      rafId = 0;
      const dt = clamp((now - lastFrameTime) / 1000, 0.001, 0.032);
      lastFrameTime = now;

      let moving = false;

      if (isDragging) {
        moving = true;
      } else if (reducedMotion.matches) {
        currentPos = targetPos;
        velocity = 0;
      } else {
        const subDt = dt * 0.5;
        for (let step = 0; step < 2; step++) {
          const force = (targetPos - currentPos) * SPRING_K - velocity * SPRING_D;
          velocity += force * subDt;
          currentPos += velocity * subDt;
        }

        if (Math.abs(targetPos - currentPos) < 0.0006 && Math.abs(velocity) < 0.002) {
          currentPos = targetPos;
          velocity = 0;
        } else {
          moving = true;
        }
      }

      const hoverMoving = renderShelfFrame(dt);

      if (moving || hoverMoving || wheelFree) {
        rafId = window.requestAnimationFrame(tickEngine);
      } else {
        root.classList.remove('is-animating');
      }
    }

    function setTargetSlot(slotTarget) {
      wheelFree = false;
      clearTimeout(wheelSnapTimer);
      suppressHoverUntilPointerMoves();
      targetPos = isInfinite ? slotTarget : clamp(slotTarget, 0, N - 1);
      wakeEngine();
    }

    function goToLogicalIndex(logicalIdx) {
      const safeLogical = clamp(logicalIdx, 0, N - 1);
      if (!isInfinite) {
        setTargetSlot(safeLogical);
        return;
      }
      const base = Math.round(targetPos);
      const curLogical = getLogicalIndex(base);
      let diff = safeLogical - curLogical;
      if (diff > N / 2) diff -= N;
      if (diff < -N / 2) diff += N;
      setTargetSlot(base + diff);
    }

    function stepBy(delta) {
      if (N <= 1) return;
      wheelFree = false;
      clearTimeout(wheelSnapTimer);
      suppressHoverUntilPointerMoves();
      // Unified clamping in non-infinite mode across wheel, arrows, trackpad, and drag
      targetPos = isInfinite
        ? Math.round(targetPos) + delta
        : clamp(Math.round(targetPos) + delta, 0, N - 1);
      wakeEngine();
    }

    // Hit-test inert edge clones from pointer coordinates in O(cullRadius)
    function hitTestInertClone(clientX, clientY) {
      if (!isInfinite) return null;
      if (!stageBounds) refreshStageBounds();
      if (clientY < stageBounds.top || clientY > stageBounds.bottom) return null;
      const relX = clientX - stageBounds.centerX;
      for (const s of renderedSlots) {
        const node = slotNodes[s];
        if (!node || !node.isClone) continue;
        if (relX >= node.lastMinX - 4 && relX <= node.lastMaxX + 4) {
          return node;
        }
      }
      return null;
    }

    // ==========================================
    // 3. Delegated Hover & Click Interactions (O(1) listeners)
    // ==========================================
    let suppressClickUntil = 0;

    track.addEventListener('pointerover', (e) => {
      if (e.pointerType !== 'mouse') return;
      const hitEl = e.target instanceof Element ? e.target.closest('.shelf-hit') : null;
      if (!hitEl) return;
      const slotEl = hitEl.closest('[data-shelf-slot]');
      const node = slotEl ? slotNodeMap.get(slotEl) : null;
      if (!node) return;

      pointerOverNode = node;
      const isAct = Math.abs(node.idx - currentPos) < 0.28;
      pointerOverActiveHit = isAct;
      syncCursorOpenState();

      if (isAct) {
        if (hoveredSlotIdx !== -1) {
          hoveredSlotIdx = -1;
          wakeEngine();
        }
        return;
      }

      if (hoverSuppressed || !isShelfSettled()) return;
      if (hoveredSlotIdx !== node.idx) {
        hoveredSlotIdx = node.idx;
        wakeEngine();
      }
    });

    track.addEventListener('pointerout', (e) => {
      const hitEl = e.target instanceof Element ? e.target.closest('.shelf-hit') : null;
      if (!hitEl) return;
      if (e.relatedTarget instanceof Element && hitEl.contains(e.relatedTarget)) return;

      const slotEl = hitEl.closest('[data-shelf-slot]');
      const node = slotEl ? slotNodeMap.get(slotEl) : null;
      if (!node) return;

      if (pointerOverNode === node) {
        pointerOverNode = null;
      }
      if (pointerOverActiveHit && Math.abs(node.idx - currentPos) < 0.28) {
        pointerOverActiveHit = false;
        syncCursorOpenState();
      }
      if (hoveredSlotIdx === node.idx) {
        hoveredSlotIdx = -1;
        wakeEngine();
      }
    });

    track.addEventListener('click', (e) => {
      const hitEl = e.target instanceof Element ? e.target.closest('.shelf-hit') : null;
      if (!hitEl) return;

      // Preserve native link navigation for Ctrl/Cmd/Shift/Alt-click and middle-click
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
        return;
      }

      e.preventDefault();
      if (performance.now() < suppressClickUntil) return;

      const slotEl = hitEl.closest('[data-shelf-slot]');
      const node = slotEl ? slotNodeMap.get(slotEl) : null;
      if (!node) return;

      suppressHoverUntilPointerMoves();
      const distFromCenter = Math.abs(node.idx - currentPos);
      if (distFromCenter < 0.28) {
        openModal(node.logicalIndex, hitEl);
      } else {
        setTargetSlot(node.idx);
      }
    });

    // Support clicking inert cloned edge slots on infinite shelves
    stage.addEventListener('click', (e) => {
      if (e.defaultPrevented || performance.now() < suppressClickUntil) return;
      if (e.target instanceof Element && e.target.closest('.shelf-hit')) return;
      const cloneNode = hitTestInertClone(e.clientX, e.clientY);
      if (cloneNode) {
        suppressHoverUntilPointerMoves();
        setTargetSlot(cloneNode.idx);
      }
    });

    // Prevent native link/image ghost dragging from hijacking 3D shelf drag
    stage.addEventListener('dragstart', (e) => {
      e.preventDefault();
    });

    // Restore hover only after real pointer motion > 4px once settled (zero per-pixel closest() calls)
    stage.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      lastMouseX = e.clientX;
      lastMouseY = e.clientY;

      if (hoverSuppressed) {
        if (!isShelfSettled()) return;
        if (Math.hypot(e.clientX - suppressMouseX, e.clientY - suppressMouseY) < 4) return;
        hoverSuppressed = false;
        if (pointerOverNode) {
          const isAct = Math.abs(pointerOverNode.idx - currentPos) < 0.28;
          pointerOverActiveHit = isAct;
          syncCursorOpenState();
          if (!isAct && hoveredSlotIdx !== pointerOverNode.idx) {
            hoveredSlotIdx = pointerOverNode.idx;
            wakeEngine();
          }
          return;
        }
      }

      if (!isShelfSettled() || pointerOverNode) return;

      // Pure numeric hit-test for inert cloned edge slots (zero DOM closest() calls)
      if (isInfinite) {
        const cloneNode = hitTestInertClone(e.clientX, e.clientY);
        const nextHover = cloneNode ? cloneNode.idx : -1;
        if (hoveredSlotIdx !== nextHover) {
          hoveredSlotIdx = nextHover;
          wakeEngine();
        }
      }
    });

    stage.addEventListener('pointerleave', () => {
      hoverSuppressed = false;
      pointerOverNode = null;
      pointerOverActiveHit = false;
      if (hoveredSlotIdx !== -1) {
        hoveredSlotIdx = -1;
        wakeEngine();
      }
    });

    // ==========================================
    // 4. Two-Tier Section & Domain Switching
    // ==========================================
    tabs.forEach((btn) => {
      btn.addEventListener('click', () => {
        const firstIdx = Number(btn.dataset.firstIndex);
        if (Number.isFinite(firstIdx)) {
          goToLogicalIndex(firstIdx);
        }
      });
    });

    domainChips.forEach((chip) => {
      chip.addEventListener('click', () => {
        const firstIdx = Number(chip.dataset.firstIndex);
        if (Number.isFinite(firstIdx)) {
          goToLogicalIndex(firstIdx);
        }
      });
    });

    // ==========================================
    // 5. Direct Pointer Drag & Inertial Fling
    // ==========================================
    let pointerIdDown = null;
    let downX = 0;
    let downY = 0;
    let lastDragX = 0;
    let lastDragTime = 0;
    let dragVelocity = 0;

    const isModalOpen = () => Boolean(modal && !modal.hidden && modal.classList.contains('is-open'));
    const isOverlayOpen = () => Boolean(settingsPanel && !settingsPanel.hidden) || isModalOpen();

    stage.addEventListener('pointerdown', (e) => {
      if (N <= 1 || isOverlayOpen()) return;
      if (e.pointerType === 'mouse' && e.button !== 0) return;

      pointerIdDown = e.pointerId;
      downX = lastDragX = e.clientX;
      downY = e.clientY;
      lastDragTime = performance.now();
      dragStartPos = currentPos;
      dragVelocity = 0;
      isDragging = false;
    });

    window.addEventListener('pointermove', (e) => {
      if (pointerIdDown === null || e.pointerId !== pointerIdDown) return;

      const totalDx = e.clientX - downX;
      const totalDy = e.clientY - downY;

      if (!isDragging) {
        const threshold = e.pointerType === 'touch' ? 10 : 6;
        if (Math.abs(totalDx) < threshold) return;
        if (e.pointerType === 'touch' && Math.abs(totalDy) > Math.abs(totalDx) * 1.1) {
          pointerIdDown = null;
          return;
        }
        isDragging = true;
        wheelFree = false;
        clearTimeout(wheelSnapTimer);
        suppressHoverUntilPointerMoves();
        stage.classList.add('is-dragging');
        cursorEl?.classList.add('is-dragging');
        cursorEl?.classList.remove('is-open');
        try {
          stage.setPointerCapture(e.pointerId);
        } catch {}
      }

      const pxPerItem = clamp(cachedBaseBookH * 0.54, 150, 260);
      let nextPos = dragStartPos - totalDx / pxPerItem;

      if (!isInfinite) {
        if (nextPos < 0) nextPos *= 0.32;
        else if (nextPos > N - 1) nextPos = N - 1 + (nextPos - (N - 1)) * 0.32;
      }

      const now = performance.now();
      const stepDt = Math.max(0.004, (now - lastDragTime) / 1000);
      const stepDx = e.clientX - lastDragX;
      const instVel = -stepDx / pxPerItem / stepDt;
      dragVelocity = lerp(dragVelocity, clamp(instVel, -18, 18), 0.38);

      lastDragX = e.clientX;
      lastDragTime = now;
      currentPos = nextPos;
      targetPos = nextPos;
      velocity = 0;
      wakeEngine();
    });

    function finishDrag(e, cancelled = false) {
      if (pointerIdDown === null || (e && e.pointerId !== pointerIdDown)) return;
      const wasDragging = isDragging;
      const pid = pointerIdDown;
      pointerIdDown = null;
      isDragging = false;

      if (!wasDragging) return;

      stage.classList.remove('is-dragging');
      cursorEl?.classList.remove('is-dragging');
      try {
        stage.releasePointerCapture(pid);
      } catch {}

      suppressClickUntil = performance.now() + 90;

      if (cancelled) {
        velocity = 0;
        let snapTarget = Math.round(currentPos);
        if (!isInfinite) snapTarget = clamp(snapTarget, 0, N - 1);
        targetPos = snapTarget;
        wakeEngine();
        return;
      }

      const idleSinceMove = performance.now() - lastDragTime;
      const throwVel = idleSinceMove > 80 ? 0 : dragVelocity;
      velocity = clamp(throwVel, -14, 14);

      let snapTarget = Math.round(currentPos + clamp(throwVel * 0.16, -2.5, 2.5));
      if (!isInfinite) {
        snapTarget = clamp(snapTarget, 0, N - 1);
      }
      targetPos = snapTarget;
      wakeEngine();
    }

    window.addEventListener('pointerup', (e) => finishDrag(e, false));
    window.addEventListener('pointercancel', (e) => finishDrag(e, true));

    // ==========================================
    // 6. Wheel & Trackpad Continuous Scrolling (Pinch-Zoom & Scrollable Strip Safe)
    // ==========================================
    let wheelNotchUntil = 0;
    let wheelSnapTimer = 0;
    let wheelMode = 'none';
    let lastWheelTime = 0;

    window.addEventListener(
      'wheel',
      (e) => {
        if (N <= 1 || isOverlayOpen()) return;
        // Never hijack browser trackpad pinch-zoom or Ctrl/Cmd+wheel zoom
        if (e.ctrlKey || e.metaKey) return;
        if (window.innerWidth < 720 || window.innerHeight < 620) return;

        // Allow horizontal scrolling over overflowing domain chips or tab bar
        if (e.target instanceof Element && Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
          const scrollStrip = e.target.closest('.shelf-domain-list, .shelf-tabs');
          if (scrollStrip && scrollStrip.scrollWidth > scrollStrip.clientWidth + 1) {
            return;
          }
        }

        const rawDelta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
        if (Math.abs(rawDelta) < 1) return;
        e.preventDefault();

        suppressHoverUntilPointerMoves();

        const now = performance.now();
        const pixelDelta =
          e.deltaMode === 1 ? rawDelta * 36 : e.deltaMode === 2 ? rawDelta * 320 : rawDelta;
        const absRaw = Math.abs(rawDelta);

        if (now - lastWheelTime > 220) {
          const looksNotched =
            e.deltaMode !== 0 ||
            (e.deltaX === 0 &&
              (absRaw === 100 ||
                absRaw === 120 ||
                absRaw === 150 ||
                absRaw === 200 ||
                absRaw === 240));
          wheelMode = looksNotched ? 'notched' : 'continuous';
        } else if (wheelMode === 'notched' && (e.deltaX !== 0 || (e.deltaMode === 0 && absRaw < 90))) {
          wheelMode = 'continuous';
        }
        lastWheelTime = now;

        if (wheelMode === 'notched') {
          if (now < wheelNotchUntil) return;
          wheelNotchUntil = now + 55;
          stepBy(pixelDelta > 0 ? 1 : -1);
        } else {
          wheelFree = true;
          const step = clamp(pixelDelta / 245, -0.75, 0.75);
          let nextTarget = targetPos + step;
          if (!isInfinite) {
            nextTarget = clamp(nextTarget, -0.25, N - 0.75);
          }
          targetPos = nextTarget;
          wakeEngine();

          clearTimeout(wheelSnapTimer);
          wheelSnapTimer = window.setTimeout(() => {
            wheelFree = false;
            wheelMode = 'none';
            let snap = Math.round(targetPos + clamp(velocity * 0.1, -0.45, 0.45));
            if (!isInfinite) snap = clamp(snap, 0, N - 1);
            targetPos = snap;
            wakeEngine();
          }, 130);
        }
      },
      { passive: false }
    );

    // ==========================================
    // 7. Keyboard Navigation (ArrowLeft / ArrowRight / Home / End + Modal Trap)
    // ==========================================
    document.addEventListener('keydown', (e) => {
      if (isModalOpen()) {
        if (e.key === 'Escape') {
          e.preventDefault();
          closeModal();
        } else if (e.key === 'Tab') {
          trapModalFocus(e);
        }
        return;
      }

      if (isOverlayOpen()) return;
      if (e.target instanceof HTMLElement && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) {
        return;
      }

      const blurTabControl = () => {
        if (
          document.activeElement instanceof HTMLElement &&
          (document.activeElement.classList.contains('shelf-tab') ||
            document.activeElement.classList.contains('shelf-domain-chip'))
        ) {
          document.activeElement.blur();
        }
      };

      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        blurTabControl();
        stepBy(-1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        blurTabControl();
        stepBy(1);
      } else if (e.key === 'Home') {
        e.preventDefault();
        blurTabControl();
        goToLogicalIndex(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        blurTabControl();
        goToLogicalIndex(N - 1);
      }
    });

    // ==========================================
    // 8. Zero-Idle-CPU Custom Cursor (Dynamic finePointer & reducedMotion Aware)
    // ==========================================
    let targetX = -100;
    let targetY = -100;
    let curX = -100;
    let curY = -100;
    let cursorVisible = false;
    let cursorRaf = 0;
    let lastCursorTime = 0;

    const isCustomCursorEnabled = () =>
      Boolean(cursorEl) && finePointer.matches && !reducedMotion.matches && !isOverlayOpen();

    function hideCustomCursor() {
      cursorVisible = false;
      if (cursorRaf) {
        window.cancelAnimationFrame(cursorRaf);
        cursorRaf = 0;
      }
      stage.classList.remove('has-custom-cursor');
      cursorEl?.classList.remove('is-visible', 'is-open', 'is-dragging');
    }

    const tickCursor = (now) => {
      cursorRaf = 0;
      if (!cursorEl || !cursorVisible || !isCustomCursorEnabled()) return;

      const dt = clamp((now - lastCursorTime) / 1000, 0.001, 0.032);
      lastCursorTime = now;

      const alpha = 1 - Math.exp(-34 * dt);
      curX += (targetX - curX) * alpha;
      curY += (targetY - curY) * alpha;

      // Stop rAF immediately when settled (0 fps idle CPU/GPU)
      if (Math.abs(targetX - curX) <= 0.15 && Math.abs(targetY - curY) <= 0.15) {
        curX = targetX;
        curY = targetY;
        cursorEl.style.transform = `translate3d(${curX.toFixed(1)}px, ${curY.toFixed(1)}px, 0) translate(-50%, -50%)`;
        return;
      }

      cursorEl.style.transform = `translate3d(${curX.toFixed(1)}px, ${curY.toFixed(1)}px, 0) translate(-50%, -50%)`;
      cursorRaf = window.requestAnimationFrame(tickCursor);
    };

    const startCursorLoop = () => {
      if (!cursorEl || !cursorVisible || !isCustomCursorEnabled()) return;
      if (Math.abs(targetX - curX) <= 0.15 && Math.abs(targetY - curY) <= 0.15) {
        curX = targetX;
        curY = targetY;
        cursorEl.style.transform = `translate3d(${curX.toFixed(1)}px, ${curY.toFixed(1)}px, 0) translate(-50%, -50%)`;
        return;
      }
      if (!cursorRaf) {
        lastCursorTime = performance.now();
        cursorRaf = window.requestAnimationFrame(tickCursor);
      }
    };

    if (cursorEl) {
      stage.addEventListener('pointerenter', (e) => {
        if (e.pointerType !== 'mouse' || !isCustomCursorEnabled()) return;
        refreshStageBounds();
        stage.classList.add('has-custom-cursor');
        targetX = curX = e.clientX;
        targetY = curY = e.clientY;
        cursorVisible = true;
        cursorEl.style.transform = `translate3d(${curX.toFixed(1)}px, ${curY.toFixed(1)}px, 0) translate(-50%, -50%)`;
        cursorEl.classList.add('is-visible');
        syncCursorOpenState();
      });

      stage.addEventListener('pointermove', (e) => {
        if (e.pointerType !== 'mouse') return;
        if (!isCustomCursorEnabled()) {
          if (cursorVisible) hideCustomCursor();
          return;
        }
        targetX = e.clientX;
        targetY = e.clientY;
        if (!cursorVisible) {
          stage.classList.add('has-custom-cursor');
          curX = targetX;
          curY = targetY;
          cursorVisible = true;
          cursorEl.classList.add('is-visible');
        }
        syncCursorOpenState();
        startCursorLoop();
      });

      stage.addEventListener('pointerleave', () => {
        hideCustomCursor();
      });
    }

    const handleMediaPreferenceChange = () => {
      if (!isCustomCursorEnabled()) {
        hideCustomCursor();
      }
      if (reducedMotion.matches) {
        currentPos = targetPos;
        velocity = 0;
        renderShelfFrame(0);
      }
    };

    addMediaListener(reducedMotion, handleMediaPreferenceChange);
    addMediaListener(finePointer, handleMediaPreferenceChange);

    // ==========================================
    // 9. Immersive Preview Modal (0ms Artwork Clone, inert Shell, Safe Focus Restore)
    // ==========================================
    let lastFocusedBeforeModal = null;
    let closeModalTimer = 0;
    let openFocusTimer = 0;

    const modalKicker = modal?.querySelector('[data-modal-kicker]');
    const modalTitle = modal?.querySelector('[data-modal-title]');
    const modalMeta = modal?.querySelector('[data-modal-meta]');
    const modalDesc = modal?.querySelector('[data-modal-desc]');
    const modalOutlineWrap = modal?.querySelector('[data-modal-outline-wrap]');
    const modalOutline = modal?.querySelector('[data-modal-outline]');
    const modalLink = modal?.querySelector('[data-modal-link]');
    const modalArtwork = modal?.querySelector('[data-modal-artwork]');
    const modalCloseBtn = modal?.querySelector('.shelf-modal-close');

    function setBackgroundInert(isInert) {
      if (!siteShell) return;
      if ('inert' in HTMLElement.prototype) {
        siteShell.inert = isInert;
      } else if (isInert) {
        siteShell.setAttribute('aria-hidden', 'true');
      } else {
        siteShell.removeAttribute('aria-hidden');
      }
    }

    function getModalFocusable() {
      if (!modal) return [];
      return Array.from(
        modal.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
      );
    }

    function trapModalFocus(e) {
      const focusables = getModalFocusable();
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }

    function openModal(logicalIdx, triggerEl = null) {
      if (!modal) return;
      const item = items[logicalIdx];
      if (!item) return;

      clearTimeout(closeModalTimer);
      closeModalTimer = 0;
      clearTimeout(openFocusTimer);
      openFocusTimer = 0;

      suppressHoverUntilPointerMoves();
      hideCustomCursor();
      lastFocusedBeforeModal = triggerEl || document.activeElement;

      if (modalKicker) {
        modalKicker.textContent = item.domain
          ? `${item.typeLabel} ${item.numberLabel} · ${item.domain}`
          : `${item.typeLabel} ${item.numberLabel}`;
      }
      if (modalTitle) {
        modalTitle.textContent = item.postTitle;
      }
      if (modalMeta) {
        const pagesPart = item.pages ? `${item.pages} 页` : '';
        const parts = [item.author, pagesPart, item.dateFormatted, item.words].filter(Boolean);
        modalMeta.textContent = parts.join('  /  ');
      }
      if (modalDesc) {
        modalDesc.textContent = item.description || '点击下方按钮阅读完整笔记。';
      }

      if (modalOutline && modalOutlineWrap) {
        modalOutline.textContent = '';
        if (Array.isArray(item.outline) && item.outline.length > 0) {
          modalOutlineWrap.hidden = false;
          item.outline.forEach((heading, i) => {
            const li = document.createElement('li');
            const num = document.createElement('span');
            num.className = 'shelf-modal-outline-num';
            num.textContent = String(i + 1).padStart(2, '0');
            const txt = document.createElement('span');
            txt.className = 'shelf-modal-outline-text';
            txt.textContent = heading;
            li.append(num, txt);
            modalOutline.append(li);
          });
        } else {
          modalOutlineWrap.hidden = true;
        }
      }

      if (modalLink) {
        modalLink.setAttribute('href', item.url);
      }

      // 0ms / 0KB artwork clone directly from canonical shelf slot (no duplicate <template> fetch)
      if (modalArtwork) {
        modalArtwork.textContent = '';
        modalArtwork.style.aspectRatio = String(item.coverRatio || 0.74);
        const sourceArt = origSlots[logicalIdx]?.querySelector('.shelf-cover-art');
        if (sourceArt) {
          const artClone = sourceArt.cloneNode(true);
          artClone.classList.add('is-modal-art');
          const clonedImg = artClone.querySelector('img.shelf-cover-photo');
          if (clonedImg instanceof HTMLImageElement) {
            clonedImg.loading = 'eager';
            bindCoverFallback(artClone, clonedImg);
          }
          modalArtwork.append(artClone);
        }
      }

      setBackgroundInert(true);
      modal.hidden = false;
      modal.offsetHeight;
      modal.classList.add('is-open');

      try {
        window.history.replaceState(null, '', `#shelf=${encodeURIComponent(item.slug)}`);
      } catch {}

      openFocusTimer = window.setTimeout(() => {
        openFocusTimer = 0;
        if (isModalOpen()) {
          modalCloseBtn?.focus({ preventScroll: true });
        }
      }, 30);
    }

    function restoreFocusAfterModal() {
      const target = lastFocusedBeforeModal;
      lastFocusedBeforeModal = null;
      if (
        target instanceof HTMLElement &&
        target.isConnected &&
        !target.closest('[inert], [hidden], [aria-hidden="true"]')
      ) {
        target.focus({ preventScroll: true });
        return;
      }
      const activeLogical = getLogicalIndex(Math.round(currentPos));
      const fallbackHit = origSlots[activeLogical]?.querySelector('.shelf-hit');
      if (fallbackHit instanceof HTMLElement && fallbackHit.isConnected) {
        fallbackHit.focus({ preventScroll: true });
      }
    }

    function closeModal({ immediate = false, updateHistory = true } = {}) {
      if (!modal || modal.hidden) return;
      clearTimeout(openFocusTimer);
      openFocusTimer = 0;
      clearTimeout(closeModalTimer);
      closeModalTimer = 0;

      modal.classList.remove('is-open');

      if (updateHistory) {
        try {
          if (window.location.hash.startsWith('#shelf=')) {
            window.history.replaceState(null, '', window.location.pathname + window.location.search);
          }
        } catch {}
      }

      const finish = () => {
        closeModalTimer = 0;
        modal.hidden = true;
        setBackgroundInert(false);
        restoreFocusAfterModal();
      };

      if (immediate || reducedMotion.matches) {
        finish();
      } else {
        closeModalTimer = window.setTimeout(finish, 230);
      }
    }

    modal?.querySelectorAll('[data-shelf-modal-close]').forEach((el) => {
      el.addEventListener('click', () => closeModal());
    });

    // ==========================================
    // 10. Lifecycle Hardening (blur / visibility / BFCache / hashchange / resize)
    // ==========================================
    function resetTransientInteractionState() {
      if (pointerIdDown !== null) {
        finishDrag(null, true);
      }
      if (wheelFree) {
        wheelFree = false;
        wheelMode = 'none';
        clearTimeout(wheelSnapTimer);
        let snap = Math.round(targetPos);
        if (!isInfinite) snap = clamp(snap, 0, N - 1);
        targetPos = snap;
        wakeEngine();
      }
      hoverSuppressed = false;
      pointerOverNode = null;
      pointerOverActiveHit = false;
      if (hoveredSlotIdx !== -1) {
        hoveredSlotIdx = -1;
        wakeEngine();
      }
      hideCustomCursor();
    }

    window.addEventListener('blur', resetTransientInteractionState);
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        resetTransientInteractionState();
      }
    });

    function applyHashRoute(hashStr) {
      const slug = safeDecodeShelfHash(hashStr);
      if (!slug) {
        if (isModalOpen()) {
          closeModal({ updateHistory: false });
        }
        return -1;
      }
      const foundIdx = items.findIndex((it) => it.slug === slug);
      if (foundIdx >= 0) {
        goToLogicalIndex(foundIdx);
        openModal(foundIdx);
      }
      return foundIdx;
    }

    window.addEventListener('hashchange', () => {
      applyHashRoute(window.location.hash);
    });

    window.addEventListener('pageshow', (e) => {
      if (!e.persisted) return;
      resetTransientInteractionState();
      const slug = safeDecodeShelfHash(window.location.hash);
      if (!slug && isModalOpen()) {
        closeModal({ immediate: true, updateHistory: false });
      }
      scheduleResizeRelayout();
    });

    let resizeRaf = 0;
    function scheduleResizeRelayout() {
      if (resizeRaf) return;
      resizeRaf = window.requestAnimationFrame(() => {
        resizeRaf = 0;
        updateViewportMetrics();
        syncEdgeClones();
        stageBounds = null;
        lastSyncedHitSlot = -1;
        silentlyRepositionTabIndicator();
        renderShelfFrame(0);
      });
    }

    window.addEventListener('resize', scheduleResizeRelayout);

    if (typeof ResizeObserver === 'function') {
      if (tabsWrap) {
        const tabResizeObserver = new ResizeObserver(() => {
          silentlyRepositionTabIndicator();
        });
        tabResizeObserver.observe(tabsWrap);
      }
      const stageResizeObserver = new ResizeObserver(() => {
        stageBounds = null;
      });
      stageResizeObserver.observe(stage);
    }

    document.fonts?.ready?.then(() => {
      silentlyRepositionTabIndicator();
    });

    // ==========================================
    // 11. Zero-Reflow Boot & Safe Initial Deep-Link Restore
    // ==========================================
    // Read phase FIRST (before mutating .is-physics or inline transforms)
    cacheTabMetrics();
    updateViewportMetrics();
    syncEdgeClones();

    const initialSlug = safeDecodeShelfHash(window.location.hash);
    const initialFoundIdx = initialSlug ? items.findIndex((it) => it.slug === initialSlug) : -1;
    const initialLogical = initialFoundIdx >= 0 ? initialFoundIdx : 0;

    currentPos = targetPos = isInfinite ? edgeCount + initialLogical : initialLogical;

    // Clear SSR slot-0 active semantics if deep-linking directly to another item
    if (initialLogical !== 0 && slotNodes[edgeCount]) {
      updateSlotSemantic(slotNodes[edgeCount], Math.round(currentPos));
    }

    // Write phase: activate physics engine & perform single initial render pass
    root.classList.add('is-physics');
    renderShelfFrame(0);
    hasMounted = true;

    if (initialFoundIdx >= 0) {
      openModal(initialFoundIdx);
    }
  } catch {
    enterFallbackMode(root);
  }
}

initShelf();

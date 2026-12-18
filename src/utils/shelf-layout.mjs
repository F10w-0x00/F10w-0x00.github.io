// src/utils/shelf-layout.mjs
// Pure Node/browser-isomorphic 3D shelf projection & window layout engine (zero DOM dependencies).

export const SHELF_PERSP = 2000;
export const SHELF_COVER_SIZES = '(max-width: 820px) 260px, 340px';
export const SHELF_COVER_QUALITY = 76;
export const SSR_BASE_BOOK_H = 420;
export const SSR_VIEWPORT_HALF_W = 720;

const clamp = (v, min, max) => (v < min ? min : v > max ? max : v);
const wrapIndex = (idx, n) => ((idx % n) + n) % n;

/**
 * Clamp target responsive cover widths strictly <= nativeWidth (prevents upscaling).
 * @param {number} nativeWidth
 * @param {number[]} [targets]
 * @returns {number[]}
 */
export function computeResponsiveCoverWidths(nativeWidth, targets = [360, 520, 680]) {
  const maxW = Number.isFinite(nativeWidth) && nativeWidth > 0 ? Math.floor(nativeWidth) : 680;
  const clamped = targets.map((w) => Math.min(Math.floor(w), maxW)).filter((w) => w > 0);
  const unique = Array.from(new Set(clamped)).sort((a, b) => a - b);
  return unique.length > 0 ? unique : [maxW];
}

/**
 * Mirror CSS media-query sizing for --base-book-h and --shelf-scale without triggering layout reflow.
 * @param {number} viewportW
 * @param {number} viewportH
 * @returns {{ baseBookH: number, scale: number }}
 */
export function computeViewportMetrics(viewportW, viewportH) {
  const w = Number.isFinite(viewportW) && viewportW > 0 ? viewportW : 1440;
  const h = Number.isFinite(viewportH) && viewportH > 0 ? viewportH : 900;

  if (h <= 620) {
    return {
      baseBookH: clamp(h * 0.54, 190, 276),
      scale: 0.72,
    };
  }
  if (w <= 820) {
    return {
      baseBookH: clamp(h * 0.44, 274, 344),
      scale: 0.82,
    };
  }
  return {
    baseBookH: clamp(h * 0.55, 336, 456),
    scale: 1,
  };
}

/**
 * Compute viewport-adaptive cull radius for O(1) window layout and rendering.
 * Returns 0 if itemCount <= 1, else Math.min(itemCount - 1, Math.max(6, Math.ceil((viewportHalfW + 300) / 72))).
 * @param {number} itemCount
 * @param {number} [viewportHalfW=720]
 * @returns {number}
 */
export function computeDynamicCullRadius(itemCount, viewportHalfW = SSR_VIEWPORT_HALF_W) {
  const n = Number.isFinite(itemCount) ? Math.floor(itemCount) : 0;
  if (n <= 1) return 0;
  const halfW = Number.isFinite(viewportHalfW) && viewportHalfW > 0 ? viewportHalfW : SSR_VIEWPORT_HALF_W;
  return Math.min(n - 1, Math.max(6, Math.ceil((halfW + 300) / 72)));
}

/**
 * Build a pure 3D geometry descriptor for a single book or paper shelf item.
 * @param {object} item
 * @param {number} [baseBookH=420]
 * @param {number} [scale=1]
 * @returns {{
 *   w: number,
 *   h: number,
 *   t: number,
 *   halfW: number,
 *   halfT: number,
 *   coverW: number,
 *   thickness: number,
 *   zShelved: number,
 *   zActive: number,
 *   zHitShelved: number,
 *   shelvedCorners: Array<[number, number]>,
 *   activeCorners: Array<[number, number]>,
 *   isPaper: boolean,
 *   ratio: number,
 *   hScale: number,
 * }}
 */
export function buildSlotGeometry(item = {}, baseBookH = SSR_BASE_BOOK_H, scale = 1) {
  const safeBaseH = Number.isFinite(baseBookH) && baseBookH > 0 ? baseBookH : SSR_BASE_BOOK_H;
  const safeScale = Number.isFinite(scale) && scale > 0 ? scale : 1;

  const isPaper = Boolean(item?.isPaper ?? item?.type === 'paper');
  const rawThickness = Number(
    item?.spineWidth ?? item?.rawThickness ?? item?.thickness ?? (isPaper ? 14 : 56)
  );
  const safeRawT = Number.isFinite(rawThickness) && rawThickness > 0 ? rawThickness : isPaper ? 14 : 56;

  const rawHScale = Number(item?.heightScale ?? item?.hScale ?? 1);
  const hScale = Number.isFinite(rawHScale) && rawHScale > 0 ? rawHScale : 1;

  const rawRatio = Number(item?.coverRatio ?? item?.ratio ?? (isPaper ? 0.77 : 0.74));
  const ratio = Number.isFinite(rawRatio) && rawRatio > 0 ? rawRatio : isPaper ? 0.77 : 0.74;

  const t = safeRawT * safeScale;
  const h = safeBaseH * hScale;
  const w = h * ratio;
  const halfW = w * 0.5;
  const halfT = t * 0.5;
  const zShelved = -halfW - 22;
  const zActive = isPaper ? 78 : 96;
  const zHitShelved = halfW + 6;

  const shelvedCorners = isPaper
    ? [
        [-halfW - 2, -Math.max(10, t) - 1],
        [halfW + 12 * safeScale, -Math.max(10, t) - 1],
        [-halfW - 2, 3],
        [halfW + 12 * safeScale, 3],
      ]
    : [
        [-halfW, -halfT],
        [halfW, -halfT],
        [-halfW, halfT],
        [halfW, halfT],
      ];

  const activeCorners = isPaper
    ? [
        [-halfW - 6 * safeScale, -14],
        [halfW + 22 * safeScale, -14],
        [-halfW - 6 * safeScale, 4],
        [halfW + 22 * safeScale, 4],
      ]
    : [
        [-halfW - 4 * safeScale, -halfT],
        [halfW + 4 * safeScale, -halfT],
        [-halfW - 4 * safeScale, halfT],
        [halfW + 4 * safeScale, halfT],
      ];

  return {
    w,
    h,
    t,
    halfW,
    halfT,
    coverW: w,
    thickness: t,
    zShelved,
    zActive,
    zHitShelved,
    shelvedCorners,
    activeCorners,
    isPaper,
    ratio,
    hScale,
  };
}

/**
 * Project a 3D bounding box rotated around Y onto horizontal screen coordinates.
 * @param {number} x
 * @param {number} z0
 * @param {number} ryDeg
 * @param {Array<[number, number]>} corners
 * @param {number} [persp=2000]
 * @returns {{ minX: number, maxX: number }}
 */
export function projectBounds(x, z0, ryDeg, corners, persp = SHELF_PERSP) {
  const rad = (ryDeg * Math.PI) / 180;
  const c = Math.cos(rad);
  const s = Math.sin(rad);
  let minX = Infinity;
  let maxX = -Infinity;

  for (let k = 0; k < corners.length; k++) {
    const [lx, lz] = corners[k];
    const wx = x + lx * c + lz * s;
    const wz = z0 - lx * s + lz * c;
    const factor = persp / Math.max(200, persp - wz);
    const sx = wx * factor;
    if (sx < minX) minX = sx;
    if (sx > maxX) maxX = sx;
  }

  return { minX, maxX };
}

/**
 * Compute perspective-compensated shelved Y-rotation angle for a side slot.
 * @param {number} x
 * @param {number} z0
 * @param {boolean} isPaper
 * @param {number} side -1 for left, +1 for right
 * @param {number} [persp=2000]
 * @returns {number}
 */
export function getShelvedAngle(x, z0, isPaper, side, persp = SHELF_PERSP) {
  const camDist = Math.max(200, persp - z0);
  const rawPhi = (Math.atan2(-x, camDist) * 180) / Math.PI;
  if (isPaper) {
    const phi = clamp(rawPhi, -22, 22);
    return side < 0 ? clamp(phi + 56, 42, 74) : clamp(phi - 56, -74, -42);
  }
  const phi = clamp(rawPhi, -32, 32);
  return 90 + phi + 2.6;
}

function solveSideSlot(targetEdge, geo, side, persp) {
  let x = targetEdge + side * 80;
  let ry = getShelvedAngle(x, geo.zShelved, geo.isPaper, side, persp);

  for (let iter = 0; iter < 3; iter++) {
    ry = getShelvedAngle(x, geo.zShelved, geo.isPaper, side, persp);
    const rad = (ry * Math.PI) / 180;
    const c = Math.cos(rad);
    const s = Math.sin(rad);
    let nextX = side > 0 ? -Infinity : Infinity;

    for (let k = 0; k < geo.shelvedCorners.length; k++) {
      const [lx, lz] = geo.shelvedCorners[k];
      const dx = lx * c + lz * s;
      const dz = -lx * s + lz * c;
      const factor = persp / Math.max(200, persp - (geo.zShelved + dz));
      const neededX = targetEdge / factor - dx;
      if (side > 0 ? neededX > nextX : neededX < nextX) {
        nextX = neededX;
      }
    }
    x = nextX;
  }

  const bounds = projectBounds(x, geo.zShelved, ry, geo.shelvedCorners, persp);
  return {
    x,
    z: geo.zShelved,
    ty: 0,
    ry,
    rx: 0,
    rz: 0,
    minX: bounds.minX,
    maxX: bounds.maxX,
    screenW: Math.max(40, bounds.maxX - bounds.minX),
    side,
  };
}

/**
 * Compute O(cullRadius) = O(1) 3D poses ONLY for slots within ±cullRadius of centerIndex.
 *
 * Map keying convention:
 * - Returned Map is keyed by unwrapped slot index `idx = center + offset`, where `offset` is in
 *   `[-leftSteps, +rightSteps]`.
 * - `poses.get(center)` is always the active centered hero pose (`offset === 0`, `x === 0`, `side === 0`).
 * - In non-infinite mode, `center` is clamped to `[0, N - 1]` and keys stay within `[0, N - 1]`.
 * - In infinite mode, `offset` spans `[-radius, +radius]` and geometries wrap modulo `N`,
 *   preventing key collisions even when `N = 7` and `cullRadius = 6`.
 *
 * @param {Array<ReturnType<typeof buildSlotGeometry>>} geometries
 * @param {number} centerIndex
 * @param {{
 *   isInfinite?: boolean,
 *   cullRadius?: number,
 *   viewportHalfW?: number,
 *   scale?: number,
 *   persp?: number,
 * }} [options]
 * @returns {Map<number, {
 *   index: number,
 *   logicalIndex: number,
 *   offset: number,
 *   x: number,
 *   z: number,
 *   ty: number,
 *   ry: number,
 *   rx: number,
 *   rz: number,
 *   minX: number,
 *   maxX: number,
 *   screenW: number,
 *   side: number,
 * }>}
 */
export function computeWindowLayout(geometries, centerIndex = 0, options = {}) {
  const poses = new Map();
  if (!Array.isArray(geometries) || geometries.length === 0) {
    return poses;
  }

  const n = geometries.length;
  const isInfinite = Boolean(options.isInfinite ?? n >= 7) && n > 1;
  const scale = Number.isFinite(options.scale) && options.scale > 0 ? options.scale : 1;
  const persp = Number.isFinite(options.persp) && options.persp > 200 ? options.persp : SHELF_PERSP;
  const rawCenter = Number.isFinite(centerIndex) ? Math.trunc(centerIndex) : 0;
  const center = isInfinite ? rawCenter : clamp(rawCenter, 0, n - 1);

  const defaultRadius = computeDynamicCullRadius(n, options.viewportHalfW ?? SSR_VIEWPORT_HALF_W);
  const rawRadius =
    options.cullRadius !== undefined && Number.isFinite(options.cullRadius)
      ? Math.max(0, Math.floor(options.cullRadius))
      : defaultRadius;
  const radius = n <= 1 ? 0 : Math.min(n - 1, rawRadius);

  const getGeo = (unwrappedIdx) => {
    const logicalIdx = isInfinite ? wrapIndex(unwrappedIdx, n) : clamp(unwrappedIdx, 0, n - 1);
    const g = geometries[logicalIdx];
    return g && g.shelvedCorners && g.activeCorners ? g : buildSlotGeometry(g || {}, SSR_BASE_BOOK_H, scale);
  };

  const centerLogical = isInfinite ? wrapIndex(center, n) : center;
  const activeGeo = getGeo(center);

  const activeLeftGap = Math.max(36, Math.round(48 * scale));
  const activeRightGap = Math.max(36, Math.round(48 * scale));
  const bookGap = Math.max(12, Math.round(16 * scale));
  const paperGap = Math.max(28, Math.round(40 * scale));
  const sectionDividerGap = Math.max(44, Math.round(62 * scale));

  const activeRy = activeGeo.isPaper ? -3 : -18;
  const activeRx = activeGeo.isPaper ? 1 : 1.2;
  const activeRz = activeGeo.isPaper ? -1.6 : -0.8;
  const activeBounds = projectBounds(0, activeGeo.zActive, activeRy, activeGeo.activeCorners, persp);

  poses.set(center, {
    index: center,
    logicalIndex: centerLogical,
    offset: 0,
    x: 0,
    z: activeGeo.zActive,
    ty: -8,
    ry: activeRy,
    rx: activeRx,
    rz: activeRz,
    minX: activeBounds.minX,
    maxX: activeBounds.maxX,
    screenW: Math.max(40, activeBounds.maxX - activeBounds.minX),
    side: 0,
  });

  if (radius === 0) {
    return poses;
  }

  const gapBetween = (geoA, geoB) => {
    if (geoA.isPaper !== geoB.isPaper) return sectionDividerGap;
    return geoA.isPaper ? paperGap : bookGap;
  };

  const leftSteps = isInfinite ? radius : Math.min(radius, center);
  let leftBoundary = activeBounds.minX - activeLeftGap;
  let prevLeftGeo = activeGeo;
  for (let step = 1; step <= leftSteps; step++) {
    const idx = center - step;
    const geo = getGeo(idx);
    if (step > 1) {
      leftBoundary -= gapBetween(geo, prevLeftGeo);
    } else if (geo.isPaper !== activeGeo.isPaper) {
      leftBoundary -= Math.round(20 * scale);
    }
    const placed = solveSideSlot(leftBoundary, geo, -1, persp);
    poses.set(idx, {
      ...placed,
      index: idx,
      logicalIndex: isInfinite ? wrapIndex(idx, n) : idx,
      offset: -step,
    });
    leftBoundary = placed.minX;
    prevLeftGeo = geo;
  }

  const rightSteps = isInfinite ? radius : Math.min(radius, n - 1 - center);
  let rightBoundary = activeBounds.maxX + activeRightGap;
  let prevRightGeo = activeGeo;
  for (let step = 1; step <= rightSteps; step++) {
    const idx = center + step;
    const geo = getGeo(idx);
    if (step > 1) {
      rightBoundary += gapBetween(prevRightGeo, geo);
    } else if (geo.isPaper !== activeGeo.isPaper) {
      rightBoundary += Math.round(20 * scale);
    }
    const placed = solveSideSlot(rightBoundary, geo, 1, persp);
    poses.set(idx, {
      ...placed,
      index: idx,
      logicalIndex: isInfinite ? wrapIndex(idx, n) : idx,
      offset: step,
    });
    rightBoundary = placed.maxX;
    prevRightGeo = geo;
  }

  return poses;
}

/**
 * Compute front-facing 2D hit-box geometry aligned to a slot's projected 3D silhouette.
 * @param {{ x: number, minX: number, screenW: number }} pose
 * @param {{ zActive: number, zHitShelved: number }} geo
 * @param {boolean} isActive
 * @param {number} [persp=2000]
 * @returns {{ width: number, left: number, tz: number }}
 */
export function computeHitBounds(pose, geo, isActive, persp = SHELF_PERSP) {
  const zWorldHit = isActive ? geo.zActive + 64 : -16;
  const sHit = persp / Math.max(200, persp - zWorldHit);
  return {
    width: Math.max(44, Math.round(pose.screenW / sHit)),
    left: Math.round(pose.minX / sHit - pose.x),
    tz: isActive ? 64 : geo.zHitShelved,
  };
}

/**
 * Safely extract and URI-decode the slug from a `#shelf=<slug>` hash.
 * Never throws on malformed percent-encoding (e.g. `#shelf=%E0%A4%A`).
 * @param {unknown} hash
 * @returns {string | null}
 */
export function safeDecodeShelfHash(hash) {
  if (typeof hash !== 'string' || !hash) return null;
  const match = hash.match(/^#shelf=(.+)$/);
  if (!match || !match[1]) return null;
  try {
    const decoded = decodeURIComponent(match[1]);
    return decoded.length > 0 ? decoded : null;
  } catch {
    return null;
  }
}

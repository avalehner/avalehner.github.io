// Positions and mask cells share a coarse grid in CSS pixels.
export const cell = 6;

export type Mask = {
  width: number;
  height: number;
  cells: number[];
};

type Point = { x: number; y: number };

export function packPlants(masks: Mask[], columns: number) {
  if (!masks.length) return [];
  const singleColumn = masks.every((mask) => mask.width > columns / 2);
  let seed = 42;
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 2 ** 32;
  }

  // Trace the top and bottom of each silhouette, including its caption.
  const profiles = masks.map(({ width, height, cells }) => {
    const top = new Int32Array(width).fill(height);
    const bottom = new Int32Array(width);
    for (const offset of cells) {
      const x = offset % columns;
      const y = Math.floor(offset / columns);
      top[x] = Math.min(top[x], y);
      bottom[x] = Math.max(bottom[x], y + 1);
    }
    return { top, bottom };
  });

  const skyline = new Int32Array(columns);
  const rows = masks.reduce((sum, m) => sum + m.height, 0);
  const squares = new Int32Array(rows * columns);
  const positions: Point[] = [];

  function score(height: number) {
    // At fixed width and ink area, height measures total unused space.
    // Also penalize large contiguous holes, including those at the edges.
    const size = height * columns;
    squares.fill(1, 0, size);
    for (const [i, { x, y }] of positions.entries()) {
      const start = y * columns + x;
      for (const offset of masks[i].cells) squares[start + offset] = 0;
    }
    let largest = 0;
    let penalty = 0;
    for (let y = 0; y < height; y++) {
      const row = y * columns;
      for (let j = row; j < row + columns; j++) {
        if (!squares[j]) continue;
        // Largest empty square ending at this cell.
        const side = y === 0 || j === row ? 1 : 1 + Math.min(
          squares[j - 1], squares[j - columns], squares[j - columns - 1],
        );
        squares[j] = side;
        largest = Math.max(largest, side);
        penalty += side * side;
      }
    }
    return height + largest + 4 * Math.sqrt(penalty / size);
  }

  let best = Infinity;
  let result: Point[] = [];
  const order = masks.map((_, i) => i);
  // Try project order first, then deterministic permutations so shorter
  // plants can fill spaces that would otherwise be blocked by taller ones.
  for (let trial = 0; trial < 128; trial++) {
    if (trial) {
      for (let i = order.length - 1; i > 0; i--) {
        const j = Math.floor(random() * (i + 1));
        [order[i], order[j]] = [order[j], order[i]];
      }
    }
    skyline.fill(0);
    let height = 0;
    for (const i of order) {
      const { width, height: plantHeight } = masks[i];
      const { top, bottom } = profiles[i];
      const limit = columns - width;
      let bestX = 0;
      let bestY = Infinity;
      // Drop the plant as high as possible at each horizontal offset.
      const start = singleColumn ? Math.floor(limit / 2) : 0;
      const end = singleColumn ? start : limit;
      for (let x = start; x <= end; x++) {
        let y = 0;
        for (let k = 0; k < width; k++) {
          if (bottom[k]) y = Math.max(y, skyline[x + k] - top[k]);
          if (y >= bestY) break;
        }
        if (y < bestY) {
          bestX = x;
          bestY = y;
          if (y === 0) break;
        }
      }
      positions[i] = { x: bestX, y: bestY };
      height = Math.max(height, bestY + plantHeight);
      for (let k = 0; k < width; k++) {
        if (bottom[k]) skyline[bestX + k] = bestY + bottom[k];
      }
    }
    // Preserve reading order when only one column fits.
    if (singleColumn) return positions;
    if (height >= best) continue;
    const cost = score(height);
    if (cost < best) {
      best = cost;
      result = positions.slice();
    }
  }
  return result;
}

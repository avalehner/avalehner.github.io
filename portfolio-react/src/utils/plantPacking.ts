// Positions and mask cells share a coarse grid in CSS pixels.
export const cell = 6;

export type Mask = {
  width: number;
  height: number;
  cells: number[];
  betweenNeighbors?: boolean;
};

type Point = { x: number; y: number };

export function packPlants(
  masks: Mask[],
  columns: number,
  across: number,
  availableRows: number,
) {
  if (!masks.length) return [];
  const singleColumn = across === 1;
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
  // Keep the curated rows in reading order when their visible widths fit.
  function rowPositions() {
    const xs: number[] = [];
    for (let start = 0; start < masks.length; start += across) {
      const row = masks.slice(start, start + across);
      const width = row.reduce((sum, mask) => sum + mask.width, 0);
      if (width > columns) return;
      const gap = (columns - width) / (row.length + 1);
      let left = gap;
      for (const mask of row) {
        xs.push(Math.round(left));
        left += mask.width + gap;
      }
    }
    return xs;
  }

  const fixedXs = across === 4 ? rowPositions() : undefined;
  const rows = masks.reduce((sum, m) => sum + m.height, 0);
  const squares = new Int32Array(rows * columns);
  const positions: Point[] = [];

  // Prefer layouts that put a marked plant halfway between its siblings.
  function neighborPenalty() {
    let penalty = 0;
    for (let i = 1; i < masks.length - 1; i++) {
      if (!masks[i].betweenNeighbors) continue;
      const cx = (j: number) => positions[j].x + masks[j].width / 2;
      const cy = (j: number) => positions[j].y + masks[j].height / 2;
      const offset = Math.hypot(
        cx(i) - (cx(i - 1) + cx(i + 1)) / 2,
        cy(i) - (cy(i - 1) + cy(i + 1)) / 2,
      );
      const span = Math.hypot(cx(i - 1) - cx(i + 1), cy(i - 1) - cy(i + 1));
      penalty += 12 * offset + span;
    }
    return penalty;
  }

  function score(height: number) {
    // At fixed width and ink area, height measures total unused space.
    // Also penalize large contiguous holes, including those at the edges.
    const size = height * columns;
    squares.fill(1, 0, size);
    let horizontalMoment = 0;
    let leftGap = columns;
    let rightGap = columns;
    for (const [i, { x, y }] of positions.entries()) {
      leftGap = Math.min(leftGap, x);
      rightGap = Math.min(rightGap, columns - x - masks[i].width);
      horizontalMoment += x + masks[i].width / 2 - columns / 2;
      const start = y * columns + x;
      for (const offset of masks[i].cells) squares[start + offset] = 0;
    }
    let largest = 0;
    let penalty = 0;
    let bottomLeft = 0;
    for (let y = 0; y < height; y++) {
      const row = y * columns;
      for (let j = row; j < row + columns; j++) {
        if (!squares[j]) continue;
        // Largest empty square ending at this cell.
        const side = y === 0 || j === row ? 1 : 1 + Math.min(
          squares[j - 1], squares[j - columns], squares[j - columns - 1],
        );
        squares[j] = side;
        if (y === height - 1 && side === j - row + 1) bottomLeft = side;
        largest = Math.max(largest, side);
        penalty += side * side;
      }
    }
    const imbalance = Math.abs(horizontalMoment) / masks.length;
    const overflow = Math.max(0, height - availableRows);
    const edgePenalty = 4 * Math.max(leftGap, rightGap);
    // Reserve both lower corners for artwork, even when the poster scrolls.
    const bottomRight = squares[size - 1];
    const visibleBottom = Math.min(height, Math.max(1, availableRows));
    const visibleRight = squares[visibleBottom * columns - 1];
    const cornerPenalty = 2 * Math.max(bottomLeft, bottomRight) + bottomRight + visibleRight;
    const holes = largest + 4 * Math.sqrt(penalty / size);
    return height + 3 * overflow + holes + 4 * imbalance + edgePenalty + cornerPenalty;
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
    for (const [index, i] of order.entries()) {
      const { width, height: plantHeight } = masks[i];
      const { top, bottom } = profiles[i];
      const limit = columns - width;
      let bestX = 0;
      let bestY = Infinity;
      // Spread each group across the full poster, then let the silhouettes
      // settle into the spaces between the previous plants.
      const slot = index % across;
      const count = Math.min(across, order.length - index + slot);
      // Keep the outer plants close to the frame, including on shorter rows.
      const center = (slot + 0.5) * columns / count;
      const jitter = trial ? (random() - 0.5) * width * 0.34 : 0;
      let target = center - width / 2 + jitter;
      const edgeInset = index < across ? 0 : width * 0.32;
      if (count > 1 && slot === 0) target = edgeInset;
      if (count > 1 && slot === count - 1) target = limit - edgeInset;
      const stagger = !fixedXs && index < across ? Math.floor(random() * plantHeight * 0.12) : 0;
      let bestCost = Infinity;
      const start = fixedXs?.[i] ?? (singleColumn ? Math.floor(limit / 2) : 0);
      const end = fixedXs || singleColumn ? start : limit;
      for (let x = start; x <= end; x++) {
        const distance = Math.abs(x - target);
        let y = stagger;
        for (let k = 0; k < width; k++) {
          if (bottom[k]) y = Math.max(y, skyline[x + k] - top[k]);
          if (y + distance >= bestCost) break;
        }
        if (y + distance < bestCost) {
          bestCost = y + distance;
          bestX = x;
          bestY = y;
        }
      }
      positions[i] = { x: bestX, y: bestY };
      height = Math.max(height, bestY + plantHeight);
      for (let k = 0; k < width; k++) {
        if (!bottom[k]) continue;
        skyline[bestX + k] = bestY + bottom[k];
      }
    }
    if (fixedXs || singleColumn) return positions;
    if (height >= best) continue;
    const cost = score(height) + neighborPenalty();
    if (cost < best) {
      best = cost;
      result = positions.slice();
    }
  }
  return result;
}

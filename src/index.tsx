import React from "react";
import RandSeed from "rand-seed";
import Rand from "rand-seed";


type Placement = {
  itemIdx: number;
  row: number;
  col: number;
  rowSpan: number;
  colSpan: number;
};

export interface KaleidoGridProps<T> {
  items: T[];
  getId: (item: T) => string | number;
  getPriority?: (item: T) => number;
  getAspect?: (item: T) => number;
  rows? : number;
  cols?: number;
  gap?: number;
  maxWidth?: number;
  maxHeight?: number;
  shapes?: [number, number][];
  breakpoints?: Record<number, { cols: number }>;
  seed?: string;
  render: (item: T) => React.ReactNode;
}

function generateShapes(maxWidth: number, maxHeight: number): [number, number][] {
  const shapes: [number, number][] = [];
  
  for (let w = 1; w <= maxWidth; w++) {
    for (let h = 1; h <= maxHeight; h++) {
      shapes.push([w, h]);
    }
  }
  
  return shapes;
}

function buildPlacements<T>(items: T[], COLS: number, ROWS: number, maxWidth?: number, maxHeight?: number, getPriority?: (item: T) => number) {
  const taken = Array.from({ length: ROWS }, () => Array(COLS).fill(false));
  const owner = Array.from({ length: ROWS }, () => Array(COLS).fill(null));
  const placements: Placement[] = [];

  let actualMaxWidth = maxWidth;
  let actualMaxHeight = maxHeight;
  
  if (!maxWidth || !maxHeight) {
    const maxArea = Math.ceil((COLS * ROWS / items.length) * 1.5);
    if (!maxWidth) actualMaxWidth = Math.min(COLS, Math.ceil(Math.sqrt(maxArea)));
    if (!maxHeight) actualMaxHeight = Math.min(ROWS, Math.ceil(Math.sqrt(maxArea)));
  }

  const shapes = generateShapes(actualMaxWidth!, actualMaxHeight!);

  const occupy = (p: Placement, id: number) => {
    for (let r = 0; r < p.rowSpan; r++)
      for (let c = 0; c < p.colSpan; c++) {
        taken[p.row + r][p.col + c] = true;
        owner[p.row + r][p.col + c] = id;
      }
  };

  const placeOne = (
    itemIdx: number,
    prefRow: number,
    [w, h]: [number, number]
  ) => {
    for (let row = prefRow; row < ROWS; row++) {
      for (let col = 0; col < COLS; col++) {
        if (row + h > ROWS || col + w > COLS) continue;
        let fits = true;
        for (let r = 0; r < h && fits; r++)
          for (let c = 0; c < w; c++) if (taken[row + r][col + c]) fits = false;
        if (!fits) continue;
        const p: Placement = { itemIdx, row, col, rowSpan: h, colSpan: w };
        occupy(p, placements.length);
        placements.push(p);
        return true;
      }
    }
    return false;
  };

  let shapeIdx = 0;
  for (let pi = 0; pi < items.length; pi++) {
    const bias = Math.floor((getPriority?.(items[pi]) || 0) / 3);
    placeOne(pi, 0, shapes[(shapeIdx++ + bias) % shapes.length]);
  }

  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if (taken[r][c]) continue;

      const leftId = c > 0 ? owner[r][c - 1] : null;
      const upId = r > 0 ? owner[r - 1][c] : null;

      if (leftId != null) {
        const p = placements[leftId];
        const newCol = p.col + p.colSpan;
        if (
          newCol < COLS &&
          [...Array(p.rowSpan)].every((_, i) => !taken[p.row + i][newCol])
        ) {
          for (let i = 0; i < p.rowSpan; i++) {
            taken[p.row + i][newCol] = true;
            owner[p.row + i][newCol] = leftId;
          }
          p.colSpan++;
        }
        owner[r][c] = leftId;
      } else if (upId != null) {
        const p = placements[upId];
        const newRow = p.row + p.rowSpan;
        if (
          newRow < ROWS &&
          [...Array(p.colSpan)].every((_, i) => !taken[newRow][p.col + i])
        ) {
          for (let i = 0; i < p.colSpan; i++) {
            taken[newRow][p.col + i] = true;
            owner[newRow][p.col + i] = upId;
          }
          p.rowSpan++;
        }
        owner[r][c] = upId;
      }
    }
  }

  return placements;
}


export function KaleidoGrid<T>({
  items,
  getId,
  getPriority,
  render,
  rows = 8,
  cols = 8,
  gap = 8,
  maxWidth,
  maxHeight,
  seed = 'v1'
}: KaleidoGridProps<T>) {
    if (items.length > rows * cols) {
      throw new Error("Number of items exceeds grid capacity.");
    }

    const placements = buildPlacements(items, cols, rows, maxWidth, maxHeight, getPriority);
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: `repeat(${cols}, 1fr)`,
        gridTemplateRows: `repeat(${rows}, 1fr)`,
        gap: gap,
      }}
    >
      {placements.map((p: Placement) => (
        <div
          key={getId(items[p.itemIdx])}
          style={{
            border: "1px solid #ddd",
            padding: "8px",
            background: "#fafafa",
            gridColumn: `${p.col + 1} / span ${p.colSpan}`,
            gridRow: `${p.row + 1} / span ${p.rowSpan}`,
          }}
        >
          {render(items[p.itemIdx])}
        </div>
      ))}
    </div>
  );
}

export default KaleidoGrid;

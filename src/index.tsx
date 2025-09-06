import React from "react";
import RandSeed from "rand-seed";

type Placement = {
  itemIdx: number;
  row: number;
  col: number;
  rowSpan: number;
  colSpan: number;
};

/**
 * Props for the KaleidoGrid component.
 *
 * @template T - The type of the items in the grid.
 *
 * @property {T[]} items - The array of items to be displayed in the grid.
 * @property {(item: T) => string | number} getId - function to extract a unique identifier for each item.
 * @property {(item: T) => number} [getPriority] - An optional function to determine the priority of each item.
 * @property {(item: T) => number} [getAspect] - An optional function to get the aspect ratio preference for each item.
 * @property {number} [rows] - The number of rows in the grid. Defaults to an auto-calculated value if not provided.
 * @property {number} [cols] - The number of columns in the grid. Defaults to an auto-calculated value if not provided.
 * @property {number} [gap] - The gap (in pixels) between grid items. Defaults to 0 if not provided.
 * @property {number} [maxCols] - The maximum number of columns for individual items.
 * @property {number} [maxRows] - The maximum number of rows for individual items.
 * @property {[number, number][]} [shapes] - An optional array of shape definitions, where each shape is represented as a tuple of [width, height].
 * @property {string} [seed] - An optional seed value for deterministic layout generation.
 * @property {(item: T, gridStyle: React.CSSProperties) => React.ReactNode} render - A function to render each item in the grid. The gridStyle parameter contains the grid positioning that should be applied to the rendered element.
 */
export interface KaleidoGridProps<T> {
  items: T[];
  getId: (item: T) => string | number;
  getPriority?: (item: T) => number;
  getAspect?: (item: T) => number;
  rows? : number;
  cols?: number;
  gap?: number;
  maxRows?: number;
  maxCols?: number;
  shapes?: [number, number][];
  seed?: string;
  render: (item: T, gridStyle: React.CSSProperties) => React.ReactNode;
}

function generateShapes(maxCols: number, maxRows: number): [number, number][] {
  const shapes: [number, number][] = [];
  
  for (let w = 1; w <= maxCols; w++) {
    for (let h = 1; h <= maxRows; h++) {
      shapes.push([w, h]);
    }
  }
  
  return shapes;
}

function buildPlacements<T>(
  items: T[], 
  COLS: number, 
  ROWS: number, 
  maxCols?: number, 
  maxRows?: number, 
  getPriority?: (item: T) => number,
  getAspect?: (item: T) => number,
  shapes?: [number, number][],
  rng?: () => number
) {
  const taken = Array.from({ length: ROWS }, () => Array(COLS).fill(false));
  const owner = Array.from({ length: ROWS }, () => Array(COLS).fill(null));
  const placements: Placement[] = [];

  let actualMaxCols = maxCols;
  let actualMaxRows = maxRows;
  
  if (!maxCols || !maxRows) {
    const maxArea = Math.ceil((COLS * ROWS / items.length) * 1.5);
    if (!maxCols) actualMaxCols = Math.min(COLS, Math.ceil(Math.sqrt(maxArea)));
    if (!maxRows) actualMaxRows = Math.min(ROWS, Math.ceil(Math.sqrt(maxArea)));
  }

  const availableShapes = shapes || generateShapes(actualMaxCols!, actualMaxRows!);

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
    const item = items[pi];
    const bias = Math.floor((getPriority?.(item) || 0) / 3);
    
    let selectedShape = availableShapes[(shapeIdx++ + bias) % availableShapes.length];
    
    if (getAspect && rng) {
      const preferredAspect = getAspect(item);
      const aspectCandidates = availableShapes.filter(([w, h]) => {
        const shapeAspect = w / h;
        return Math.abs(shapeAspect - preferredAspect) < 0.5;
      });
      
      if (aspectCandidates.length > 0) {
        const randomIndex = Math.floor(rng() * aspectCandidates.length);
        selectedShape = aspectCandidates[randomIndex];
      }
    }
    
    placeOne(pi, 0, selectedShape);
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
  getAspect,
  render,
  rows = 8,
  cols = 8,
  gap = 8,
  maxRows,
  maxCols,
  shapes,
  seed = 'v1'
}: KaleidoGridProps<T>) {
    if (items.length > rows * cols) {
      throw new Error("Number of items exceeds grid capacity.");
    }

    const rng = new RandSeed(seed);

    const placements = buildPlacements(items, cols, rows, maxCols, maxRows, getPriority, getAspect, shapes, () => rng.next());

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: `repeat(${cols}, 1fr)`,
        gridTemplateRows: `repeat(${rows}, 1fr)`,
        gap: gap,
      }}
    >
      {placements.map((p: Placement) => {
        const gridStyle: React.CSSProperties = {
          gridColumn: `${p.col + 1} / span ${p.colSpan}`,
          gridRow: `${p.row + 1} / span ${p.rowSpan}`,
        };
        return (
          <React.Fragment key={getId(items[p.itemIdx])}>
            {render(items[p.itemIdx], gridStyle)}
          </React.Fragment>
        );
      })}
    </div>
  );
}

export default KaleidoGrid;

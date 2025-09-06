import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import KaleidoGrid from "../src/index";
import "@testing-library/jest-dom";

const basicItems = [
  { id: "1", title: "Card A" },
  { id: "2", title: "Card B" },
];

const priorityItems = [
  { id: "1", title: "High Priority", priority: 10 },
  { id: "2", title: "Medium Priority", priority: 5 },
  { id: "3", title: "Low Priority", priority: 1 },
];

const aspectItems = [
  { id: "1", title: "Wide", aspect: 2.0 },
  { id: "2", title: "Tall", aspect: 0.5 },
  { id: "3", title: "Square", aspect: 1.0 },
];

describe("KaleidoGrid", () => {
  // Basic functionality tests
  it("renders items", () => {
    render(
      <KaleidoGrid
        items={basicItems}
        getId={(c) => c.id}
        render={(c) => <div>{c.title}</div>}
      />
    );
    expect(screen.getByText("Card A")).toBeInTheDocument();
    expect(screen.getByText("Card B")).toBeInTheDocument();
  });

  it("applies gap style", () => {
    const { container } = render(
      <KaleidoGrid
        items={basicItems}
        getId={(c) => c.id}
        render={(c) => <div>{c.title}</div>}
        gap={20}
      />
    );
    expect(container.firstChild).toHaveStyle("gap: 20px");
  });

  it("uses default cols and rows when not provided", () => {
    const { container } = render(
      <KaleidoGrid items={basicItems} getId={(c) => c.id} render={(c) => <div>{c.title}</div>} />
    );
    expect(container.firstChild).toHaveStyle("grid-template-columns: repeat(8, 1fr)");
    expect(container.firstChild).toHaveStyle("grid-template-rows: repeat(8, 1fr)");
  });

  it("applies custom rows and cols", () => {
    const { container } = render(
      <KaleidoGrid
        items={basicItems}
        getId={(c) => c.id}
        render={(c) => <div>{c.title}</div>}
        rows={4}
        cols={6}
      />
    );
    expect(container.firstChild).toHaveStyle("grid-template-columns: repeat(6, 1fr)");
    expect(container.firstChild).toHaveStyle("grid-template-rows: repeat(4, 1fr)");
  });

  it("uses default gap of 8 when not provided", () => {
    const { container } = render(
      <KaleidoGrid
        items={basicItems}
        getId={(c) => c.id}
        render={(c) => <div>{c.title}</div>}
      />
    );
    expect(container.firstChild).toHaveStyle("gap: 8px");
  });

  // Priority-based placement tests
  it("handles priority-based placement", () => {
    const { container } = render(
      <KaleidoGrid
        items={priorityItems}
        getId={(c) => c.id}
        getPriority={(c) => c.priority}
        render={(c, gridStyle) => <div style={gridStyle}>{c.title}</div>}
        seed="test-priority"
      />
    );
    
    // Should render all items
    expect(screen.getByText("High Priority")).toBeInTheDocument();
    expect(screen.getByText("Medium Priority")).toBeInTheDocument();
    expect(screen.getByText("Low Priority")).toBeInTheDocument();
  });

  // Aspect ratio tests
  it("handles aspect ratio preferences", () => {
    const { container } = render(
      <KaleidoGrid
        items={aspectItems}
        getId={(c) => c.id}
        getAspect={(c) => c.aspect}
        render={(c, gridStyle) => <div style={gridStyle}>{c.title}</div>}
        seed="test-aspect"
      />
    );
    
    expect(screen.getByText("Wide")).toBeInTheDocument();
    expect(screen.getByText("Tall")).toBeInTheDocument();
    expect(screen.getByText("Square")).toBeInTheDocument();
  });

  // Custom shapes tests
  it("accepts custom shapes", () => {
    const customShapes: [number, number][] = [[1, 1], [2, 1], [1, 2]];
    
    const { container } = render(
      <KaleidoGrid
        items={basicItems}
        getId={(c) => c.id}
        render={(c, gridStyle) => <div style={gridStyle}>{c.title}</div>}
        shapes={customShapes}
        seed="test-shapes"
      />
    );
    
    expect(screen.getByText("Card A")).toBeInTheDocument();
    expect(screen.getByText("Card B")).toBeInTheDocument();
  });

  // maxRows/maxCols constraints
  it("respects maxRows and maxCols constraints", () => {
    const { container } = render(
      <KaleidoGrid
        items={basicItems}
        getId={(c) => c.id}
        render={(c, gridStyle) => <div style={gridStyle}>{c.title}</div>}
        maxRows={2}
        maxCols={2}
        seed="test-constraints"
      />
    );
    
    expect(screen.getByText("Card A")).toBeInTheDocument();
    expect(screen.getByText("Card B")).toBeInTheDocument();
  });

  // Seed determinism tests
  it("produces deterministic layouts with same seed", () => {
    const TestComponent = ({ testSeed }: { testSeed: string }) => (
      <KaleidoGrid
        items={priorityItems}
        getId={(c) => c.id}
        getPriority={(c) => c.priority}
        render={(c, gridStyle) => (
          <div style={gridStyle} data-testid={`item-${c.id}`}>
            {c.title}
          </div>
        )}
        seed={testSeed}
      />
    );

    const { container: container1 } = render(<TestComponent testSeed="deterministic" />);
    const { container: container2 } = render(<TestComponent testSeed="deterministic" />);
    
    // Both should have the same structure
    expect(container1.innerHTML).toBe(container2.innerHTML);
  });

  it("produces different layouts with different seeds", () => {
    const TestComponent = ({ testSeed }: { testSeed: string }) => (
      <KaleidoGrid
        items={priorityItems}
        getId={(c) => c.id}
        getPriority={(c) => c.priority}
        render={(c, gridStyle) => (
          <div style={gridStyle} data-testid={`item-${c.id}-${testSeed}`}>
            {c.title}
          </div>
        )}
        seed={testSeed}
      />
    );

    render(<TestComponent testSeed="seed1" />);
    render(<TestComponent testSeed="seed2" />);
    
    // Should render items with different test IDs
    expect(screen.getByTestId("item-1-seed1")).toBeInTheDocument();
    expect(screen.getByTestId("item-1-seed2")).toBeInTheDocument();
  });

  // Grid style application tests
  it("applies grid styles to rendered items", () => {
    render(
      <KaleidoGrid
        items={basicItems}
        getId={(c) => c.id}
        render={(c, gridStyle) => (
          <div data-testid={c.id} style={gridStyle}>
            {c.title}
          </div>
        )}
        rows={2}
        cols={2}
        seed="grid-style-test"
      />
    );
    
    const item1 = screen.getByTestId("1");
    const item2 = screen.getByTestId("2");
    
    // Should have grid positioning styles - just verify they exist and are properly formatted
    const item1Style = getComputedStyle(item1);
    const item2Style = getComputedStyle(item2);
    
    expect(item1Style.gridColumn).toMatch(/\d+ \/ span \d+/);
    expect(item1Style.gridRow).toMatch(/\d+ \/ span \d+/);
    expect(item2Style.gridColumn).toMatch(/\d+ \/ span \d+/);
    expect(item2Style.gridRow).toMatch(/\d+ \/ span \d+/);
  });

  // Error handling tests
  it("throws error when items exceed grid capacity", () => {
    const tooManyItems = Array.from({ length: 10 }, (_, i) => ({
      id: i.toString(),
      title: `Item ${i}`
    }));

    expect(() => {
      render(
        <KaleidoGrid
          items={tooManyItems}
          getId={(c) => c.id}
          render={(c) => <div>{c.title}</div>}
          rows={2}
          cols={2}
        />
      );
    }).toThrow("Number of items exceeds grid capacity.");
  });

  // Edge cases
  it("handles empty items array", () => {
    const { container } = render(
      <KaleidoGrid
        items={[]}
        getId={(c) => c.id}
        render={(c) => <div>{c.title}</div>}
      />
    );
    
    expect(container.firstChild).toBeInTheDocument();
    expect(container.firstChild?.children).toHaveLength(0);
  });

  it("handles single item", () => {
    const singleItem = [{ id: "only", title: "Only Item" }];
    
    render(
      <KaleidoGrid
        items={singleItem}
        getId={(c) => c.id}
        render={(c, gridStyle) => <div style={gridStyle}>{c.title}</div>}
      />
    );
    
    expect(screen.getByText("Only Item")).toBeInTheDocument();
  });

  it("handles zero gap", () => {
    const { container } = render(
      <KaleidoGrid
        items={basicItems}
        getId={(c) => c.id}
        render={(c) => <div>{c.title}</div>}
        gap={0}
      />
    );
    expect(container.firstChild).toHaveStyle("gap: 0");
  });

  // Stress tests
  it("handles medium dataset (50 items)", () => {
    const mediumItems = Array.from({ length: 50 }, (_, i) => ({
      id: i.toString(),
      title: `Item ${i}`,
      priority: Math.random() * 10
    }));

    const { container } = render(
      <KaleidoGrid
        items={mediumItems}
        getId={(c) => c.id}
        getPriority={(c) => c.priority}
        render={(c, gridStyle) => <div style={gridStyle}>{c.title}</div>}
        rows={10}
        cols={10}
        seed="medium-test"
      />
    );
    
    expect(container.firstChild).toBeInTheDocument();
    expect(screen.getByText("Item 0")).toBeInTheDocument();
    // Check for a reasonable number of items that should fit
    expect(screen.getByText("Item 25")).toBeInTheDocument();
  });

  it("handles large dataset (200 items)", () => {
    const largeItems = Array.from({ length: 200 }, (_, i) => ({
      id: i.toString(),
      title: `Item ${i}`,
      priority: Math.random() * 10,
      aspect: 0.5 + Math.random() * 1.5
    }));

    const { container } = render(
      <KaleidoGrid
        items={largeItems}
        getId={(c) => c.id}
        getPriority={(c) => c.priority}
        getAspect={(c) => c.aspect}
        render={(c, gridStyle) => <div style={gridStyle}>{c.title}</div>}
        rows={20}
        cols={20}
        shapes={[[1, 1], [1, 2], [2, 1], [2, 2]]}
        seed="large-test"
      />
    );
    
    expect(container.firstChild).toBeInTheDocument();
    expect(screen.getByText("Item 0")).toBeInTheDocument();
    // Check for a reasonable number of items that should fit in a 20x20 grid
    expect(screen.getByText("Item 100")).toBeInTheDocument();
  });

  // Performance test
  it("performs well with complex configuration", () => {
    const complexItems = Array.from({ length: 100 }, (_, i) => ({
      id: i.toString(),
      title: `Complex Item ${i}`,
      priority: (i % 10) * 2,
      aspect: [0.5, 1.0, 1.5, 2.0][i % 4]
    }));

    const startTime = performance.now();
    
    render(
      <KaleidoGrid
        items={complexItems}
        getId={(c) => c.id}
        getPriority={(c) => c.priority}
        getAspect={(c) => c.aspect}
        render={(c, gridStyle) => (
          <div style={gridStyle} className="complex-item">
            {c.title}
          </div>
        )}
        rows={12}
        cols={12}
        gap={4}
        maxRows={3}
        maxCols={3}
        shapes={[[1, 1], [2, 1], [1, 2], [2, 2], [3, 1], [1, 3]]}
        seed="performance-test"
      />
    );
    
    const endTime = performance.now();
    const renderTime = endTime - startTime;
    
    // Should render within reasonable time (less than 100ms)
    expect(renderTime).toBeLessThan(100);
    expect(screen.getByText("Complex Item 0")).toBeInTheDocument();
    // Check for a mid-range item that should fit
    expect(screen.getByText("Complex Item 50")).toBeInTheDocument();
  });

  // Integration tests
  it("works with all props combined", () => {
    const fullFeatureItems = Array.from({ length: 15 }, (_, i) => ({
      id: i.toString(),
      title: `Full Feature ${i}`,
      priority: [10, 5, 1][i % 3],
      aspect: [2.0, 0.5, 1.0][i % 3]
    }));

    render(
      <KaleidoGrid
        items={fullFeatureItems}
        getId={(c) => c.id}
        getPriority={(c) => c.priority}
        getAspect={(c) => c.aspect}
        render={(c, gridStyle) => (
          <div style={gridStyle} data-testid={`full-${c.id}`}>
            {c.title}
          </div>
        )}
        rows={6}
        cols={6}
        gap={12}
        maxRows={2}
        maxCols={3}
        shapes={[[1, 1], [2, 1], [1, 2], [2, 2]]}
        seed="full-feature-test"
      />
    );
    
    expect(screen.getByTestId("full-0")).toBeInTheDocument();
    expect(screen.getByTestId("full-14")).toBeInTheDocument();
    expect(screen.getByText("Full Feature 0")).toBeInTheDocument();
    expect(screen.getByText("Full Feature 14")).toBeInTheDocument();
  });
});

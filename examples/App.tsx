import React from "react";
import KaleidoGrid from "../src";

export default function App() {
  // Small example (9 cards)
  const smallCards = Array.from({ length: 9 }).map((_, i) => ({
    id: i + 1,
    title: `Card ${i + 1}`,
    priority: Math.random(),
    aspect: 1,
  }));

  // Medium example (36 cards)
  const mediumCards = Array.from({ length: 36 }).map((_, i) => ({
    id: i + 1,
    title: `Card ${i + 1}`,
    priority: Math.random(),
    aspect: 1,
  }));

  // Large stress-test (200 cards)
  const largeCards = Array.from({ length: 200 }).map((_, i) => ({
    id: i + 1,
    title: `Card ${i + 1}`,
    priority: Math.random(),
    aspect: 1,
  }));

  // Priority-based cards with varied priorities
  const priorityCards = Array.from({ length: 16 }).map((_, i) => ({
    id: i + 1,
    title: `Priority ${i + 1}`,
    priority: i < 4 ? 10 : i < 8 ? 5 : 1, // High, medium, low priority
    aspect: 1,
    type: i < 4 ? 'high' : i < 8 ? 'medium' : 'low'
  }));

  // Aspect ratio demonstration cards
  const aspectCards = Array.from({ length: 12 }).map((_, i) => ({
    id: i + 1,
    title: `Aspect ${i + 1}`,
    priority: 1,
    aspect: i % 4 === 0 ? 2 : i % 4 === 1 ? 0.5 : i % 4 === 2 ? 1.5 : 1, // Wide, tall, slightly wide, square
    aspectType: i % 4 === 0 ? 'wide' : i % 4 === 1 ? 'tall' : i % 4 === 2 ? 'moderate' : 'square'
  }));

  // Custom shapes demo
  const shapeCards = Array.from({ length: 20 }).map((_, i) => ({
    id: i + 1,
    title: `Shape ${i + 1}`,
    priority: Math.random() * 10,
    aspect: 1,
  }));

  return (
    <div style={{ padding: "20px" }}>
      <h1>KaleidoGrid API Showcase</h1>
      
      {/* Basic Examples */}
      <h2>Example 1: Basic Small Grid (3x3, 9 cards)</h2>
      <KaleidoGrid
        items={smallCards}
        getId={(c) => c.id}
        getPriority={(c) => c.priority}
        getAspect={(c) => c.aspect}
        cols={3}
        gap={12}
        shapes={[[1, 1], [1, 2], [2, 2]]}
        seed="small"
        render={(c, gridStyle) => (
          <div style={{
            ...gridStyle,
            background: "#f0f8ff",
            border: "2px solid #007acc",
            borderRadius: "8px",
            padding: "16px",
            textAlign: "center",
            fontWeight: "bold"
          }}>
            {c.title}
          </div>
        )}
      />

      {/* Priority-based placement */}
      <h2>Example 2: Priority-Based Placement</h2>
      <p>High priority items (red) should get larger/better spots, medium (orange), low (gray)</p>
      <KaleidoGrid
        items={priorityCards}
        getId={(c) => c.id}
        getPriority={(c) => c.priority}
        rows={4}
        cols={4}
        gap={8}
        shapes={[[1, 1], [2, 1], [1, 2], [2, 2]]}
        seed="priority-demo"
        render={(c, gridStyle) => (
          <div style={{
            ...gridStyle,
            background: c.type === 'high' ? '#ff6b6b' : c.type === 'medium' ? '#ffa726' : '#e0e0e0',
            border: "2px solid #333",
            borderRadius: "6px",
            padding: "12px",
            textAlign: "center",
            color: c.type === 'low' ? '#666' : 'white',
            fontWeight: "bold"
          }}>
            {c.title}<br/>
            <small>Priority: {c.priority}</small>
          </div>
        )}
      />

      {/* Aspect ratio demonstration */}
      <h2>Example 3: Aspect Ratio Preferences</h2>
      <p>Wide (blue), Tall (green), Moderate (purple), Square (orange)</p>
      <KaleidoGrid
        items={aspectCards}
        getId={(c) => c.id}
        getAspect={(c) => c.aspect}
        rows={4}
        cols={6}
        gap={6}
        shapes={[[1, 1], [2, 1], [1, 2], [3, 1], [1, 3], [2, 2]]}
        seed="aspect-demo"
        render={(c, gridStyle) => (
          <div style={{
            ...gridStyle,
            background: c.aspectType === 'wide' ? '#4fc3f7' : 
                       c.aspectType === 'tall' ? '#66bb6a' : 
                       c.aspectType === 'moderate' ? '#ab47bc' : '#ffb74d',
            border: "1px solid #333",
            borderRadius: "4px",
            padding: "8px",
            textAlign: "center",
            color: "white",
            fontSize: "12px",
            fontWeight: "bold"
          }}>
            {c.title}<br/>
            <small>{c.aspectType}<br/>({c.aspect})</small>
          </div>
        )}
      />

      {/* Custom shapes */}
      <h2>Example 4: Custom Shape Definitions</h2>
      <p>Using custom shapes: [1,1], [3,1], [1,3], [2,2], [3,2]</p>
      <KaleidoGrid
        items={shapeCards}
        getId={(c) => c.id}
        getPriority={(c) => c.priority}
        rows={6}
        cols={6}
        gap={4}
        shapes={[[1, 1], [3, 1], [1, 3], [2, 2], [3, 2]]}
        seed="custom-shapes"
        render={(c, gridStyle) => (
          <div style={{
            ...gridStyle,
            background: `hsl(${(c.id * 137.5) % 360}, 60%, 75%)`,
            border: "1px solid #666",
            borderRadius: "4px",
            padding: "6px",
            textAlign: "center",
            fontSize: "11px",
            fontWeight: "bold",
            color: "#333"
          }}>
            {c.title}<br/>
            <small>P: {c.priority.toFixed(1)}</small>
          </div>
        )}
      />

      {/* maxRows/maxCols constraints */}
      <h2>Example 5: maxRows/maxCols Constraints</h2>
      <p>Limited to maxRows=2, maxCols=2 (no item can be larger than 2x2)</p>
      <KaleidoGrid
        items={smallCards}
        getId={(c) => c.id}
        getPriority={(c) => c.priority}
        rows={4}
        cols={4}
        gap={8}
        maxRows={2}
        maxCols={2}
        seed="constrained"
        render={(c, gridStyle) => (
          <div style={{
            ...gridStyle,
            background: "#e8f5e8",
            border: "2px solid #4caf50",
            borderRadius: "6px",
            padding: "12px",
            textAlign: "center",
            fontWeight: "bold"
          }}>
            {c.title}
          </div>
        )}
      />

      {/* Different gap sizes */}
      <h2>Example 6: Gap Variations</h2>
      
      <h3>No Gap (gap=0)</h3>
      <KaleidoGrid
        items={smallCards.slice(0, 6)}
        getId={(c) => c.id}
        rows={2}
        cols={3}
        gap={0}
        seed="no-gap"
        render={(c, gridStyle) => (
          <div style={{
            ...gridStyle,
            background: "#ffecb3",
            border: "1px solid #ffc107",
            padding: "8px",
            textAlign: "center",
            fontSize: "12px"
          }}>
            {c.title}
          </div>
        )}
      />

      <h3>Large Gap (gap=20)</h3>
      <KaleidoGrid
        items={smallCards.slice(0, 6)}
        getId={(c) => c.id}
        rows={2}
        cols={3}
        gap={20}
        seed="large-gap"
        render={(c, gridStyle) => (
          <div style={{
            ...gridStyle,
            background: "#f3e5f5",
            border: "2px solid #9c27b0",
            borderRadius: "8px",
            padding: "12px",
            textAlign: "center"
          }}>
            {c.title}
          </div>
        )}
      />

      {/* Seed demonstration */}
      <h2>Example 7: Deterministic Layouts with Different Seeds</h2>
      
      <h3>Seed: "layout-a"</h3>
      <KaleidoGrid
        items={priorityCards.slice(0, 12)}
        getId={(c) => c.id}
        getPriority={(c) => c.priority}
        rows={3}
        cols={4}
        gap={6}
        shapes={[[1, 1], [2, 1], [1, 2], [2, 2]]}
        seed="layout-a"
        render={(c, gridStyle) => (
          <div style={{
            ...gridStyle,
            background: "#e1f5fe",
            border: "1px solid #0288d1",
            borderRadius: "4px",
            padding: "8px",
            textAlign: "center",
            fontSize: "11px"
          }}>
            {c.title}
          </div>
        )}
      />

      <h3>Seed: "layout-b" (same items, different layout)</h3>
      <KaleidoGrid
        items={priorityCards.slice(0, 12)}
        getId={(c) => c.id}
        getPriority={(c) => c.priority}
        rows={3}
        cols={4}
        gap={6}
        shapes={[[1, 1], [2, 1], [1, 2], [2, 2]]}
        seed="layout-b"
        render={(c, gridStyle) => (
          <div style={{
            ...gridStyle,
            background: "#fff3e0",
            border: "1px solid #f57c00",
            borderRadius: "4px",
            padding: "8px",
            textAlign: "center",
            fontSize: "11px"
          }}>
            {c.title}
          </div>
        )}
      />

      {/* Auto-sizing demonstration */}
      <h2>Example 8: Auto-calculated Grid Size</h2>
      <p>No rows/cols specified - using defaults (8x8)</p>
      <KaleidoGrid
        items={mediumCards.slice(0, 20)}
        getId={(c) => c.id}
        getPriority={(c) => c.priority}
        gap={4}
        shapes={[[1, 1], [2, 1], [1, 2], [2, 2]]}
        seed="auto-size"
        render={(c, gridStyle) => (
          <div style={{
            ...gridStyle,
            background: "#fce4ec",
            border: "1px solid #e91e63",
            borderRadius: "4px",
            padding: "6px",
            textAlign: "center",
            fontSize: "10px"
          }}>
            {c.title}
          </div>
        )}
      />

      {/* Minimal example */}
      <h2>Example 9: Minimal Configuration</h2>
      <p>Only required props: items, getId, render</p>
      <KaleidoGrid
        items={smallCards.slice(0, 4)}
        getId={(c) => c.id}
        render={(c, gridStyle) => (
          <div style={{
            ...gridStyle,
            background: "#f5f5f5",
            border: "2px solid #333",
            borderRadius: "8px",
            padding: "16px",
            textAlign: "center",
            fontWeight: "bold"
          }}>
            {c.title}
          </div>
        )}
      />

      {/* Dense packing example */}
      <h2>Example 10: Dense Packing</h2>
      <p>Maximizing space usage with varied shapes</p>
      <KaleidoGrid
        items={mediumCards}
        getId={(c) => c.id}
        getPriority={(c) => c.priority}
        getAspect={(c) => c.aspect}
        cols={6}
        gap={8}
        shapes={[[1, 1], [2, 2], [2, 3], [3, 2]]}
        seed="medium"
        render={(c, gridStyle) => (
          <div style={{
            ...gridStyle,
            background: "#fff5f5",
            border: "1px solid #e53e3e",
            borderRadius: "6px",
            padding: "12px",
            textAlign: "center"
          }}>
            {c.title}
          </div>
        )}
      />

      {/* Large stress test */}
      <h2>Example 11: Stress Test (200 cards)</h2>
      <KaleidoGrid
        items={largeCards}
        getId={(c) => c.id}
        getPriority={(c) => c.priority}
        getAspect={(c) => c.aspect}
        rows={20}
        cols={20}
        gap={6}
        shapes={[[1, 1], [1, 2], [2, 2], [3, 2], [2, 3]]}
        seed="large"
        render={(c, gridStyle) => (
          <div style={{
            ...gridStyle,
            background: "#f7fafc",
            border: "1px solid #cbd5e0",
            borderRadius: "4px",
            padding: "8px",
            fontSize: "12px",
            textAlign: "center"
          }}>
            {c.title}
          </div>
        )}
      />

      {/* Colorful large grid */}
      <h2>Example 12: Colorful Large Grid (200 cards)</h2>
      <KaleidoGrid
        items={largeCards}
        getId={(c) => c.id}
        getPriority={(c) => c.priority}
        getAspect={(c) => c.aspect}
        rows={15}
        cols={15}
        gap={4}
        shapes={[[1, 1], [1, 2], [2, 2], [3, 2], [2, 3]]}
        seed="large-grid"
        render={(c, gridStyle) => (
          <div style={{
            ...gridStyle,
            background: `hsl(${(c.id * 137.5) % 360}, 70%, 90%)`,
            border: "1px solid #999",
            borderRadius: "4px",
            padding: "6px",
            fontSize: "10px",
            textAlign: "center",
            overflow: "hidden"
          }}>
            {c.title}
          </div>
        )}
      />

      <div style={{ marginTop: "40px", padding: "20px", background: "#f8f9fa", borderRadius: "8px" }}>
        <h2>API Summary</h2>
        <p>This showcase demonstrates all KaleidoGrid props:</p>
        <ul>
          <li><strong>items</strong>: Array of data to display</li>
          <li><strong>getId</strong>: Function to extract unique ID from each item</li>
          <li><strong>getPriority</strong>: Optional function for item priority (affects placement)</li>
          <li><strong>getAspect</strong>: Optional function for aspect ratio preference</li>
          <li><strong>rows/cols</strong>: Grid dimensions (default: 8x8)</li>
          <li><strong>gap</strong>: Space between items in pixels (default: 8)</li>
          <li><strong>maxRows/maxCols</strong>: Maximum size constraints for individual items</li>
          <li><strong>shapes</strong>: Custom shape definitions as [width, height] tuples</li>
          <li><strong>seed</strong>: String for deterministic layout generation</li>
          <li><strong>render</strong>: Function to render each item with grid positioning</li>
        </ul>
      </div>
    </div>
  );
}

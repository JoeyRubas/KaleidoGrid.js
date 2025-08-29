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

  return (
    <div style={{ padding: "20px" }}>
      <h2>Example 1: Small Grid (9 cards)</h2>
      <KaleidoGrid
        items={smallCards}
        getId={(c) => c.id}
        getPriority={(c) => c.priority}
        getAspect={(c) => c.aspect}
        cols={3}
        gap={12}
        shapes={[[1, 1], [1, 2], [2, 2]]}
        breakpoints={{ 0: { cols: 2 }, 768: { cols: 3 } }}
        seed="small"
        render={(c) => <div>{c.title}</div>}
      />

      <h2>Example 2: Medium Grid (36 cards)</h2>
      <KaleidoGrid
        items={mediumCards}
        getId={(c) => c.id}
        getPriority={(c) => c.priority}
        getAspect={(c) => c.aspect}
        cols={6}
        gap={8}
        shapes={[[1, 1], [2, 2], [2, 3], [3, 2]]}
        breakpoints={{ 0: { cols: 2 }, 768: { cols: 4 }, 1200: { cols: 6 } }}
        seed="medium"
        render={(c) => <div>{c.title}</div>}
      />

      <h2>Example 3: Stress Test (200 cards)</h2>
      <KaleidoGrid
        items={largeCards}
        getId={(c) => c.id}
        getPriority={(c) => c.priority}
        getAspect={(c) => c.aspect}
        rows={20}
        cols={20}
        gap={6}
        shapes={[[1, 1], [1, 2], [2, 2], [3, 2], [2, 3]]}
        breakpoints={{ 0: { cols: 3 }, 768: { cols: 6 }, 1400: { cols: 12 } }}
        seed="large"
        render={(c) => <div>{c.title}</div>}
      />

      <h2>Example 4: Custom Render (9 cards, styled)</h2>
      <KaleidoGrid
        items={smallCards}
        getId={(c) => c.id}
        render={(c) => (
          <div
            style={{
              background: "#eee",
              borderRadius: "8px",
              padding: "20px",
              textAlign: "center",
              fontWeight: "bold",
            }}
          >
            {c.title}
          </div>
        )}
      />

      <h2>Example 5: Stress Test (1000 cards)</h2>
      <KaleidoGrid
        items={largeCards}
        getId={(c) => c.id}
        getPriority={(c) => c.priority}
        getAspect={(c) => c.aspect}
        rows={35}
        cols={35}
        gap={6}
        shapes={[[1, 1], [1, 2], [2, 2], [3, 2], [2, 3]]}
        breakpoints={{ 0: { cols: 3 }, 768: { cols: 6 }, 1400: { cols: 12 } }}
        seed="large"
        render={(c) => <div>{c.title}</div>}
      />
    </div>
  );
}

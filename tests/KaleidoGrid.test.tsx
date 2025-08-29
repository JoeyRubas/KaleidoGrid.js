import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import KaleidoGrid from "../src/index";
import "@testing-library/jest-dom";

const items = [
  { id: "1", title: "Card A" },
  { id: "2", title: "Card B" },
];

describe("KaleidoGrid", () => {
  it("renders items", () => {
    render(
      <KaleidoGrid
        items={items}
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
        items={items}
        getId={(c) => c.id}
        render={(c) => <div>{c.title}</div>}
        gap={20}
      />
    );
    expect(container.firstChild).toHaveStyle("gap: 20px");
  });

  it("uses default cols when not provided", () => {
    const { container } = render(
      <KaleidoGrid items={items} getId={(c) => c.id} render={(c) => <div>{c.title}</div>} />
    );
    expect(container.firstChild).toHaveStyle("grid-template-columns: repeat(4, 1fr)");
  });
});

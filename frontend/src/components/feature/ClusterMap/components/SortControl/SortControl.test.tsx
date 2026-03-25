import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import SortControl from "./SortControl";

describe("SortControl", () => {
  it("renders all sort field options", () => {
    render(<SortControl sortState={{ field: "date", direction: "asc" }} onSortChange={vi.fn()} />);

    expect(screen.getByRole("option", { name: "Date" })).toBeInTheDocument();
    expect(screen.getByRole("option", { name: "Category" })).toBeInTheDocument();
    expect(screen.getByRole("option", { name: "Status" })).toBeInTheDocument();
    expect(screen.getByRole("option", { name: "Borough" })).toBeInTheDocument();
  });

  it("calls onSortChange when field is changed", () => {
    const onSortChange = vi.fn();
    render(
      <SortControl sortState={{ field: "date", direction: "asc" }} onSortChange={onSortChange} />
    );

    fireEvent.change(screen.getByLabelText("Sort by:"), {
      target: { value: "status" },
    });

    expect(onSortChange).toHaveBeenCalledWith("status", "asc");
  });

  it("toggles from asc to desc", () => {
    const onSortChange = vi.fn();
    render(
      <SortControl sortState={{ field: "borough", direction: "asc" }} onSortChange={onSortChange} />
    );

    fireEvent.click(screen.getByRole("button", { name: "↑" }));

    expect(onSortChange).toHaveBeenCalledWith("borough", "desc");
    expect(screen.getByTitle("Sort ascending")).toBeInTheDocument();
  });

  it("toggles from desc to asc", () => {
    const onSortChange = vi.fn();
    render(
      <SortControl
        sortState={{ field: "borough", direction: "desc" }}
        onSortChange={onSortChange}
      />
    );

    fireEvent.click(screen.getByRole("button", { name: "↓" }));

    expect(onSortChange).toHaveBeenCalledWith("borough", "asc");
    expect(screen.getByTitle("Sort descending")).toBeInTheDocument();
  });
});

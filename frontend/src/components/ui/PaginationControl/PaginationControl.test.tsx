import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import PaginationControl from "./PaginationControl";

describe("PaginationControl", () => {
  it("disables prev button on page 0", () => {
    render(
      <PaginationControl
        currentPage={0}
        totalPages={5}
        pageSize={10}
        onPageChange={vi.fn()}
        onPageSizeChange={vi.fn()}
      />
    );

    expect(screen.getByRole("button", { name: "Previous" })).toBeDisabled();
  });

  it("disables next button on the last page", () => {
    render(
      <PaginationControl
        currentPage={4}
        totalPages={5}
        pageSize={10}
        onPageChange={vi.fn()}
        onPageSizeChange={vi.fn()}
      />
    );

    expect(screen.getByRole("button", { name: "Next" })).toBeDisabled();
  });

  it("displays current page number", () => {
    render(
      <PaginationControl
        currentPage={2}
        totalPages={5}
        pageSize={10}
        onPageChange={vi.fn()}
        onPageSizeChange={vi.fn()}
      />
    );

    expect(screen.getByText("Page 3 of 5")).toBeInTheDocument();
  });

  it("calls onPageSizeChange when page size changes", async () => {
    const onPageSizeChange = vi.fn();

    render(
      <PaginationControl
        currentPage={0}
        totalPages={5}
        pageSize={10}
        onPageChange={vi.fn()}
        onPageSizeChange={onPageSizeChange}
      />
    );

    await userEvent.selectOptions(screen.getByRole("combobox", { name: "Page size" }), "25");

    expect(onPageSizeChange).toHaveBeenCalledWith(25);
  });

  it("is fully controlled (does not change displayed page without new props)", async () => {
    const onPageChange = vi.fn();

    render(
      <PaginationControl
        currentPage={0}
        totalPages={5}
        pageSize={10}
        onPageChange={onPageChange}
        onPageSizeChange={vi.fn()}
      />
    );

    await userEvent.click(screen.getByRole("button", { name: "Next" }));

    expect(onPageChange).toHaveBeenCalledWith(1);
    expect(screen.getByText("Page 1 of 5")).toBeInTheDocument();
  });
});

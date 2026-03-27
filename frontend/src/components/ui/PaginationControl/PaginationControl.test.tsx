import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import PaginationControl from "./PaginationControl";
import {
  TEST_CURRENT_PAGE_FIRST,
  TEST_CURRENT_PAGE_LAST,
  TEST_CURRENT_PAGE_MIDDLE,
  TEST_NEXT_PAGE,
  TEST_PAGE_SIZE,
  TEST_TOTAL_PAGES,
  TEST_UPDATED_PAGE_SIZE,
} from "./constants";

describe("PaginationControl", () => {
  it("disables prev button on page 0", () => {
    render(
      <PaginationControl
        currentPage={TEST_CURRENT_PAGE_FIRST}
        totalPages={TEST_TOTAL_PAGES}
        pageSize={TEST_PAGE_SIZE}
        onPageChange={vi.fn()}
        onPageSizeChange={vi.fn()}
      />
    );

    expect(screen.getByRole("button", { name: "Previous" })).toBeDisabled();
  });

  it("disables next button on the last page", () => {
    render(
      <PaginationControl
        currentPage={TEST_CURRENT_PAGE_LAST}
        totalPages={TEST_TOTAL_PAGES}
        pageSize={TEST_PAGE_SIZE}
        onPageChange={vi.fn()}
        onPageSizeChange={vi.fn()}
      />
    );

    expect(screen.getByRole("button", { name: "Next" })).toBeDisabled();
  });

  it("displays current page number", () => {
    render(
      <PaginationControl
        currentPage={TEST_CURRENT_PAGE_MIDDLE}
        totalPages={TEST_TOTAL_PAGES}
        pageSize={TEST_PAGE_SIZE}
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
        currentPage={TEST_CURRENT_PAGE_FIRST}
        totalPages={TEST_TOTAL_PAGES}
        pageSize={TEST_PAGE_SIZE}
        onPageChange={vi.fn()}
        onPageSizeChange={onPageSizeChange}
      />
    );

    await userEvent.selectOptions(
      screen.getByRole("combobox", { name: "Page size" }),
      String(TEST_UPDATED_PAGE_SIZE)
    );

    expect(onPageSizeChange).toHaveBeenCalledWith(TEST_UPDATED_PAGE_SIZE);
  });

  it("is fully controlled (does not change displayed page without new props)", async () => {
    const onPageChange = vi.fn();

    render(
      <PaginationControl
        currentPage={TEST_CURRENT_PAGE_FIRST}
        totalPages={TEST_TOTAL_PAGES}
        pageSize={TEST_PAGE_SIZE}
        onPageChange={onPageChange}
        onPageSizeChange={vi.fn()}
      />
    );

    await userEvent.click(screen.getByRole("button", { name: "Next" }));

    expect(onPageChange).toHaveBeenCalledWith(TEST_NEXT_PAGE);
    expect(screen.getByText("Page 1 of 5")).toBeInTheDocument();
  });

  it("shows N/A when there are no pages", () => {
    render(
      <PaginationControl
        currentPage={TEST_CURRENT_PAGE_FIRST}
        totalPages={0}
        pageSize={TEST_PAGE_SIZE}
        onPageChange={vi.fn()}
        onPageSizeChange={vi.fn()}
      />
    );

    expect(screen.getByText("N/A")).toBeInTheDocument();
  });
});

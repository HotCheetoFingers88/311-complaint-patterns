import type { ChangeEvent } from "react";
import { DEFAULT_PAGE_SIZE_OPTIONS } from "./constants";
import type { PaginationControlProps } from "./types";

const PaginationControl = ({
  currentPage,
  totalPages,
  pageSize,
  onPageChange,
  onPageSizeChange,
  pageSizeOptions = DEFAULT_PAGE_SIZE_OPTIONS,
}: PaginationControlProps) => {
  const isPrevDisabled = currentPage <= 0;
  const isNextDisabled = totalPages <= 0 || currentPage >= totalPages - 1;

  const handlePrev = () => {
    if (isPrevDisabled) return;
    onPageChange(currentPage - 1);
  };

  const handleNext = () => {
    if (isNextDisabled) return;
    onPageChange(currentPage + 1);
  };

  const handlePageSizeChange = (event: ChangeEvent<HTMLSelectElement>) => {
    onPageSizeChange(Number(event.target.value));
  };

  return (
    <div className="flex items-center gap-3" data-testid="pagination-control">
      <button
        type="button"
        onClick={handlePrev}
        disabled={isPrevDisabled}
        className="rounded border border-slate-300 px-2 py-1 text-xs text-slate-700 disabled:opacity-50"
      >
        Previous
      </button>

      <span aria-live="polite">
        Page {Math.max(0, currentPage) + 1} of {Math.max(0, totalPages)}
      </span>

      <button
        type="button"
        onClick={handleNext}
        disabled={isNextDisabled}
        className="rounded border border-slate-300 px-2 py-1 text-xs text-slate-700 disabled:opacity-50"
      >
        Next
      </button>

      <label htmlFor="pagination-page-size" className="sr-only">
        Page size
      </label>
      <select
        id="pagination-page-size"
        value={pageSize}
        onChange={handlePageSizeChange}
        aria-label="Page size"
        className="rounded border border-slate-300 px-2 py-1 text-xs"
      >
        {pageSizeOptions.map((sizeOption) => (
          <option key={sizeOption} value={sizeOption}>
            {sizeOption}
          </option>
        ))}
      </select>
    </div>
  );
};

export default PaginationControl;

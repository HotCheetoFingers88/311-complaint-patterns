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
    <div
      className="flex flex-wrap items-center justify-center gap-3 rounded-lg border border-slate-200/70 bg-white/70 px-3 py-2 text-slate-700 shadow-sm backdrop-blur-sm"
      data-testid="pagination-control"
    >
      <button
        type="button"
        onClick={handlePrev}
        disabled={isPrevDisabled}
        className="rounded-md border border-slate-300 bg-white px-2 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
      >
        Previous
      </button>

      {totalPages > 0 ? (
        <span aria-live="polite" className="text-xs font-semibold">
          Page {currentPage + 1} of {totalPages}
        </span>
      ) : (
        <span aria-live="polite" className="text-xs font-semibold text-slate-500">
          N/A
        </span>
      )}

      <button
        type="button"
        onClick={handleNext}
        disabled={isNextDisabled}
        className="rounded-md border border-slate-300 bg-white px-2 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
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
        className="rounded-md border border-slate-300 bg-white px-2 py-1 text-xs"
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

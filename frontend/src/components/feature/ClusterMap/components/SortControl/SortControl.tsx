/**
 * SortControl Component
 * 
 * Allows users to select a complaint field to sort by and toggle sort direction.
 * Emits sort changes through the onSortChange callback to parent component.
 * 
 * Features:
 * - Dropdown to select sort field (date, category, status, borough)
 * - Toggle button for sort direction (asc/desc) with directional arrows
 * - Compact, integrated design for list panel header
 */

import type { ChangeEvent } from "react";
import type { SortControlProps, SortField, SortDirection } from "./types";
import "./SortControl.css";

// Available sort field options with human-readable labels
const SORT_FIELDS: { label: string; value: SortField }[] = [
  { label: "Date", value: "date" },
  { label: "Category", value: "category" },
  { label: "Status", value: "status" },
  { label: "Borough", value: "borough" },
];

/**
 * Renders an interactive sort control with field selector and direction toggle
 */
const SortControl = ({ sortState, onSortChange }: SortControlProps) => {
  /**
   * Handle sort field selection change
   * Keeps the current sort direction but changes the field
   */
  const handleFieldChange = (e: ChangeEvent<HTMLSelectElement>) => {
    onSortChange(e.target.value as SortField, sortState.direction);
  };

  /**
   * Toggle sort direction between asc and desc
   * Keeps the current field but reverses the direction
   */
  const handleDirectionToggle = () => {
    const newDirection: SortDirection = sortState.direction === "asc" ? "desc" : "asc";
    onSortChange(sortState.field, newDirection);
  };

  // Visual indicator for sort direction
  const directionIcon = sortState.direction === "asc" ? "↑" : "↓";

  return (
    <div className="sort-control">
      <label className="sort-control__label" htmlFor="sort-field">
        Sort by:
      </label>
      <select
        id="sort-field"
        className="sort-control__select"
        value={sortState.field}
        onChange={handleFieldChange}
      >
        {SORT_FIELDS.map((f) => (
          <option key={f.value} value={f.value}>
            {f.label}
          </option>
        ))}
      </select>
      <button
        className="sort-control__direction-btn"
        onClick={handleDirectionToggle}
        type="button"
        title={`Sort ${sortState.direction === "asc" ? "ascending" : "descending"}`}
      >
        {directionIcon}
      </button>
    </div>
  );
};

export default SortControl;

/**
 * ComplaintListPanel Component
 *
 * Displays a paginated list of complaints with sorting capabilities.
 * Features:
 * - Integrated SortControl for user-driven sorting
 * - Client-side pagination (10 items per page)
 * - Sorting by date, category, status, or borough
 * - Responsive layout with smooth interactions
 * - Visual indicators for sort state and page numbers
 *
 * This component reads from cached points provided by the parent ClusterMap
 * and does not make independent API calls.
 */

import { useState, useMemo } from "react";
import type { GeoPoint } from "@/types";
import { SortControl } from "../SortControl";
import type { SortState, SortField, SortDirection } from "../SortControl";
import "./ComplaintListPanel.css";

export interface ComplaintListPanelProps {
  points: GeoPoint[];
  onSortChange: (field: SortField, direction: SortDirection) => void;
  sortState: SortState;
}

// Number of complaints displayed per page
const ITEMS_PER_PAGE = 10;

/**
 * Sorts complaints based on the provided sort state
 * Supports sorting by: date (newest/oldest), category, status, and borough
 * @param points - Array of complaint points to sort
 * @param sortState - Current sort field and direction
 * @returns Sorted array of complaint points
 */
const sortComplaints = (points: GeoPoint[], sortState: SortState): GeoPoint[] => {
  const sorted = [...points];
  const { field, direction } = sortState;

  sorted.sort((a, b) => {
    let aVal: string | number = "";
    let bVal: string | number = "";

    switch (field) {
      case "date":
        aVal = new Date(a.createdDate).getTime();
        bVal = new Date(b.createdDate).getTime();
        break;
      case "category":
        aVal = a.complaintType;
        bVal = b.complaintType;
        break;
      case "status":
        aVal = a.status;
        bVal = b.status;
        break;
      case "borough":
        aVal = a.borough;
        bVal = b.borough;
        break;
    }

    if (typeof aVal === "number" && typeof bVal === "number") {
      return direction === "asc" ? aVal - bVal : bVal - aVal;
    }

    const aStr = String(aVal).toLowerCase();
    const bStr = String(bVal).toLowerCase();
    return direction === "asc" ? aStr.localeCompare(bStr) : bStr.localeCompare(aStr);
  });

  return sorted;
};

/**
 * Renders a paginated list of complaints with integrated sorting
 */
const ComplaintListPanel = ({ points, onSortChange, sortState }: ComplaintListPanelProps) => {
  // Current page for pagination
  const [currentPage, setCurrentPage] = useState(1);

  // Memoized sorted points to avoid unnecessary re-sorting
  const sortedPoints = useMemo(() => sortComplaints(points, sortState), [points, sortState]);

  // Calculate pagination values
  const totalPages = Math.ceil(sortedPoints.length / ITEMS_PER_PAGE);
  const startIdx = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIdx = startIdx + ITEMS_PER_PAGE;
  const currentPoints = sortedPoints.slice(startIdx, endIdx);

  /**
   * Navigate to previous page
   */
  const handlePrevious = () => {
    setCurrentPage((prev) => Math.max(1, prev - 1));
  };

  /**
   * Navigate to next page
   */
  const handleNext = () => {
    setCurrentPage((prev) => Math.min(totalPages, prev + 1));
  };

  /**
   * Handle sort changes and reset to first page
   */
  const handleSortChange = (field: SortField, direction: SortDirection) => {
    setCurrentPage(1); // Reset to page 1 when sort changes
    onSortChange(field, direction);
  };

  return (
    <div className="complaint-list-panel">
      <div className="complaint-list-panel__header">
        <h3 className="complaint-list-panel__title">Complaints</h3>
        <span className="complaint-list-panel__count">
          {sortedPoints.length > 0
            ? `${startIdx + 1}-${Math.min(endIdx, sortedPoints.length)} of ${sortedPoints.length}`
            : "0 complaints"}
        </span>
      </div>

      <SortControl sortState={sortState} onSortChange={handleSortChange} />

      <div className="complaint-list-panel__list">
        {currentPoints.length > 0 ? (
          <ul className="complaint-list-panel__items">
            {currentPoints.map((complaint, idx) => (
              <li key={complaint.uniqueKey || idx} className="complaint-list-panel__item">
                <div className="complaint-list-panel__item-header">
                  <span className="complaint-list-panel__item-type">{complaint.complaintType}</span>
                  <span className="complaint-list-panel__item-status">{complaint.status}</span>
                </div>
                <div className="complaint-list-panel__item-body">
                  <p className="complaint-list-panel__item-borough">Borough: {complaint.borough}</p>
                  <p className="complaint-list-panel__item-date">
                    Date: {new Date(complaint.createdDate).toLocaleDateString()}
                  </p>
                  <p className="complaint-list-panel__item-agency">Agency: {complaint.agency}</p>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <div className="complaint-list-panel__empty">No complaints to display</div>
        )}
      </div>

      {totalPages > 1 && (
        <div className="complaint-list-panel__pagination">
          <button
            className="complaint-list-panel__pagination-btn"
            onClick={handlePrevious}
            disabled={currentPage === 1}
          >
            Previous
          </button>
          <span className="complaint-list-panel__pagination-info">
            Page {currentPage} of {totalPages}
          </span>
          <button
            className="complaint-list-panel__pagination-btn"
            onClick={handleNext}
            disabled={currentPage === totalPages}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default ComplaintListPanel;

/**
 * Sort field options for complaints
 * - 'date': Sort by creation date
 * - 'category': Sort by complaint type
 * - 'status': Sort by complaint status
 * - 'borough': Sort by borough location
 */
export type SortField = "date" | "category" | "status" | "borough";

/**
 * Sort direction
 * - 'asc': Ascending order
 * - 'desc': Descending order
 */
export type SortDirection = "asc" | "desc";

/**
 * Current sorting state for the complaint list
 * Tracks which field is being sorted and in what direction
 */
export interface SortState {
  field: SortField;
  direction: SortDirection;
}

/**
 * Props for SortControl component
 * Receives current sort state and callbacks for sort changes
 */
export interface SortControlProps {
  sortState: SortState;
  onSortChange: (field: SortField, direction: SortDirection) => void;
}

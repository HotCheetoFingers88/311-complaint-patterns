import type { Borough, ComplaintType, Status } from "@/types/api";
import type { GeoPoint } from "@/types/geopoints";

import type { FeatureGroup, LatLng, LeafletMouseEvent } from "leaflet";

export interface MapControllerCallbacks {
  onLoadingChange: (loading: boolean) => void;
  onEmptyChange: (isEmpty: boolean) => void;
  onZoomChange: (zoom: number) => void;
  onViewChange?: (atDefault: boolean) => void;
  /**
   * Callback when points are loaded or filtered
   * @param total - Total complaint count for current filters
   * @param filtered - Filtered complaint count
   * @param points - Array of GeoPoint objects to cache for list display
   */
  onPointsChange?: (total: number, filtered: number, points: GeoPoint[]) => void;
  onViewportCountChange?: (count: number) => void;
  getColourByStatus: () => boolean;
  getPanOnMarker: () => boolean;
  getPanOnCluster: () => boolean;
}

export type SortBy = "createdDate" | "complaintType" | "status" | "borough";

export type SortDir = "asc" | "desc";

export type FilterParams = {
  borough?: Borough;
  complaintType?: ComplaintType;
  status?: Status;
  dateFrom?: string;
  dateTo?: string;
  // Backend sort key passed to /api/complaints/geopoints.
  sortBy?: SortBy;
  // Backend sort direction passed to /api/complaints/geopoints.
  sortDir?: SortDir;
};

export interface FGLayer {
  _featureGroup: FeatureGroup;
}

export interface ClusterLayer {
  getChildCount(): number;
  getLatLng(): LatLng;
  spiderfy(): void;
}

export interface ClusterMouseEvent extends LeafletMouseEvent {
  propagatedFrom: ClusterLayer;
}

export type DebouncedFn<T extends (...args: Parameters<T>) => void> = T & {
  cancel(): void;
};

export type IntervalTimer = ReturnType<typeof setInterval>;
export type TimeoutTimer = ReturnType<typeof setTimeout>;

export type LeafletContainer = HTMLElement & { _leaflet_id?: number };

export type AnyVoidFn = (...args: unknown[]) => void;

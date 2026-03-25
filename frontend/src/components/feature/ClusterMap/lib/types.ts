import type { Borough, ComplaintType, Status } from "@/types/api";
import type { GeoPoint } from "@/types/geopoints";

import type { FeatureGroup, LatLng, LeafletMouseEvent } from "leaflet";

export interface MapControllerCallbacks {
  onLoadingChange: (loading: boolean) => void;\n  onEmptyChange: (isEmpty: boolean) => void;\n  onZoomChange: (zoom: number) => void;\n  onViewChange?: (atDefault: boolean) => void;\n  /**\n   * Callback when points are loaded or filtered\n   * @param total - Total complaint count for current filters\n   * @param filtered - Filtered complaint count\n   * @param points - Array of GeoPoint objects to cache for list display\n   */
  onPointsChange?: (total: number, filtered: number, points: GeoPoint[]) => void;
  onViewportCountChange?: (count: number) => void;
  getColourByStatus: () => boolean;
  getPanOnMarker: () => boolean;
  getPanOnCluster: () => boolean;
}

export type FilterParams = {
  borough?: Borough;
  complaintType?: ComplaintType;
  status?: Status;
  dateFrom?: string;
  dateTo?: string;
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

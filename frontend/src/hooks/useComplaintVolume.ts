import { useState, useEffect } from "react";
import type { ComplaintVolumeDto } from "./types";

const VOLUME_BY_TYPE_URL = "/api/complaints/volume-by-type";

interface UseComplaintVolumeResult {
  data: ComplaintVolumeDto[];
  isLoading: boolean;
  isError: boolean;
}

export const useComplaintVolume = (complaintType: string | undefined): UseComplaintVolumeResult => {
  const [data, setData] = useState<ComplaintVolumeDto[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isError, setIsError] = useState<boolean>(false);

  useEffect(() => {
    let cancelled = false;

    const fetchData = async (): Promise<void> => {
      setIsLoading(true);
      setIsError(false);

      try {
        const url = complaintType
          ? `${VOLUME_BY_TYPE_URL}?complaintType=${encodeURIComponent(complaintType)}`
          : VOLUME_BY_TYPE_URL;

        const res = await fetch(url);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        const json: ComplaintVolumeDto[] = await res.json();
        if (!cancelled) setData(json);
      } catch {
        if (!cancelled) setIsError(true);
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    };

    fetchData();

    return () => {
      cancelled = true;
    };
  }, [complaintType]);

  return { data, isLoading, isError };
};

import { describe, it, expect } from "vitest";
import { renderHook, waitFor } from "@testing-library/react";
import { http, HttpResponse } from "msw";
import { server, mock, ENDPOINTS as E, FIXTURES as F } from "@/mocks";

const SAMPLE_TYPE = "Noise - Residential";

import { useComplaintVolume } from "./useComplaintVolume";

describe("useComplaintVolume", () => {
  it("fetches volume data on mount", async () => {
    mock.complaintVolume.loaded();
    const { result } = renderHook(() => useComplaintVolume(undefined));

    await waitFor(() => expect(result.current.isLoading).toBe(false));

    expect(result.current.data).toEqual(F.complaintVolume.ok);
    expect(result.current.isError).toBe(false);
  });

  it("volume data matches ComplaintVolumeDto format", async () => {
    mock.complaintVolume.loaded();
    const { result } = renderHook(() => useComplaintVolume(undefined));

    await waitFor(() => expect(result.current.isLoading).toBe(false));

    expect(result.current.data?.[0]).toEqual({
      period: expect.any(String),
      complaintType: expect.any(String),
      count: expect.any(Number),
    });
  });

  it("includes complaintType query param when filter is active", async () => {
    let capturedUrl = "";

    server.use(
      http.get(E.volumeByType, ({ request }) => {
        capturedUrl = request.url;
        return HttpResponse.json(F.complaintVolume.single);
      })
    );

    const { result } = renderHook(() => useComplaintVolume(SAMPLE_TYPE));

    await waitFor(() => expect(result.current.isLoading).toBe(false));
    expect(result.current.data).toEqual(F.complaintVolume.single);

    expect(capturedUrl).toContain(`complaintType=${encodeURIComponent(SAMPLE_TYPE)}`);
  });

  it("omits complaintType param when no filter is set", async () => {
    let capturedUrl = "";

    server.use(
      http.get(E.volumeByType, ({ request }) => {
        capturedUrl = request.url;
        return HttpResponse.json(F.complaintVolume.ok);
      })
    );

    const { result } = renderHook(() => useComplaintVolume(undefined));

    await waitFor(() => expect(result.current.isLoading).toBe(false));

    expect(capturedUrl).not.toContain("complaintType=");
  });

  it("returns empty data when API response with empty", async () => {
    mock.complaintVolume.empty();

    const { result } = renderHook(() => useComplaintVolume(undefined));

    await waitFor(() => expect(result.current.isLoading).toBe(false));

    expect(result.current.data).toEqual(F.complaintVolume.empty);
    expect(result.current.isError).toBe(false);
  });

  it("shows loading state while fetching", () => {
    mock.complaintVolume.loading();

    const { result } = renderHook(() => useComplaintVolume(undefined));

    expect(result.current.isLoading).toBe(true);
    expect(result.current.data).toEqual([]);
  });

  it("shows error state when request fails", async () => {
    mock.complaintVolume.failure();

    const { result } = renderHook(() => useComplaintVolume(undefined));

    await waitFor(() => expect(result.current.isLoading).toBe(false));

    expect(result.current.isError).toBe(true);
    expect(result.current.data).toEqual([]);
  });

  it("shows error state on network failure", async () => {
    mock.complaintVolume.offline();

    const { result } = renderHook(() => useComplaintVolume(undefined));

    await waitFor(() => expect(result.current.isLoading).toBe(false));

    expect(result.current.isError).toBe(true);
  });

  it("refetches when complaintType changes", async () => {
    mock.complaintVolume.loaded();
    const { result, rerender } = renderHook(
      ({ complaintType }) => useComplaintVolume(complaintType),
      { initialProps: { complaintType: undefined as string | undefined } }
    );

    await waitFor(() => expect(result.current.isLoading).toBe(false));
    expect(result.current.data).toEqual(F.complaintVolume.ok);

    mock.complaintVolume.loaded(F.complaintVolume.single);
    rerender({ complaintType: SAMPLE_TYPE });

    await waitFor(() => expect(result.current.data).toEqual(F.complaintVolume.single));
  });
});

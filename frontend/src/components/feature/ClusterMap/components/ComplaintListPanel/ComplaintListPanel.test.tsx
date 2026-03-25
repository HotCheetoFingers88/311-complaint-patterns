import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import ComplaintListPanel from "./ComplaintListPanel";
import type { GeoPoint } from "@/types";
import type { SortState } from "../SortControl";

const createPoint = (index: number, overrides: Partial<GeoPoint> = {}): GeoPoint => ({
  uniqueKey: `point-${index}`,
  latitude: 40.7 + index * 0.001,
  longitude: -74.0 - index * 0.001,
  createdDate: `2024-01-${String((index % 28) + 1).padStart(2, "0")}T00:00:00.000Z`,
  complaintType: "Noise - Residential",
  borough: "MANHATTAN",
  status: "Open",
  agency: "NYPD",
  ...overrides,
});

const renderPanel = (points: GeoPoint[], sortState: SortState) => {
  return render(
    <ComplaintListPanel points={points} sortState={sortState} onSortChange={vi.fn()} />
  );
};

describe("ComplaintListPanel", () => {
  it("shows empty state when there are no points", () => {
    renderPanel([], { field: "date", direction: "asc" });

    expect(screen.getByText("No complaints to display")).toBeInTheDocument();
    expect(screen.getByText("0 complaints")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Next" })).not.toBeInTheDocument();
  });

  it("paginates results and disables controls at boundaries", () => {
    const points = Array.from({ length: 12 }, (_, index) => createPoint(index));
    renderPanel(points, { field: "date", direction: "asc" });

    expect(screen.getByText("1-10 of 12")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Previous" })).toBeDisabled();

    fireEvent.click(screen.getByRole("button", { name: "Next" }));

    expect(screen.getByText("11-12 of 12")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Next" })).toBeDisabled();

    fireEvent.click(screen.getByRole("button", { name: "Previous" }));
    expect(screen.getByText("1-10 of 12")).toBeInTheDocument();
  });

  it("sorts by date in descending order", () => {
    const points = [
      createPoint(1, {
        uniqueKey: "older",
        complaintType: "Illegal Parking",
        createdDate: "2024-01-01T00:00:00.000Z",
      }),
      createPoint(2, {
        uniqueKey: "newer",
        complaintType: "Heat/Hot Water",
        createdDate: "2024-02-01T00:00:00.000Z",
      }),
    ];

    renderPanel(points, { field: "date", direction: "desc" });

    const items = screen.getAllByRole("listitem");
    expect(items[0]).toHaveTextContent("Heat/Hot Water");
    expect(items[1]).toHaveTextContent("Illegal Parking");
  });

  it("sorts by category in ascending order", () => {
    const points = [
      createPoint(1, { complaintType: "Water System" }),
      createPoint(2, { complaintType: "Air Quality" }),
    ];

    renderPanel(points, { field: "category", direction: "asc" });

    const items = screen.getAllByRole("listitem");
    expect(items[0]).toHaveTextContent("Air Quality");
    expect(items[1]).toHaveTextContent("Water System");
  });

  it("sorts by status in ascending order", () => {
    const points = [createPoint(1, { status: "Pending" }), createPoint(2, { status: "Assigned" })];

    renderPanel(points, { field: "status", direction: "asc" });

    const items = screen.getAllByRole("listitem");
    expect(items[0]).toHaveTextContent("Assigned");
    expect(items[1]).toHaveTextContent("Pending");
  });

  it("sorts by borough in descending order", () => {
    const points = [createPoint(1, { borough: "BRONX" }), createPoint(2, { borough: "QUEENS" })];

    renderPanel(points, { field: "borough", direction: "desc" });

    const items = screen.getAllByRole("listitem");
    expect(items[0]).toHaveTextContent("Borough: QUEENS");
    expect(items[1]).toHaveTextContent("Borough: BRONX");
  });

  it("renders agency as plain text", () => {
    renderPanel([createPoint(1, { agency: "HPD" })], {
      field: "date",
      direction: "asc",
    });

    expect(screen.getByText("Agency: HPD")).toBeInTheDocument();
  });

  it("falls back to index when uniqueKey is empty", () => {
    const points = [
      createPoint(1, { uniqueKey: "", complaintType: "Illegal Parking" }),
      createPoint(2, { uniqueKey: "", complaintType: "Street Condition" }),
    ];

    renderPanel(points, { field: "category", direction: "asc" });

    expect(screen.getByText("Illegal Parking")).toBeInTheDocument();
    expect(screen.getByText("Street Condition")).toBeInTheDocument();
  });
});

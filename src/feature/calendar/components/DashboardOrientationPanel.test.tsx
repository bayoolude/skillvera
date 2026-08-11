import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { MemoryRouter } from "react-router-dom";
import type { OrientationSlot } from "../orientation-api";
import { DashboardOrientationPanel } from "./DashboardOrientationPanel";

afterEach(cleanup);

const booking: OrientationSlot = {
  id: "2026-09-12",
  date: "2026-09-12",
  startsAt: "2026-09-12T16:00:00.000Z",
  day: "Saturday",
  month: "Sep",
  dayNumber: "12",
  fullDate: "Saturday, 12 September 2026",
  time: "5:00 PM WAT",
  timeZone: "Africa/Lagos",
  durationMinutes: 60,
  capacity: 15,
  reserved: 8,
  placesLeft: 7,
  isBookedByCurrentUser: true,
};

describe("DashboardOrientationPanel", () => {
  it("replaces the scheduling prompt with the confirmed booking", () => {
    render(
      <MemoryRouter>
        <DashboardOrientationPanel
          booking={booking}
          email="ada@example.com"
          hasError={false}
          isLoading={false}
        />
      </MemoryRouter>,
    );

    expect(screen.queryByText("Choose an orientation time")).toBeNull();
    expect(screen.getByText("Saturday, 12 September 2026")).toBeTruthy();
    expect(screen.getByText("5:00 PM WAT")).toBeTruthy();
    expect(
      screen.getByRole("link", { name: /view booking/i }).getAttribute("href"),
    ).toBe("/calendar");
  });
});

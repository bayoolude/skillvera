import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { OrientationSlot } from "../orientation-api";
import { OrientationScheduler } from "./OrientationScheduler";

const apiMocks = vi.hoisted(() => ({
  bookOrientation: vi.fn(),
  fetchOrientationSlots: vi.fn(),
}));

vi.mock("../orientation-api", () => apiMocks);

const slots: OrientationSlot[] = [
  {
    id: "2026-09-05",
    date: "2026-09-05",
    startsAt: "2026-09-05T16:00:00.000Z",
    day: "Saturday",
    month: "Sep",
    dayNumber: "05",
    fullDate: "Saturday, 5 September 2026",
    time: "5:00 PM WAT",
    timeZone: "Africa/Lagos",
    durationMinutes: 60,
    capacity: 15,
    reserved: 4,
    placesLeft: 11,
    isBookedByCurrentUser: false,
  },
  {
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
    reserved: 7,
    placesLeft: 8,
    isBookedByCurrentUser: false,
  },
  {
    id: "2026-09-19",
    date: "2026-09-19",
    startsAt: "2026-09-19T16:00:00.000Z",
    day: "Saturday",
    month: "Sep",
    dayNumber: "19",
    fullDate: "Saturday, 19 September 2026",
    time: "5:00 PM WAT",
    timeZone: "Africa/Lagos",
    durationMinutes: 60,
    capacity: 15,
    reserved: 2,
    placesLeft: 13,
    isBookedByCurrentUser: false,
  },
];

beforeEach(() => {
  const bookedSlot = {
    ...slots[1],
    reserved: 8,
    placesLeft: 7,
    isBookedByCurrentUser: true,
  };
  apiMocks.bookOrientation.mockResolvedValue({
    booking: bookedSlot,
    created: true,
    invitationQueued: true,
  });
});

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});

describe("OrientationScheduler", () => {
  it("confirms the group session selected by the learner", async () => {
    render(
      <OrientationScheduler
        learnerName="Ada Lovelace"
        learnerEmail="ada@example.com"
        initialSlots={slots}
      />,
    );

    const submitButton = screen.getByRole("button", {
      name: "Reserve my place",
    }) as HTMLButtonElement;
    expect(submitButton.disabled).toBe(true);

    fireEvent.click(
      screen.getByRole("radio", {
        name: /Saturday, 12 September 2026.*5:00 PM WAT/i,
      }),
    );
    expect(submitButton.disabled).toBe(false);

    fireEvent.click(submitButton);

    expect((await screen.findByRole("status")).textContent).toContain(
      "Saturday, 12 September 2026 at 5:00 PM WAT",
    );
    expect(apiMocks.bookOrientation).toHaveBeenCalledWith({
      slotId: "2026-09-12",
      whatsAppNumber: undefined,
    });
  });
});

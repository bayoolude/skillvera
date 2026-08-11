import { describe, expect, it } from "vitest";
import { createOrientationCalendarAttachment } from "./index.js";

describe("createOrientationCalendarAttachment", () => {
  it("creates a one-hour calendar event containing the Meet URL", () => {
    const attachment = createOrientationCalendarAttachment(
      {
        id: "2026-09-12",
        startsAt: "2026-09-12T16:00:00.000Z",
        fullDate: "Saturday, 12 September 2026",
        time: "5:00 PM WAT",
        timeZone: "Africa/Lagos",
        durationMinutes: 60,
      },
      "https://meet.google.com/frc-wyxy-ork",
    );

    expect(attachment.filename).toBe(
      "skillvera-orientation-2026-09-12.ics",
    );
    expect(attachment.content).toEqual(expect.any(String));
    expect(attachment.content).toContain("DTSTART:20260912T160000Z");
    expect(attachment.content).toContain("DTEND:20260912T170000Z");
    expect(attachment.content).toContain(
      "URL:https://meet.google.com/frc-wyxy-ork",
    );
  });
});

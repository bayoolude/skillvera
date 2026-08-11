import { describe, expect, it } from "vitest";
import { CalendarScheduleManager } from "./calendar-schedule.manager.js";

function createManager() {
  return new CalendarScheduleManager({
    productId: "-//Skillvera Test//Scheduler//EN",
    uidDomain: "skillvera.test",
    now: () => new Date("2026-08-11T10:00:00.000Z"),
  });
}

describe("CalendarScheduleManager", () => {
  it("creates an importable orientation calendar attachment", () => {
    const attachment = createManager().createAttachment({
      filename: "skillvera-orientation-2026-09-12.ics",
      name: "Skillvera orientation",
      entries: [
        {
          id: "orientation-2026-09-12",
          title: "Skillvera group orientation",
          startsAt: "2026-09-12T16:00:00.000Z",
          endsAt: "2026-09-12T17:00:00.000Z",
          description:
            "Skillvera live group orientation. Join Google Meet: https://meet.google.com/frc-wyxy-ork",
          location: "Google Meet",
          url: "https://meet.google.com/frc-wyxy-ork",
        },
      ],
    });

    expect(attachment.contentType).toContain("text/calendar");
    expect(attachment.content).toContain("DTSTART:20260912T160000Z");
    expect(attachment.content).toContain("DTEND:20260912T170000Z");
    expect(attachment.content).toContain(
      "UID:orientation-2026-09-12@skillvera.test",
    );
    expect(attachment.content).toContain(
      "URL:https://meet.google.com/frc-wyxy-ork",
    );
  });

  it("places multiple course sessions in one calendar", () => {
    const content = createManager().createCalendar({
      name: "Skillvera Kubernetes cohort",
      entries: [
        {
          id: "kubernetes-week-1",
          title: "Kubernetes foundations",
          startsAt: "2026-10-03T16:00:00.000Z",
          endsAt: "2026-10-03T18:00:00.000Z",
        },
        {
          id: "kubernetes-week-2",
          title: "Deployments and services",
          startsAt: "2026-10-10T16:00:00.000Z",
          endsAt: "2026-10-10T18:00:00.000Z",
        },
      ],
    });

    expect(content.match(/BEGIN:VEVENT/g)).toHaveLength(2);
    expect(content).toContain("SUMMARY:Kubernetes foundations");
    expect(content).toContain("SUMMARY:Deployments and services");
  });

  it("rejects an entry that ends before it starts", () => {
    expect(() =>
      createManager().createCalendar({
        name: "Invalid schedule",
        entries: [
          {
            id: "invalid-entry",
            title: "Invalid entry",
            startsAt: "2026-10-03T18:00:00.000Z",
            endsAt: "2026-10-03T16:00:00.000Z",
          },
        ],
      }),
    ).toThrow("endsAt must be after startsAt");
  });

  it("escapes text and folds calendar lines to the RFC byte limit", () => {
    const content = createManager().createCalendar({
      name: "Skillvera courses",
      entries: [
        {
          id: "course-week-1",
          title: "Linux, networking; and infrastructure foundations",
          startsAt: "2026-10-03T16:00:00.000Z",
          endsAt: "2026-10-03T18:00:00.000Z",
          description:
            "Line one\nA deliberately long second line for calendar clients that enforce the seventy-five byte content-line limit.",
        },
      ],
    });

    expect(content).toContain(
      "SUMMARY:Linux\\, networking\\; and infrastructure foundations",
    );
    expect(content).toContain("DESCRIPTION:Line one\\nA deliberately long second line");
    for (const line of content.split("\r\n")) {
      expect(Buffer.byteLength(line, "utf8")).toBeLessThanOrEqual(75);
    }
  });
});

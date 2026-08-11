export type CalendarMethod = "PUBLISH" | "REQUEST";
export type CalendarEventStatus = "CONFIRMED" | "TENTATIVE" | "CANCELLED";

export interface CalendarScheduleEntry {
  id: string;
  title: string;
  startsAt: Date | string;
  endsAt: Date | string;
  description?: string;
  location?: string;
  url?: string;
  status?: CalendarEventStatus;
}

export interface CalendarSchedule {
  name: string;
  entries: readonly CalendarScheduleEntry[];
  method?: CalendarMethod;
}

export interface CalendarAttachmentSchedule extends CalendarSchedule {
  filename: string;
}

export interface CalendarAttachment {
  filename: string;
  contentType: string;
  content: string;
}

export interface CalendarScheduleManagerOptions {
  productId: string;
  uidDomain: string;
  now?: () => Date;
}

function formatCalendarDate(date: Date) {
  return date
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}Z$/, "Z");
}

function escapeCalendarText(value: string) {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/\r?\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;");
}

function foldCalendarLine(line: string) {
  const chunks: string[] = [];
  let chunk = "";

  for (const character of line) {
    const byteLimit = chunks.length === 0 ? 75 : 74;
    if (Buffer.byteLength(chunk + character, "utf8") > byteLimit) {
      chunks.push(chunk);
      chunk = character;
    } else {
      chunk += character;
    }
  }

  chunks.push(chunk);
  return chunks.join("\r\n ");
}

function parseDate(value: Date | string, field: string) {
  const date = new Date(value instanceof Date ? value.getTime() : value);
  if (Number.isNaN(date.getTime())) {
    throw new Error(`${field} must be a valid date`);
  }
  return date;
}

function normalizeUidPart(value: string) {
  const normalized = value.trim().replace(/[^a-zA-Z0-9._-]/g, "-");
  if (!normalized) throw new Error("Calendar entry id is required");
  return normalized;
}

function normalizeURL(value: string) {
  const url = new URL(value);
  if (url.protocol !== "https:" && url.protocol !== "http:") {
    throw new Error("Calendar entry URL must use http or https");
  }
  return url.toString();
}

function validateFilename(filename: string) {
  if (!/^[a-zA-Z0-9._-]+\.ics$/.test(filename)) {
    throw new Error("Calendar filename must be a safe .ics filename");
  }
}

export class CalendarScheduleManager {
  private readonly now: () => Date;

  constructor(private readonly options: CalendarScheduleManagerOptions) {
    if (!options.productId.trim()) throw new Error("Calendar productId is required");
    if (!options.uidDomain.trim()) throw new Error("Calendar uidDomain is required");
    this.now = options.now ?? (() => new Date());
  }

  createCalendar(schedule: CalendarSchedule) {
    if (!schedule.name.trim()) throw new Error("Calendar name is required");
    if (schedule.entries.length === 0) {
      throw new Error("A calendar requires at least one schedule entry");
    }

    const method = schedule.method ?? "PUBLISH";
    const timestamp = formatCalendarDate(this.now());
    const lines = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      `PRODID:${this.options.productId}`,
      "CALSCALE:GREGORIAN",
      `METHOD:${method}`,
      `X-WR-CALNAME:${escapeCalendarText(schedule.name)}`,
    ];

    for (const entry of schedule.entries) {
      const startsAt = parseDate(entry.startsAt, "startsAt");
      const endsAt = parseDate(entry.endsAt, "endsAt");
      if (endsAt <= startsAt) {
        throw new Error("Calendar entry endsAt must be after startsAt");
      }
      if (!entry.title.trim()) throw new Error("Calendar entry title is required");

      lines.push(
        "BEGIN:VEVENT",
        `UID:${normalizeUidPart(entry.id)}@${this.options.uidDomain}`,
        `DTSTAMP:${timestamp}`,
        `DTSTART:${formatCalendarDate(startsAt)}`,
        `DTEND:${formatCalendarDate(endsAt)}`,
        `SUMMARY:${escapeCalendarText(entry.title)}`,
      );

      if (entry.description) {
        lines.push(`DESCRIPTION:${escapeCalendarText(entry.description)}`);
      }
      if (entry.location) {
        lines.push(`LOCATION:${escapeCalendarText(entry.location)}`);
      }
      if (entry.url) lines.push(`URL:${normalizeURL(entry.url)}`);

      lines.push(
        `STATUS:${entry.status ?? "CONFIRMED"}`,
        "TRANSP:OPAQUE",
        "SEQUENCE:0",
        "END:VEVENT",
      );
    }

    lines.push("END:VCALENDAR", "");
    return lines.map(foldCalendarLine).join("\r\n");
  }

  createAttachment(schedule: CalendarAttachmentSchedule): CalendarAttachment {
    validateFilename(schedule.filename);
    const method = schedule.method ?? "PUBLISH";
    return {
      filename: schedule.filename,
      contentType: `text/calendar; charset=utf-8; method=${method}`,
      content: this.createCalendar(schedule),
    };
  }
}

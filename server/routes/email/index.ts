import { waitUntil } from "@vercel/functions";
import { Resend, type Attachment } from "resend";

interface EmailMessage {
  attachments?: Attachment[];
  html: string;
  subject: string;
  text: string;
  to: string;
}

interface VerificationEmailInput {
  name: string;
  to: string;
  url: string;
}

interface WelcomeEmailInput {
  name: string;
  to: string;
}

interface OrientationBookingEmailInput {
  name: string;
  to: string;
  slot: {
    id: string;
    startsAt: string;
    fullDate: string;
    time: string;
    timeZone: string;
    durationMinutes: number;
  };
}

let resend: Resend | undefined;
const RESEND_TEST_FROM = "Skillvera <onboarding@resend.dev>";

function getResendClient() {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) throw new Error("RESEND_API_KEY is not set");

  resend ??= new Resend(apiKey);
  return resend;
}

function getFromAddress() {
  const from = process.env.RESEND_FROM_EMAIL;
  if (from) return from;
  if (process.env.NODE_ENV !== "production") return RESEND_TEST_FROM;
  throw new Error("RESEND_FROM_EMAIL is not set");
}

function getOrientationMeetingURL() {
  const value = process.env.ORIENTATION_MEETING_URL?.trim();
  if (!value) return null;

  const url = new URL(value);
  if (url.protocol !== "https:" && url.protocol !== "http:") {
    throw new Error("ORIENTATION_MEETING_URL must use http or https");
  }

  return url.toString();
}

function escapeHtml(value: string) {
  return value.replace(
    /[&<>'"]/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        "'": "&#39;",
        '"': "&quot;",
      })[character] ?? character,
  );
}

async function sendEmail(message: EmailMessage) {
  const { error } = await getResendClient().emails.send({
    attachments: message.attachments,
    from: getFromAddress(),
    to: message.to,
    subject: message.subject,
    text: message.text,
    html: message.html,
  });

  if (error) throw new Error(`Resend email failed: ${error.message}`);
}

function sendInBackground(message: EmailMessage) {
  const task = sendEmail(message).catch((error) => {
    console.error("Email delivery failed", error);
  });

  if (process.env.VERCEL) {
    waitUntil(task);
    return;
  }

  void task;
}

export function sendVerificationEmail({
  name,
  to,
  url,
}: VerificationEmailInput) {
  const safeName = escapeHtml(name || "there");
  const safeUrl = escapeHtml(url);

  sendInBackground({
    to,
    subject: "Verify your Skillvera email",
    text: [
      `Hi ${name || "there"},`,
      "",
      "Verify your email address to finish setting up your Skillvera account:",
      url,
      "",
      "This link expires in one hour. If you did not create this account, you can ignore this email.",
    ].join("\n"),
    html: `
      <div style="background:#f6f8f6;padding:32px 16px;font-family:Arial,sans-serif;color:#17211f">
        <div style="max-width:560px;margin:0 auto;background:#ffffff;border:1px solid #d9dfdb;border-radius:8px;overflow:hidden">
          <div style="padding:24px 28px;border-bottom:1px solid #e4e8e5;font-size:18px;font-weight:700;color:#316b52">
            Skillvera
          </div>
          <div style="padding:32px 28px">
            <h1 style="margin:0 0 16px;font-size:24px;line-height:1.25;color:#17211f">Verify your email address</h1>
            <p style="margin:0 0 14px;line-height:1.6;color:#4d5955">Hi ${safeName},</p>
            <p style="margin:0 0 24px;line-height:1.6;color:#4d5955">Confirm your email to finish setting up your Skillvera account.</p>
            <a href="${safeUrl}" style="display:inline-block;padding:13px 18px;border-radius:6px;background:#316b52;color:#ffffff;text-decoration:none;font-weight:700">Verify email</a>
            <p style="margin:24px 0 0;font-size:13px;line-height:1.6;color:#7a8580">This link expires in one hour. If you did not create this account, you can ignore this email.</p>
          </div>
        </div>
      </div>
    `,
  });
}

export function sendWelcomeEmail({ name, to }: WelcomeEmailInput) {
  const safeName = escapeHtml(name || "there");

  sendInBackground({
    to,
    subject: "Welcome to Skillvera - choose your orientation",
    text: [
      `Hi ${name || "there"},`,
      "",
      "Your Skillvera account is verified.",
      "",
      "Sign in to your dashboard and choose one of the upcoming group orientation sessions. We will email your Google Meet invitation after your place is reserved.",
      "",
      "We look forward to learning with you.",
      "Skillvera",
    ].join("\n"),
    html: `
      <div style="background:#f6f8f6;padding:32px 16px;font-family:Arial,sans-serif;color:#17211f">
        <div style="max-width:560px;margin:0 auto;background:#ffffff;border:1px solid #d9dfdb;border-radius:8px;overflow:hidden">
          <div style="padding:24px 28px;border-bottom:1px solid #e4e8e5;font-size:18px;font-weight:700;color:#316b52">
            Skillvera
          </div>
          <div style="padding:32px 28px">
            <p style="margin:0 0 10px;color:#d8745f;font-size:12px;font-weight:700;text-transform:uppercase">Welcome to Skillvera</p>
            <h1 style="margin:0 0 16px;font-size:24px;line-height:1.25;color:#17211f">Choose your orientation group</h1>
            <p style="margin:0 0 14px;line-height:1.6;color:#4d5955">Hi ${safeName},</p>
            <p style="margin:0 0 14px;line-height:1.6;color:#4d5955">Your account is verified. Sign in to your dashboard and choose one of the upcoming small-group orientation sessions.</p>
            <p style="margin:20px 0 0;padding:14px 16px;border-left:3px solid #d8745f;background:#fff6f3;line-height:1.6;color:#4d5955">We will email your dated Google Meet invitation after your place is reserved.</p>
            <p style="margin:24px 0 0;font-size:13px;line-height:1.6;color:#7a8580">We look forward to learning with you.<br />The Skillvera team</p>
          </div>
        </div>
      </div>
    `,
  });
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
    .replace(/\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;");
}

export function createOrientationCalendarAttachment(
  slot: OrientationBookingEmailInput["slot"],
  meetingURL: string,
): Attachment {
  const startsAt = new Date(slot.startsAt);
  const endsAt = new Date(
    startsAt.getTime() + slot.durationMinutes * 60 * 1000,
  );
  const description = escapeCalendarText(
    `Skillvera live group orientation. Join Google Meet: ${meetingURL}`,
  );

  return {
    filename: `skillvera-orientation-${slot.id}.ics`,
    contentType: "text/calendar; charset=utf-8; method=PUBLISH",
    content: [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Skillvera//Orientation//EN",
      "CALSCALE:GREGORIAN",
      "METHOD:PUBLISH",
      "BEGIN:VEVENT",
      `UID:orientation-${slot.id}@skillvera.io`,
      `DTSTAMP:${formatCalendarDate(new Date())}`,
      `DTSTART:${formatCalendarDate(startsAt)}`,
      `DTEND:${formatCalendarDate(endsAt)}`,
      "SUMMARY:Skillvera group orientation",
      `DESCRIPTION:${description}`,
      `LOCATION:${escapeCalendarText("Google Meet")}`,
      `URL:${meetingURL}`,
      "STATUS:CONFIRMED",
      "END:VEVENT",
      "END:VCALENDAR",
      "",
    ].join("\r\n"),
  };
}

export function sendOrientationBookingEmail({
  name,
  to,
  slot,
}: OrientationBookingEmailInput) {
  const meetingURL = getOrientationMeetingURL();
  if (!meetingURL) throw new Error("ORIENTATION_MEETING_URL is not set");

  const safeName = escapeHtml(name || "there");
  const safeMeetingURL = escapeHtml(meetingURL);
  const safeFullDate = escapeHtml(slot.fullDate);
  const safeTime = escapeHtml(slot.time);

  sendInBackground({
    to,
    subject: `Your Skillvera orientation - ${slot.fullDate}`,
    attachments: [createOrientationCalendarAttachment(slot, meetingURL)],
    text: [
      `Hi ${name || "there"},`,
      "",
      "Your place in the Skillvera group orientation is reserved.",
      `Date: ${slot.fullDate}`,
      `Time: ${slot.time}`,
      `Duration: ${slot.durationMinutes} minutes`,
      "",
      `Join Google Meet: ${meetingURL}`,
      "",
      "A calendar file is attached for easy saving.",
      "Skillvera",
    ].join("\n"),
    html: `
      <div style="background:#f6f8f6;padding:32px 16px;font-family:Arial,sans-serif;color:#17211f">
        <div style="max-width:560px;margin:0 auto;background:#ffffff;border:1px solid #d9dfdb;border-radius:8px;overflow:hidden">
          <div style="padding:24px 28px;border-bottom:1px solid #e4e8e5;font-size:18px;font-weight:700;color:#316b52">
            Skillvera
          </div>
          <div style="padding:32px 28px">
            <p style="margin:0 0 10px;color:#d8745f;font-size:12px;font-weight:700;text-transform:uppercase">Place reserved</p>
            <h1 style="margin:0 0 16px;font-size:24px;line-height:1.25;color:#17211f">Your group orientation is booked</h1>
            <p style="margin:0 0 18px;line-height:1.6;color:#4d5955">Hi ${safeName},</p>
            <div style="margin:0 0 22px;padding:16px;border:1px solid #dce5e0;border-radius:6px;background:#f7faf8">
              <p style="margin:0 0 7px;line-height:1.5;color:#26342f"><strong>${safeFullDate}</strong></p>
              <p style="margin:0;line-height:1.5;color:#5b6963">${safeTime} · ${slot.durationMinutes} minutes</p>
            </div>
            <a href="${safeMeetingURL}" style="display:inline-block;padding:13px 18px;border-radius:6px;background:#316b52;color:#ffffff;text-decoration:none;font-weight:700">Join Google Meet</a>
            <p style="margin:22px 0 0;font-size:13px;line-height:1.6;color:#7a8580">A calendar file is attached so you can save the session and receive reminders from your calendar.</p>
          </div>
        </div>
      </div>
    `,
  });
}

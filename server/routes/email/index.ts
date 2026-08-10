import { waitUntil } from "@vercel/functions";
import { Resend } from "resend";

interface EmailMessage {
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

interface OrientationEmailInput {
  name: string;
  to: string;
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

export function sendOrientationEmail({ name, to }: OrientationEmailInput) {
  const safeName = escapeHtml(name || "there");
  const meetingURL = getOrientationMeetingURL();
  const safeMeetingURL = meetingURL ? escapeHtml(meetingURL) : null;
  const meetingText = meetingURL
    ? [
        "We will confirm your orientation time separately.",
        `Join the Google Meet at the agreed time: ${meetingURL}`,
      ].join("\n")
    : "We will follow up at this email address with your orientation time and Google Meet link.";
  const meetingAction = safeMeetingURL
    ? `<p style="margin:20px 0 12px;line-height:1.6;color:#4d5955">We will confirm your orientation time separately. Use this room at the agreed time:</p><a href="${safeMeetingURL}" style="display:inline-block;padding:13px 18px;border-radius:6px;background:#316b52;color:#ffffff;text-decoration:none;font-weight:700">Join Google Meet</a>`
    : '<p style="margin:20px 0 0;padding:14px 16px;border-left:3px solid #d8745f;background:#fff6f3;line-height:1.6;color:#4d5955">We will follow up at this email address with your orientation time and Google Meet link.</p>';

  sendInBackground({
    to,
    subject: "Welcome to Skillvera - your Google Meet orientation",
    text: [
      `Hi ${name || "there"},`,
      "",
      "Your Skillvera account is verified and your private orientation is the next step.",
      "",
      "This is a short Google Meet call where we learn about your goals, recommend a course, and agree on a realistic weekly learning rhythm.",
      "",
      meetingText,
      "",
      "We look forward to meeting you.",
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
            <h1 style="margin:0 0 16px;font-size:24px;line-height:1.25;color:#17211f">Your private orientation is next</h1>
            <p style="margin:0 0 14px;line-height:1.6;color:#4d5955">Hi ${safeName},</p>
            <p style="margin:0 0 14px;line-height:1.6;color:#4d5955">Your account is verified. The next step is a short Google Meet call where we learn about your goals, recommend a course, and agree on a realistic weekly learning rhythm.</p>
            ${meetingAction}
            <p style="margin:24px 0 0;font-size:13px;line-height:1.6;color:#7a8580">We look forward to meeting you.<br />The Skillvera team</p>
          </div>
        </div>
      </div>
    `,
  });
}

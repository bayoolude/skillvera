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

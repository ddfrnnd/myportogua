import nodemailer from "nodemailer";
import type { EmailDeliveryStatus, EmailProviderType } from "@/types/os";

export interface ContactNotificationInput {
  name: string;
  email: string;
  scope: string;
  message: string;
  toEmail: string;
  messageId?: number;
}

export interface ContactNotificationResult {
  status: EmailDeliveryStatus;
  provider: EmailProviderType;
  error?: string;
}

function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function getConfiguredEmailProvider(): EmailProviderType {
  if (process.env.RESEND_API_KEY?.trim()) {
    return "resend";
  }
  if (
    process.env.SMTP_HOST?.trim() &&
    process.env.SMTP_USER?.trim() &&
    process.env.SMTP_PASS?.trim()
  ) {
    return "smtp";
  }
  return "none";
}

function buildEmailContent(input: ContactNotificationInput) {
  const safeName = sanitizeHeaderValue(input.name);
  const safeScope = sanitizeHeaderValue(input.scope || "General Inquiry");
  const safeEmail = sanitizeHeaderValue(input.email);
  const subject = `[Portfolio] ${safeScope} — dari ${safeName}`;

  const timestamp = new Intl.DateTimeFormat("id-ID", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Jakarta",
  }).format(new Date());

  const text = [
    `Pesan baru masuk dari Portfolio Dede Fernanda`,
    ``,
    `Nama    : ${safeName}`,
    `Email   : ${safeEmail}`,
    `Topik   : ${safeScope}`,
    `Waktu   : ${timestamp} WIB`,
    input.messageId ? `ID Pesan: #${input.messageId}` : null,
    ``,
    `Pesan:`,
    input.message,
    ``,
    `---`,
    `Balas langsung email ini untuk membalas ${safeName}, atau buka /admin -> Inbox.`,
  ]
    .filter((line): line is string => line !== null)
    .join("\n");

  const htmlMessage = escapeHtml(input.message).replace(/\r?\n/g, "<br />");
  const html = `
<!doctype html>
<html lang="id">
  <body style="margin:0;padding:24px;background:#f2f2f7;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#1d1d1f;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:580px;margin:0 auto;background:#ffffff;border-radius:16px;border:1px solid #e5e5ea;overflow:hidden;">
      <tr>
        <td style="padding:20px 24px;background:#1d1d1f;color:#ffffff;">
          <div style="font-size:11px;letter-spacing:0.08em;text-transform:uppercase;color:#a1a1aa;font-weight:600;">Dede Fernanda · Portfolio</div>
          <div style="font-size:18px;font-weight:700;margin-top:4px;">Pesan Baru dari ${escapeHtml(safeName)}</div>
        </td>
      </tr>
      <tr>
        <td style="padding:22px 24px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="font-size:13px;line-height:1.6;margin-bottom:16px;background:#f5f5f7;border-radius:12px;padding:12px 16px;">
            <tr>
              <td style="color:#636366;width:88px;padding:3px 0;">Pengirim</td>
              <td style="font-weight:600;padding:3px 0;">${escapeHtml(safeName)}</td>
            </tr>
            <tr>
              <td style="color:#636366;padding:3px 0;">Email</td>
              <td style="padding:3px 0;"><a href="mailto:${escapeHtml(safeEmail)}" style="color:#007aff;text-decoration:none;font-weight:600;">${escapeHtml(safeEmail)}</a></td>
            </tr>
            <tr>
              <td style="color:#636366;padding:3px 0;">Topik</td>
              <td style="padding:3px 0;"><span style="display:inline-block;background:#007aff;color:#ffffff;font-size:11px;font-weight:600;padding:2px 10px;border-radius:999px;">${escapeHtml(safeScope)}</span></td>
            </tr>
            <tr>
              <td style="color:#636366;padding:3px 0;">Waktu</td>
              <td style="padding:3px 0;color:#3a3a3c;">${escapeHtml(timestamp)} WIB</td>
            </tr>
          </table>

          <div style="font-size:12px;font-weight:600;color:#636366;margin-bottom:8px;">ISI PESAN</div>
          <div style="font-size:14px;line-height:1.65;color:#1d1d1f;padding:14px 16px;border:1px solid #e5e5ea;border-radius:12px;background:#fbfbfd;">
            ${htmlMessage}
          </div>

          <div style="margin-top:20px;font-size:12px;color:#636366;">
            Klik <strong>Reply</strong> pada email ini untuk langsung membalas ke ${escapeHtml(safeEmail)}, atau kelola semua pesan di dashboard <code>/admin</code>.
          </div>
        </td>
      </tr>
    </table>
  </body>
</html>`.trim();

  return { subject, text, html, replyTo: safeEmail };
}

export async function sendContactNotification(
  input: ContactNotificationInput
): Promise<ContactNotificationResult> {
  const provider = getConfiguredEmailProvider();
  const toEmail = sanitizeHeaderValue(input.toEmail);

  if (provider === "none") {
    return { status: "skipped", provider: "none" };
  }

  if (!toEmail) {
    return {
      status: "failed",
      provider,
      error: "Email penerima (CONTACT_TO_EMAIL / profile.email) belum diatur.",
    };
  }

  const { subject, text, html, replyTo } = buildEmailContent(input);

  if (provider === "resend") {
    const apiKey = process.env.RESEND_API_KEY!.trim();
    const from =
      process.env.CONTACT_FROM_EMAIL?.trim() ||
      "Dede Fernanda Portfolio <onboarding@resend.dev>";

    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from,
          to: [toEmail],
          reply_to: replyTo,
          subject,
          text,
          html,
        }),
        signal: AbortSignal.timeout(10000),
      });

      if (!res.ok) {
        let detail = `HTTP ${res.status}`;
        try {
          const errJson = (await res.json()) as { message?: string; error?: string };
          detail = errJson.message || errJson.error || detail;
        } catch {
          // ignore JSON parse failure
        }
        return {
          status: "failed",
          provider: "resend",
          error: detail.slice(0, 300),
        };
      }

      return { status: "sent", provider: "resend" };
    } catch (err) {
      return {
        status: "failed",
        provider: "resend",
        error: (err instanceof Error ? err.message : "Resend request failed").slice(
          0,
          300
        ),
      };
    }
  }

  // SMTP via nodemailer
  const host = process.env.SMTP_HOST!.trim();
  const port = Number(process.env.SMTP_PORT?.trim() || "465");
  const user = process.env.SMTP_USER!.trim();
  const pass = process.env.SMTP_PASS!.trim();
  const secure =
    process.env.SMTP_SECURE !== undefined
      ? process.env.SMTP_SECURE.trim().toLowerCase() === "true"
      : port === 465;
  const from =
    process.env.CONTACT_FROM_EMAIL?.trim() || `Dede Fernanda Portfolio <${user}>`;

  try {
    const transporter = nodemailer.createTransport({
      host,
      port: Number.isFinite(port) ? port : 465,
      secure,
      auth: { user, pass },
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 10000,
    });

    await transporter.sendMail({
      from,
      to: toEmail,
      replyTo,
      subject,
      text,
      html,
    });

    return { status: "sent", provider: "smtp" };
  } catch (err) {
    return {
      status: "failed",
      provider: "smtp",
      error: (err instanceof Error ? err.message : "SMTP delivery failed").slice(
        0,
        300
      ),
    };
  }
}

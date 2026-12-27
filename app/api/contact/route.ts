import { NextResponse } from "next/server";
import { Resend } from "resend";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const MAX_LENGTHS = {
  name: 120,
  email: 254,
  company: 160,
  service: 100,
  budget: 100,
  details: 5000,
} as const;

type ContactPayload = {
  name?: unknown;
  email?: unknown;
  company?: unknown;
  service?: unknown;
  budget?: unknown;
  details?: unknown;
};

function normalizeField(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

export async function POST(request: Request) {
  let body: ContactPayload;

  try {
    const parsed = await request.json();
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return NextResponse.json(
        { error: "Invalid request payload." },
        { status: 400 }
      );
    }
    body = parsed as ContactPayload;
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const name = normalizeField(body.name, MAX_LENGTHS.name);
  const email = normalizeField(body.email, MAX_LENGTHS.email);
  const company = normalizeField(body.company, MAX_LENGTHS.company);
  const service = normalizeField(body.service, MAX_LENGTHS.service);
  const budget = normalizeField(body.budget, MAX_LENGTHS.budget);
  const details = normalizeField(body.details, MAX_LENGTHS.details);

  if (!name || !email || !service || !details) {
    return NextResponse.json(
      { error: "Please fill in all required fields." },
      { status: 400 }
    );
  }

  if (!EMAIL_REGEX.test(email)) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;
  const fromEmail =
    process.env.RESEND_FROM_EMAIL || "VantaLabs <onboarding@resend.dev>";

  if (!apiKey || !toEmail) {
    console.error(
      "Contact form is missing RESEND_API_KEY or CONTACT_TO_EMAIL environment variables."
    );
    return NextResponse.json(
      {
        error:
          "Email service is not configured yet. Please add RESEND_API_KEY and CONTACT_TO_EMAIL.",
      },
      { status: 500 }
    );
  }

  const resend = new Resend(apiKey);

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeCompany = escapeHtml(company || "Not provided");
  const safeService = escapeHtml(service);
  const safeBudget = escapeHtml(budget || "Not specified");
  const safeDetails = escapeHtml(details).replace(/\n/g, "<br />");

  const subject = sanitizeHeaderValue(
    `New Project Inquiry: ${service} — ${name}`
  );

  const text = [
    "New Project Inquiry — VantaLabs",
    "================================",
    `Name: ${name}`,
    `Email: ${email}`,
    `Company: ${company || "Not provided"}`,
    `Service: ${service}`,
    `Budget: ${budget || "Not specified"}`,
    "",
    "Project Details:",
    details,
  ].join("\n");

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #F6F6FD; color: #0F1020; padding: 32px 16px;">
      <div style="max-width: 600px; margin: 0 auto; background: #FFFFFF; border: 1px solid #ECECF4; border-radius: 16px; overflow: hidden;">
        <div style="padding: 24px 28px; border-bottom: 1px solid #ECECF4; background: #FAFAFE;">
          <p style="margin: 0; font-size: 11px; letter-spacing: 2px; color: #5551F0; text-transform: uppercase; font-weight: 600;">New Project Inquiry</p>
          <h1 style="margin: 8px 0 0; font-size: 22px; color: #0F1020;">${safeService}</h1>
        </div>
        <div style="padding: 28px;">
          <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
            <tr>
              <td style="padding: 8px 0; color: #6B6F8A; width: 130px; vertical-align: top;">Name</td>
              <td style="padding: 8px 0; color: #0F1020; font-weight: 600;">${safeName}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #6B6F8A; vertical-align: top;">Email</td>
              <td style="padding: 8px 0;"><a href="mailto:${safeEmail}" style="color: #5551F0; text-decoration: none;">${safeEmail}</a></td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #6B6F8A; vertical-align: top;">Company</td>
              <td style="padding: 8px 0; color: #0F1020;">${safeCompany}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #6B6F8A; vertical-align: top;">Service</td>
              <td style="padding: 8px 0; color: #0F1020;">${safeService}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #6B6F8A; vertical-align: top;">Budget</td>
              <td style="padding: 8px 0; color: #0F1020;">${safeBudget}</td>
            </tr>
          </table>
          <div style="margin-top: 24px; padding-top: 20px; border-top: 1px solid #ECECF4;">
            <p style="margin: 0 0 10px; font-size: 12px; letter-spacing: 1.5px; color: #6B6F8A; text-transform: uppercase;">Project Details</p>
            <p style="margin: 0; font-size: 14px; line-height: 1.7; color: #2D3148;">${safeDetails}</p>
          </div>
        </div>
        <div style="padding: 16px 28px; background: #FAFAFE; border-top: 1px solid #ECECF4; font-size: 12px; color: #6B6F8A;">
          Reply directly to this email to respond to ${safeName}.
        </div>
      </div>
    </div>
  `;

  try {
    const { data, error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject,
      html,
      text,
    });

    if (error) {
      console.error("Resend API error:", error);
      return NextResponse.json(
        { error: "Unable to send your inquiry right now. Please try again." },
        { status: 502 }
      );
    }

    return NextResponse.json({ success: true, id: data?.id }, { status: 200 });
  } catch (err) {
    console.error("Failed to send contact email:", err);
    return NextResponse.json(
      { error: "Unable to send your inquiry right now. Please try again." },
      { status: 500 }
    );
  }
}

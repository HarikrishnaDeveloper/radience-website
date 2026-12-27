import { NextResponse } from "next/server";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  company?: unknown;
  subject?: unknown;
  message?: unknown;
  website?: unknown; // honeypot
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function cleanString(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

export async function POST(request: Request) {
  let body: ContactPayload;

  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  // Honeypot check for automated bot submissions
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json({
      ok: true,
      message: "Thank you. Your enquiry has been received.",
    });
  }

  const name = cleanString(body.name, 120);
  const email = cleanString(body.email, 160);
  const phone = cleanString(body.phone, 40);
  const company = cleanString(body.company, 140);
  const subject = cleanString(body.subject, 160);
  const message = cleanString(body.message, 3000);

  const fieldErrors: Record<string, string> = {};

  if (name.length < 2) {
    fieldErrors.name = "Please enter your full name (at least 2 characters).";
  }
  if (!EMAIL_REGEX.test(email)) {
    fieldErrors.email = "Please enter a valid email address.";
  }
  if (phone.length > 0 && !/^[+\d\s().-]{7,25}$/.test(phone)) {
    fieldErrors.phone = "Please enter a valid phone number or leave this field blank.";
  }
  if (subject.length < 3) {
    fieldErrors.subject = "Please provide a clear subject for your enquiry.";
  }
  if (message.length < 10) {
    fieldErrors.message = "Please enter a message of at least 10 characters.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please review the highlighted fields and try again.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  const submission = {
    name,
    email,
    phone: phone || null,
    company: company || null,
    subject,
    message,
    submittedAt: new Date().toISOString(),
    source: "radience.in",
  };

  const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();

  if (webhookUrl) {
    try {
      const upstream = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(submission),
      });

      if (!upstream.ok) {
        console.error("Contact webhook returned non-OK status:", upstream.status);
        return NextResponse.json(
          {
            ok: false,
            error: "Unable to deliver your enquiry right now. Please try again shortly.",
          },
          { status: 502 }
        );
      }
    } catch (error) {
      console.error("Contact webhook request failed:", error);
      return NextResponse.json(
        {
          ok: false,
          error: "Unable to deliver your enquiry right now. Please try again shortly.",
        },
        { status: 502 }
      );
    }
  } else {
    // Structured log when no external webhook is configured in environment
    console.info("Radience contact enquiry received:", {
      name: submission.name,
      company: submission.company,
      subject: submission.subject,
      submittedAt: submission.submittedAt,
    });
  }

  return NextResponse.json({
    ok: true,
    message: "Thank you for contacting Radience. Your enquiry has been recorded.",
  });
}

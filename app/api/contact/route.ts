import { NextResponse } from "next/server";

type ContactBody = {
  name?: string;
  email?: string;
  message?: string;
  timestamp?: string;
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validatePayload = (payload: ContactBody) => {
  const errors: string[] = [];

  const name = payload.name?.trim() ?? "";
  const email = payload.email?.trim() ?? "";
  const message = payload.message?.trim() ?? "";

  if (name.length < 2 || name.length > 50) {
    errors.push("Name must be between 2 and 50 characters");
  }

  if (!EMAIL_REGEX.test(email)) {
    errors.push("A valid email address is required");
  }

  if (message.length < 10 || message.length > 1000) {
    errors.push("Message must be between 10 and 1000 characters");
  }

  return {
    errors,
    normalized: {
      name,
      email,
      message,
      timestamp: payload.timestamp ?? new Date().toISOString(),
    },
  };
};

const sendWithResend = async (name: string, email: string, message: string) => {
  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;
  const fromEmail = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !toEmail || !fromEmail) {
    return { sent: false, reason: "email-provider-not-configured" as const };
  }

  const payload = {
    from: fromEmail,
    to: [toEmail],
    subject: `Portfolio contact from ${name}`,
    html: `
      <h2>New Portfolio Contact</h2>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Message:</strong></p>
      <p>${message.replace(/\n/g, "<br />")}</p>
    `,
  };

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const details = await response.text();
    throw new Error(`Email send failed: ${response.status} ${details}`);
  }

  return { sent: true as const };
};

export async function POST(request: Request) {
  try {
    const contentType = request.headers.get("content-type") ?? "";
    if (!contentType.includes("application/json")) {
      return NextResponse.json({ error: "Invalid content type" }, { status: 415 });
    }

    const payload = (await request.json()) as ContactBody & { website?: string };

    // Honeypot: if filled, treat as successful and return early.
    if (payload.website && payload.website.trim().length > 0) {
      return NextResponse.json({ ok: true }, { status: 200 });
    }

    const { errors, normalized } = validatePayload(payload);
    if (errors.length > 0) {
      return NextResponse.json({ error: errors.join(", ") }, { status: 400 });
    }

    const userIp = request.headers.get("x-forwarded-for") ?? "unknown";
    const userAgent = request.headers.get("user-agent") ?? "unknown";

    // Keep a server-side record in logs for traceability when no DB is configured.
    console.info("[contact] submission", {
      ...normalized,
      userIp,
      userAgent,
    });

    const emailResult = await sendWithResend(normalized.name, normalized.email, normalized.message);

    return NextResponse.json(
      {
        ok: true,
        delivery: emailResult.sent ? "email-sent" : "logged-only",
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("[contact] POST failed", error);
    return NextResponse.json(
      {
        error: "Unable to process your message right now. Please try again shortly.",
      },
      { status: 500 },
    );
  }
}

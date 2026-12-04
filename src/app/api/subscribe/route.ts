import { NextResponse } from "next/server";

/**
 * Newsletter endpoint. Hook this up to your email provider
 * (Mailchimp, Resend, ConvertKit, etc.) where marked below.
 */
export async function POST(req: Request) {
  let email = "";
  try {
    const body = (await req.json()) as { email?: unknown };
    email = typeof body.email === "string" ? body.email.trim() : "";
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid body" }, { status: 400 });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    return NextResponse.json({ ok: false, error: "Invalid email" }, { status: 422 });
  }

  // TODO: send `email` to your provider here.

  return NextResponse.json({ ok: true });
}

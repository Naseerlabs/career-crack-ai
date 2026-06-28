import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

// Never statically cache this route — it always hits the DB.
export const dynamic = "force-dynamic";

// Simple, pragmatic email validation regex.
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * POST /api/waitlist
 *
 * Request body: { email: string, source?: string }
 *  - email: required, must be a valid email
 *  - source: optional, defaults to "landing". Examples: "hero", "early-access".
 *
 * Responses (all JSON):
 *  - 200 { ok: true, message: "You're on the waitlist!" }                 (new signup)
 *  - 200 { ok: true, message: "You're already on the waitlist!" }         (duplicate email)
 *  - 400 { error: "Please enter a valid email address." }                 (invalid email)
 *  - 500 { error: "Something went wrong. Please try again." }             (unexpected)
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => null);

    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const rawEmail = body.email;
    const rawSource = body.source;

    if (typeof rawEmail !== "string") {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const email = rawEmail.trim().toLowerCase();
    if (!EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const source =
      typeof rawSource === "string" && rawSource.trim().length > 0
        ? rawSource.trim()
        : "landing";

    // Check first so we can return a friendly message for duplicates without
    // overwriting the original `source` of the existing entry.
    const existing = await db.waitlistEntry.findUnique({
      where: { email },
      select: { id: true },
    });

    if (existing) {
      return NextResponse.json(
        { ok: true, message: "You're already on the waitlist!" },
        { status: 200 }
      );
    }

    await db.waitlistEntry.create({
      data: { email, source },
    });

    return NextResponse.json(
      { ok: true, message: "You're on the waitlist!" },
      { status: 200 }
    );
  } catch (error) {
    console.error("[POST /api/waitlist] Unexpected error:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}

/**
 * GET /api/waitlist
 *
 * Returns the total number of entries on the waitlist. Used by the live counter
 * on the landing page.
 *
 * Responses (all JSON):
 *  - 200 { count: number }
 *  - 500 { error: "Something went wrong. Please try again." }
 */
export async function GET() {
  try {
    const count = await db.waitlistEntry.count();
    return NextResponse.json({ count }, { status: 200 });
  } catch (error) {
    console.error("[GET /api/waitlist] Unexpected error:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}

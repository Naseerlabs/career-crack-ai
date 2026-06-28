import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export const dynamic = "force-dynamic";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * POST /api/waitlist
 *
 * Request body: { email: string, source?: string }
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

    // Check for existing email
    const { data: existing } = await supabase
      .from("waitlist_entries")
      .select("id")
      .eq("email", email)
      .single();

    if (existing) {
      return NextResponse.json(
        { ok: true, message: "You're already on the waitlist!" },
        { status: 200 }
      );
    }

    // Insert new entry
    const { error } = await supabase
      .from("waitlist_entries")
      .insert({ email, source });

    if (error) {
      console.error("[POST /api/waitlist] Supabase insert error:", error);
      return NextResponse.json(
        { error: "Something went wrong. Please try again." },
        { status: 500 }
      );
    }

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
 * Returns the total number of entries on the waitlist.
 */
export async function GET() {
  try {
    const { count, error } = await supabase
      .from("waitlist_entries")
      .select("*", { count: "exact", head: true });

    if (error) {
      console.error("[GET /api/waitlist] Supabase error:", error);
      return NextResponse.json(
        { error: "Something went wrong. Please try again." },
        { status: 500 }
      );
    }

    return NextResponse.json({ count: count ?? 0 }, { status: 200 });
  } catch (error) {
    console.error("[GET /api/waitlist] Unexpected error:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}

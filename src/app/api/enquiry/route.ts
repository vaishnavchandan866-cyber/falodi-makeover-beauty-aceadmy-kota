import { NextResponse } from "next/server";
import { getSupabaseAdmin, type Enquiry } from "@/lib/supabase";

export const runtime = "nodejs";

function isValid(body: Partial<Enquiry>): body is Enquiry {
  return (
    typeof body.name === "string" &&
    body.name.trim().length > 1 &&
    typeof body.phone === "string" &&
    body.phone.replace(/\D/g, "").length >= 10 &&
    typeof body.interest === "string" &&
    typeof body.message === "string"
  );
}

export async function POST(request: Request) {
  let body: Partial<Enquiry>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  if (!isValid(body)) {
    return NextResponse.json(
      { error: "Please provide a valid name, phone number and message." },
      { status: 422 },
    );
  }

  const enquiry: Enquiry = {
    name: body.name.trim(),
    phone: body.phone.trim(),
    interest: body.interest.trim() || "General enquiry",
    message: body.message.trim(),
    source: body.source?.trim() || "website",
  };

  const supabase = getSupabaseAdmin();

  // Graceful fallback: if Supabase isn't configured yet, accept the enquiry so
  // the UX works, and log it server-side for the developer to wire up later.
  if (!supabase) {
    console.info("[enquiry] Supabase not configured — received:", enquiry);
    return NextResponse.json(
      { ok: true, stored: false, message: "Enquiry received." },
      { status: 200 },
    );
  }

  const { error } = await supabase.from("enquiries").insert({
    name: enquiry.name,
    phone: enquiry.phone,
    interest: enquiry.interest,
    message: enquiry.message,
    source: enquiry.source,
  });

  if (error) {
    console.error("[enquiry] Supabase insert failed:", error.message);
    return NextResponse.json(
      { error: "Could not submit right now. Please WhatsApp us instead." },
      { status: 500 },
    );
  }

  return NextResponse.json({ ok: true, stored: true }, { status: 201 });
}

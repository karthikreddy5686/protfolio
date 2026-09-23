import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const mode = searchParams.get("hub.mode");
  const token = searchParams.get("hub.verify_token");
  const challenge = searchParams.get("hub.challenge");

  const MY_VERIFY_TOKEN = process.env.WHATSAPP_VERIFY_TOKEN || "RJ_Automation_Secret_2026";

  // Check if Meta's handshake matches your secret
  if (mode === "subscribe" && token === MY_VERIFY_TOKEN) {
    // Meta requires the raw challenge string returned with status 200
    return new Response(challenge, { status: 200 });
  }

  return new Response("Forbidden", { status: 403 });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // Log the incoming WhatsApp message payload
    console.log("WhatsApp Webhook Event:", JSON.stringify(body, null, 2));

    // Return 200 OK immediately so Meta doesn't retry delivery
    return NextResponse.json({ status: "EVENT_RECEIVED" }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: "Invalid Payload" }, { status: 500 });
  }
}

import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const mode = searchParams.get("hub.mode");
  const token = searchParams.get("hub.verify_token");
  const challenge = searchParams.get("hub.challenge");

  const MY_VERIFY_TOKEN =
    process.env.WHATSAPP_VERIFY_TOKEN || "RJ_Automation_Secret_2026";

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

    const entry = body?.entry?.[0];
    const change = entry?.changes?.[0];
    const value = change?.value;
    const message = value?.messages?.[0];

    if (message) {
      const phoneNumberId = value?.metadata?.phone_number_id;
      const senderPhone = message.from;
      const senderName = value?.contacts?.[0]?.profile?.name || "Customer";
      const messageText = message.text?.body || "";

      console.log(
        `[WhatsApp Inbound] From: ${senderName} (${senderPhone}) | Message: "${messageText}"`
      );

      const token = process.env.WHATSAPP_ACCESS_TOKEN;
      const pId = phoneNumberId || process.env.WHATSAPP_PHONE_NUMBER_ID;

      // Send auto-reply if enabled and credentials are available
      const autoReplyEnabled = process.env.ENABLE_AUTO_REPLY !== "false";
      if (autoReplyEnabled && token && pId && senderPhone && messageText) {
        const replyText =
          process.env.AUTO_REPLY_MESSAGE ||
          `Hello ${senderName}! 👋 Thank you for reaching out. We have received your message: "${messageText}". Our team will get back to you shortly.`;

        await fetch(`https://graph.facebook.com/v20.0/${pId}/messages`, {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            messaging_product: "whatsapp",
            recipient_type: "individual",
            to: senderPhone,
            type: "text",
            text: { preview_url: false, body: replyText },
          }),
        }).catch((err) => console.error("Auto-reply error:", err));
      }
    } else {
      console.log("WhatsApp Webhook Event:", JSON.stringify(body, null, 2));
    }

    // Return 200 OK immediately so Meta doesn't retry delivery
    return NextResponse.json({ status: "EVENT_RECEIVED" }, { status: 200 });
  } catch (error) {
    console.error("WhatsApp Webhook Error:", error);
    return NextResponse.json({ error: "Invalid Payload" }, { status: 500 });
  }
}

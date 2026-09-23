import {
  extractIncomingMessage,
  sendWhatsAppMessage,
  markMessageAsRead,
} from "./whatsapp-service.js";

export default async function handler(req, res) {
  // WhatsApp Webhook Verification (GET request from Meta)
  if (req.method === "GET") {
    const mode = req.query["hub.mode"];
    const token = req.query["hub.verify_token"];
    const challenge = req.query["hub.challenge"];

    const MY_VERIFY_TOKEN =
      process.env.WHATSAPP_VERIFY_TOKEN || "RJ_Automation_Secret_2026";

    // Check if Meta's handshake matches your secret
    if (mode === "subscribe" && token === MY_VERIFY_TOKEN) {
      // Meta requires the raw challenge string returned with status 200
      return res.status(200).send(challenge);
    }

    return res.status(403).send("Forbidden");
  }

  // Incoming WhatsApp Messages & Events (POST request from Meta)
  if (req.method === "POST") {
    try {
      const body = req.body;

      // Extract message details from Meta webhook payload
      const incoming = extractIncomingMessage(body);

      if (incoming) {
        const { phoneNumberId, senderPhone, senderName, messageText, messageId } =
          incoming;

        console.log(
          `[WhatsApp Inbound] From: ${senderName} (${senderPhone}) | Message: "${messageText}"`
        );

        // Mark incoming message as read
        if (messageId && phoneNumberId) {
          await markMessageAsRead({ messageId, phoneNumberId });
        }

        // Auto-reply feature (can be enabled/disabled via ENABLE_AUTO_REPLY env or active by default)
        const autoReplyEnabled = process.env.ENABLE_AUTO_REPLY !== "false";
        if (autoReplyEnabled && senderPhone && phoneNumberId && messageText) {
          const replyText =
            process.env.AUTO_REPLY_MESSAGE ||
            `Hello ${senderName}! 👋 Thank you for reaching out. We have received your message: "${messageText}". Our team will get back to you shortly.`;

          await sendWhatsAppMessage({
            to: senderPhone,
            message: replyText,
            phoneNumberId,
          });
        }
      } else {
        // Status updates (sent, delivered, read) or system webhooks
        console.log("WhatsApp Webhook Event:", JSON.stringify(body, null, 2));
      }

      // Return 200 OK immediately so Meta doesn't retry delivery
      return res.status(200).json({ status: "EVENT_RECEIVED" });
    } catch (error) {
      console.error("WhatsApp Webhook Error:", error);
      return res.status(500).json({ error: "Invalid Payload" });
    }
  }

  // Return 405 for any other HTTP method
  return res.status(405).json({ error: "Method Not Allowed" });
}

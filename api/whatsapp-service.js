/**
 * WhatsApp Cloud API Helper Service
 */

/**
 * Send a text message via WhatsApp Cloud API
 * @param {Object} options
 * @param {string} options.to - Recipient phone number with country code (e.g. "919876543210")
 * @param {string} options.message - Text content to send
 * @param {string} [options.phoneNumberId] - Meta Phone Number ID (optional if WHATSAPP_PHONE_NUMBER_ID env is set)
 */
export async function sendWhatsAppMessage({ to, message, phoneNumberId }) {
  const token = process.env.WHATSAPP_ACCESS_TOKEN;
  const pId = phoneNumberId || process.env.WHATSAPP_PHONE_NUMBER_ID;

  if (!token) {
    console.error("WhatsApp Error: WHATSAPP_ACCESS_TOKEN is not configured.");
    return { success: false, error: "Missing WHATSAPP_ACCESS_TOKEN" };
  }

  if (!pId) {
    console.error("WhatsApp Error: Phone Number ID is missing.");
    return { success: false, error: "Missing Phone Number ID" };
  }

  const url = `https://graph.facebook.com/v20.0/${pId}/messages`;

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        recipient_type: "individual",
        to: to,
        type: "text",
        text: {
          preview_url: false,
          body: message,
        },
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("Meta WhatsApp API Error:", JSON.stringify(data, null, 2));
      return { success: false, error: data };
    }

    return { success: true, data };
  } catch (err) {
    console.error("Failed to send WhatsApp message:", err);
    return { success: false, error: err.message };
  }
}

/**
 * Mark an incoming message as read (blue ticks)
 */
export async function markMessageAsRead({ messageId, phoneNumberId }) {
  const token = process.env.WHATSAPP_ACCESS_TOKEN;
  const pId = phoneNumberId || process.env.WHATSAPP_PHONE_NUMBER_ID;

  if (!token || !pId || !messageId) return;

  try {
    await fetch(`https://graph.facebook.com/v20.0/${pId}/messages`, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        status: "read",
        message_id: messageId,
      }),
    });
  } catch (err) {
    console.warn("Failed to mark message as read:", err.message);
  }
}

/**
 * Safely parse incoming Meta Webhook payload for WhatsApp
 */
export function extractIncomingMessage(body) {
  try {
    const entry = body?.entry?.[0];
    const change = entry?.changes?.[0];
    const value = change?.value;

    const phoneNumberId = value?.metadata?.phone_number_id;
    const contact = value?.contacts?.[0];
    const senderName = contact?.profile?.name || "Customer";

    const message = value?.messages?.[0];
    if (!message) {
      return null;
    }

    const messageType = message.type;
    const messageId = message.id;
    const senderPhone = message.from;
    let messageText = "";

    if (messageType === "text") {
      messageText = message.text?.body || "";
    } else if (messageType === "button") {
      messageText = message.button?.text || message.button?.payload || "";
    } else if (messageType === "interactive") {
      messageText =
        message.interactive?.button_reply?.title ||
        message.interactive?.list_reply?.title ||
        "";
    }

    return {
      phoneNumberId,
      senderPhone,
      senderName,
      messageId,
      messageType,
      messageText,
    };
  } catch (err) {
    console.error("Error extracting WhatsApp message:", err);
    return null;
  }
}

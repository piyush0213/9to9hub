import { type NextRequest, NextResponse } from "next/server"

// In-memory store for user sessions (temporary solution - use Redis for production)
const userSessions = new Map<string, any>()

const VERIFY_TOKEN = process.env.VERIFY_TOKEN || "9to9hub_verify_token"
const WHATSAPP_TOKEN = process.env.WHATSAPP_TOKEN || ""
const PHONE_NUMBER_ID = process.env.PHONE_NUMBER_ID || ""
const ADMIN_PHONE_NUMBER = process.env.ADMIN_PHONE_NUMBER || "919478460117"

// Webhook Verification (GET)
export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const mode = searchParams.get("hub.mode")
  const token = searchParams.get("hub.verify_token")
  const challenge = searchParams.get("hub.challenge")

  console.log("[v0] Webhook verification attempt - Mode:", mode, "Token:", token ? "provided" : "missing")

  // Verify the token
  if (mode === "subscribe" && token === VERIFY_TOKEN) {
    console.log("[v0] Webhook verified successfully")
    return new NextResponse(challenge, { status: 200 })
  }

  console.log("[v0] Webhook verification failed")
  return new NextResponse("Unauthorized", { status: 403 })
}

// Message Handler (POST)
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    console.log("[v0] Webhook received:", JSON.stringify(body, null, 2))

    // Handle incoming messages
    if (body.object === "whatsapp_business_account") {
      const entry = body.entry?.[0]
      const changes = entry?.changes?.[0]
      const value = changes?.value

      if (value?.messages) {
        for (const message of value.messages) {
          await handleIncomingMessage(message, value.contacts?.[0])
        }
      }

      if (value?.statuses) {
        // Handle delivery/read receipts if needed
        console.log("[v0] Message status update received")
      }
    }

    // Always return 200 to acknowledge webhook
    return NextResponse.json({ success: true }, { status: 200 })
  } catch (error) {
    console.error("[v0] Webhook error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

async function handleIncomingMessage(message: any, contact: any) {
  const fromNumber = message.from
  const messageId = message.id
  const timestamp = message.timestamp

  console.log(`[v0] Message from ${fromNumber}: ${JSON.stringify(message)}`)

  // Mark message as read
  await markMessageAsRead(messageId)

  // Get or create user session
  const session = userSessions.get(fromNumber) || { step: "GREETING", service: null }

  let botReply = ""
  let interactive = false

  // State machine logic
  if (message.type === "text") {
    const userText = message.text.body.toLowerCase().trim()

    if (
      session.step === "GREETING" ||
      userText.includes("hi") ||
      userText.includes("hello") ||
      userText.includes("start")
    ) {
      // Show main menu
      botReply = "Welcome to 9to9 Hub! 🎉\n\nHow can I help you today?\n\nPlease select a service:"
      interactive = true
      session.step = "WAITING_FOR_SERVICE"
      userSessions.set(fromNumber, session)

      await sendInteractiveList(fromNumber, "9to9 Hub Services", "Available Services", [
        { id: "train", title: "🚆 Train Ticket", description: "Book train tickets" },
        { id: "bus", title: "🚌 Bus Ticket", description: "Book bus tickets" },
        { id: "license", title: "🪪 Learning Licence", description: "Help with learning licence" },
        { id: "human", title: "👤 Talk to Human", description: "Connect with our team" },
      ])
      return
    }

    if (session.step === "WAITING_FOR_SERVICE") {
      // This shouldn't happen with interactive buttons, but handle text fallback
      if (userText.includes("train")) {
        session.service = "TRAIN"
        session.step = "WAITING_FOR_TRAIN_DATE"
        userSessions.set(fromNumber, session)

        await sendMessage(fromNumber, "📅 Please enter your travel date in DD/MM/YYYY format.\n\nExample: 15/12/2025")
        return
      } else if (userText.includes("bus")) {
        session.service = "BUS"
        session.step = "WAITING_FOR_BUS_DATE"
        userSessions.set(fromNumber, session)

        await sendMessage(fromNumber, "📅 Please enter your travel date in DD/MM/YYYY format.\n\nExample: 15/12/2025")
        return
      } else if (userText.includes("license") || userText.includes("licence")) {
        session.service = "LICENSE"
        session.step = "WAITING_FOR_STATE"
        userSessions.set(fromNumber, session)

        await sendMessage(fromNumber, "🗺️ Which state do you live in?\n\nExample: Delhi, Maharashtra, Karnataka")
        return
      } else if (userText.includes("human")) {
        await sendMessage(
          fromNumber,
          "👤 One of our team members will reach out to you shortly.\n\nAlternatively, you can call us at +919478460117 or visit our website.",
        )
        userSessions.delete(fromNumber)
        return
      }
    }

    if (session.step === "WAITING_FOR_TRAIN_DATE" || session.step === "WAITING_FOR_BUS_DATE") {
      session.date = userText
      session.step = session.service === "TRAIN" ? "WAITING_FOR_TRAIN_ROUTE" : "WAITING_FOR_BUS_ROUTE"
      userSessions.set(fromNumber, session)

      await sendMessage(
        fromNumber,
        `📍 Great! Now please enter your route.\n\nExample: Delhi to Bangalore\nor\nFrom: Delhi\nTo: Bangalore`,
      )
      return
    }

    if (session.step === "WAITING_FOR_TRAIN_ROUTE" || session.step === "WAITING_FOR_BUS_ROUTE") {
      session.route = userText

      // Complete ticket booking - forward to admin
      const orderSummary = `🔔 *NEW ORDER ALERT*
👤 *Customer:* +${fromNumber}
🛒 *Service:* ${session.service === "TRAIN" ? "Train Ticket" : "Bus Ticket"}
📅 *Date:* ${session.date}
📍 *Route:* ${session.route}`

      await sendMessage(
        fromNumber,
        `✅ Thanks! We have received your request.\n\nOur team will contact you shortly with available options and pricing.`,
      )

      await forwardToAdmin(orderSummary)

      userSessions.delete(fromNumber)
      return
    }

    if (session.step === "WAITING_FOR_STATE") {
      session.state = userText
      session.step = "WAITING_FOR_DOB"
      userSessions.set(fromNumber, session)

      await sendMessage(fromNumber, "📅 Please enter your Date of Birth in DD/MM/YYYY format.\n\nExample: 15/01/1990")
      return
    }

    if (session.step === "WAITING_FOR_DOB") {
      session.dob = userText

      // Complete license request - forward to admin
      const orderSummary = `🔔 *NEW ORDER ALERT*
👤 *Customer:* +${fromNumber}
🛒 *Service:* Learning Licence
🗺️ *State:* ${session.state}
📅 *Date of Birth:* ${session.dob}`

      await sendMessage(
        fromNumber,
        `✅ Thanks! We will process your learning licence application.\n\nOur team will contact you shortly with next steps.`,
      )

      await forwardToAdmin(orderSummary)

      userSessions.delete(fromNumber)
      return
    }
  }

  if (message.type === "interactive") {
    const buttonReply = message.interactive?.button_reply?.id || message.interactive?.list_reply?.id

    console.log("[v0] Interactive button pressed:", buttonReply)

    if (buttonReply === "train") {
      session.service = "TRAIN"
      session.step = "WAITING_FOR_TRAIN_DATE"
      userSessions.set(fromNumber, session)

      await sendMessage(fromNumber, "📅 Please enter your travel date in DD/MM/YYYY format.\n\nExample: 15/12/2025")
      return
    } else if (buttonReply === "bus") {
      session.service = "BUS"
      session.step = "WAITING_FOR_BUS_DATE"
      userSessions.set(fromNumber, session)

      await sendMessage(fromNumber, "📅 Please enter your travel date in DD/MM/YYYY format.\n\nExample: 15/12/2025")
      return
    } else if (buttonReply === "license") {
      session.service = "LICENSE"
      session.step = "WAITING_FOR_STATE"
      userSessions.set(fromNumber, session)

      await sendMessage(fromNumber, "🗺️ Which state do you live in?\n\nExample: Delhi, Maharashtra, Karnataka")
      return
    } else if (buttonReply === "human") {
      await sendMessage(
        fromNumber,
        "👤 One of our team members will reach out to you shortly.\n\nAlternatively, you can call us at +919478460117 or visit our website.",
      )
      userSessions.delete(fromNumber)
      return
    }
  }

  // Default response for unknown messages
  await sendMessage(
    fromNumber,
    "👋 Hello! I didn't understand that.\n\nType 'Hi' or 'Hello' to see available services, or talk to a human agent.",
  )
}

async function sendMessage(to: string, text: string): Promise<void> {
  try {
    console.log(`[v0] Sending text message to ${to}:`, text)

    const response = await fetch(`https://graph.instagram.com/v18.0/${PHONE_NUMBER_ID}/messages`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${WHATSAPP_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        to: to,
        type: "text",
        text: {
          body: text,
        },
      }),
    })

    if (!response.ok) {
      const error = await response.json()
      console.error("[v0] Error sending message:", error)
    } else {
      console.log("[v0] Message sent successfully")
    }
  } catch (error) {
    console.error("[v0] Error sending message:", error)
  }
}

async function sendInteractiveList(
  to: string,
  headerText: string,
  sectionTitle: string,
  rows: Array<{ id: string; title: string; description?: string }>,
): Promise<void> {
  try {
    console.log(`[v0] Sending interactive list to ${to}`)

    const response = await fetch(`https://graph.instagram.com/v18.0/${PHONE_NUMBER_ID}/messages`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${WHATSAPP_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        to: to,
        type: "interactive",
        interactive: {
          type: "list",
          header: {
            type: "text",
            text: headerText,
          },
          body: {
            text: "Please select an option:",
          },
          footer: {
            text: "Choose from below",
          },
          action: {
            button: "Options",
            sections: [
              {
                title: sectionTitle,
                rows: rows,
              },
            ],
          },
        },
      }),
    })

    if (!response.ok) {
      const error = await response.json()
      console.error("[v0] Error sending interactive message:", error)
    } else {
      console.log("[v0] Interactive message sent successfully")
    }
  } catch (error) {
    console.error("[v0] Error sending interactive message:", error)
  }
}

async function markMessageAsRead(messageId: string): Promise<void> {
  try {
    console.log(`[v0] Marking message ${messageId} as read`)

    await fetch(`https://graph.instagram.com/v18.0/${PHONE_NUMBER_ID}/messages`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${WHATSAPP_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        status: "read",
        message_id: messageId,
      }),
    })
  } catch (error) {
    console.error("[v0] Error marking message as read:", error)
  }
}

async function forwardToAdmin(summaryText: string): Promise<void> {
  try {
    console.log("[v0] Forwarding order to admin:", ADMIN_PHONE_NUMBER)

    const response = await fetch(`https://graph.instagram.com/v18.0/${PHONE_NUMBER_ID}/messages`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${WHATSAPP_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        to: ADMIN_PHONE_NUMBER,
        type: "text",
        text: {
          body: summaryText,
        },
      }),
    })

    if (!response.ok) {
      const error = await response.json()
      console.error("[v0] Error forwarding to admin:", error)
    } else {
      console.log("[v0] Order forwarded to admin successfully")
    }
  } catch (error) {
    console.error("[v0] Error forwarding to admin:", error)
  }
}

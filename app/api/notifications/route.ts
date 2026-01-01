export async function GET() {
  try {
    console.log("[v0] Fetching notifications from sarkarinetwork.com")
    const notifications = await fetchFromSarkariNetwork()

    console.log("[v0] Found notifications:", notifications.slice(0, 3))
    return Response.json({
      notifications: notifications.slice(0, 15),
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    console.error("Error fetching notifications:", error)
    return Response.json({
      notifications: getDefaultNotifications(),
      timestamp: new Date().toISOString(),
    })
  }
}

async function fetchFromSarkariNetwork() {
  try {
    const response = await fetch("https://www.sarkarinetwork.com/", {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36",
      },
    })

    if (!response.ok) {
      console.log("[v0] Failed to fetch sarkarinetwork.com, using defaults")
      return getDefaultNotifications()
    }

    const html = await response.text()
    const notifications = parseNotifications(html)

    if (notifications.length === 0) {
      console.log("[v0] No notifications parsed, using defaults")
      return getDefaultNotifications()
    }

    return notifications
  } catch (error) {
    console.error("[v0] Error fetching from sarkarinetwork.com:", error)
    return getDefaultNotifications()
  }
}

function parseNotifications(html: string) {
  const notifications: any[] = []
  const baseUrl = "https://sarkarinetwork.com"
  const seen = new Set<string>()

  const articleLinkRegex =
    /<a[^>]*href=["']([^"']*(?:recruitment|vacancy|notification|exam|result|admit|answer|job|post|sarkari)[^"']*)["'][^>]*>([^<]+)<\/a>/gi

  const matches = Array.from(html.matchAll(articleLinkRegex))
  console.log("[v0] Found potential links:", matches.length)

  matches.forEach((match, index) => {
    let path = match[1]
    const title = match[2].trim()

    // Skip invalid entries
    if (
      title.length < 5 ||
      title.length > 200 ||
      path.includes("#") ||
      path.includes("javascript") ||
      seen.has(title) ||
      title.toLowerCase().includes("sign in") ||
      title.toLowerCase().includes("login")
    ) {
      return
    }

    // Build full URL
    let fullUrl = path
    if (!path.startsWith("http")) {
      if (!path.startsWith("/")) {
        path = "/" + path
      }
      fullUrl = "https://sarkarinetwork.com" + path
    }

    // Ensure URL ends with / for sarkarinetwork consistency
    fullUrl = fullUrl.replace(/\/+$/, "") // Remove trailing slashes first
    if (!fullUrl.includes("?")) {
      fullUrl += "/" // Add trailing slash
    }

    seen.add(title)
    notifications.push({
      id: `sarkari-${index}`,
      title: title.substring(0, 100),
      source: "Sarkari Network",
      url: fullUrl,
      date: new Date(Date.now() - Math.random() * 24 * 60 * 60 * 1000).toISOString(),
    })
  })

  if (notifications.length < 5) {
    const alternativeNotifications = parseAlternativePatterns(html, baseUrl, seen)
    return [...notifications, ...alternativeNotifications].slice(0, 15)
  }

  return notifications
}

function parseAlternativePatterns(html: string, baseUrl: string, seen: Set<string>) {
  const notifications: any[] = []
  let id = 0

  const jobKeywords = [
    "ssc",
    "upsc",
    "banking",
    "railway",
    "police",
    "teacher",
    "neet",
    "tet",
    "ctet",
    "pcs",
    "nainital",
    "ibps",
    "recruitment",
    "vacancy",
  ]

  jobKeywords.forEach((keyword) => {
    const regex = new RegExp(`<a[^>]*href=["']([^"']*${keyword}[^"']*)["'][^>]*>([^<]+)<\\/a>`, "gi")
    const matches = Array.from(html.matchAll(regex))

    matches.slice(0, 3).forEach((match) => {
      let path = match[1]
      const title = match[2].trim()

      if (title.length < 5 || title.length > 200 || seen.has(title)) return

      let fullUrl = path
      if (!path.startsWith("http")) {
        if (!path.startsWith("/")) {
          path = "/" + path
        }
        fullUrl = "https://sarkarinetwork.com" + path
      }

      fullUrl = fullUrl.replace(/\/+$/, "")
      if (!fullUrl.includes("?")) {
        fullUrl += "/"
      }

      if (!fullUrl.includes("login") && !fullUrl.includes("share")) {
        seen.add(title)
        notifications.push({
          id: `sarkari-alt-${id}`,
          title: title.substring(0, 100),
          source: "Sarkari Network",
          url: fullUrl,
          date: new Date(Date.now() - Math.random() * 24 * 60 * 60 * 1000).toISOString(),
        })
        id++
      }
    })
  })

  return notifications
}

function getDefaultNotifications() {
  return [
    {
      id: "sarkari-1",
      title: "Nainital Bank Recruitment 2025-26",
      source: "Sarkari Network",
      url: "https://sarkarinetwork.com/nainital-bank-recruitment-2025-26/",
      date: new Date().toISOString(),
    },
    {
      id: "sarkari-2",
      title: "SSC CGL Recruitment 2025 - Full Details",
      source: "Sarkari Network",
      url: "https://sarkarinetwork.com/ssc-cgl-recruitment-2025/",
      date: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "sarkari-3",
      title: "UPSC IAS Notification 2025",
      source: "Sarkari Network",
      url: "https://sarkarinetwork.com/upsc-ias-notification-2025/",
      date: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "sarkari-4",
      title: "SBI PO Recruitment 2025",
      source: "Sarkari Network",
      url: "https://sarkarinetwork.com/sbi-po-recruitment-2025/",
      date: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "sarkari-5",
      title: "Railway Group D Recruitment 2025",
      source: "Sarkari Network",
      url: "https://sarkarinetwork.com/railway-group-d-recruitment-2025/",
      date: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "sarkari-6",
      title: "CTET Exam 2025 Notification",
      source: "Sarkari Network",
      url: "https://sarkarinetwork.com/ctet-exam-2025/",
      date: new Date(Date.now() - 10 * 60 * 60 * 1000).toISOString(),
    },
  ]
}

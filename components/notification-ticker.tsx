"use client"

import { useEffect, useState } from "react"
import { ChevronRight } from "lucide-react"

interface Notification {
  id: string
  title: string
  source: string
  url: string
  date: string
}

export function NotificationTicker() {
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const response = await fetch("/api/notifications")
        const data = await response.json()
        console.log("[v0] Notifications fetched:", data.notifications)
        setNotifications(data.notifications || [])
      } catch (error) {
        console.error("Failed to fetch notifications:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchNotifications()

    // Refresh notifications every 5 minutes
    const interval = setInterval(fetchNotifications, 5 * 60 * 1000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (notifications.length === 0) return

    const scrollInterval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % notifications.length)
    }, 5000)

    return () => clearInterval(scrollInterval)
  }, [notifications.length])

  const handleNotificationClick = (url: string) => {
    console.log("[v0] Opening notification URL:", url)
    window.open(url, "_blank", "noopener,noreferrer")
  }

  if (loading || notifications.length === 0) {
    return null
  }

  const current = notifications[currentIndex]
  const remaining = notifications.length - 1

  return (
    <div className="sticky top-16 z-40 bg-gradient-to-r from-[#884DB4]/90 to-[#884DB4]/90 backdrop-blur-sm border-b border-[#884DB4]/50">
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center gap-3">
          {/* Alert Badge */}
          <div className="flex-shrink-0 flex items-center gap-2 bg-white/20 px-3 py-1 rounded-full">
            <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
            <span className="text-xs font-semibold text-white">Live Update</span>
          </div>

          {/* Current Notification */}
          <div className="flex-1 min-w-0">
            <button
              onClick={() => handleNotificationClick(current.url)}
              className="group cursor-pointer flex items-center gap-2 hover:opacity-90 transition-opacity w-full text-left"
            >
              <span className="text-sm font-medium text-white truncate group-hover:underline">{current.title}</span>
              <span className="text-xs text-white/80 flex-shrink-0 ml-auto">{current.source}</span>
              <ChevronRight size={16} className="text-white flex-shrink-0" />
            </button>
          </div>

          {/* Notification Counter */}
          {remaining > 0 && (
            <div className="flex-shrink-0 text-xs text-white/90 font-medium px-2 py-1 bg-white/10 rounded">
              +{remaining} more
            </div>
          )}
        </div>

        {/* Progress Indicator */}
        <div className="mt-2 flex gap-1">
          {notifications.map((_, index) => (
            <div
              key={index}
              className={`h-1 flex-1 rounded-full transition-all ${
                index === currentIndex ? "bg-white" : "bg-white/30"
              }`}
            ></div>
          ))}
        </div>
      </div>
    </div>
  )
}

"use client"

import { useState, useEffect } from "react"
import ChatPanel from "@/components/chat/ChatPanel"
import { UserSidebar } from "@/components/sidebar/UserSidebar"

export default function UserChatPage() {
  const [activeSession, setActiveSession] = useState<string | null>(null)

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search)
      const sessionParam = params.get("session")
      if (sessionParam) {
        setActiveSession(sessionParam)
      }
    }
  }, [])

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg-base)", display: "flex" }}>
      <UserSidebar active="chat" />

      <div style={{ marginLeft: "256px", flex: 1, display: "flex", flexDirection: "column", height: "100vh" }}>
        <ChatPanel sessionId={activeSession} onSessionChange={setActiveSession} />
      </div>
    </div>
  )
}

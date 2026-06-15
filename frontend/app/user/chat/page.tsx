"use client"

import { useState, useCallback } from "react"
import ChatPanel from "@/components/chat/ChatPanel"
import { ThemeToggle } from "@/components/theme-toggle"
import { Brain, ArrowLeft } from "lucide-react"
import Link from "next/link"
import {
  getAllSessions, createSession, setActiveSessionId,
  onChatUpdate, deleteSession, type ChatSession,
} from "@/lib/chatHistoryStore"
import { useEffect } from "react"

export default function UserChatPage() {
  const [activeSession, setActiveSession] = useState<string | null>(null)
  const [sessions, setSessions] = useState<ChatSession[]>([])

  useEffect(() => {
    const load = () => setSessions(getAllSessions())
    load()
    const unsub = onChatUpdate(load)
    return unsub
  }, [])

  const handleNewChat = useCallback(() => {
    const s = createSession()
    setActiveSession(s.id)
    setActiveSessionId(s.id)
  }, [])

  const handleSelectChat = useCallback((id: string) => {
    setActiveSession(id)
    setActiveSessionId(id)
  }, [])

  return (
    <div style={{ display: "flex", height: "100vh", background: "var(--bg-base)", overflow: "hidden" }}>
      {/* Mini sidebar */}
      <div style={{ width: "260px", flexShrink: 0, display: "flex", flexDirection: "column", background: "var(--sidebar-bg)", borderRight: "1px solid var(--border-subtle)", backdropFilter: "blur(20px)" }}>
        {/* Header */}
        <div style={{ padding: "16px", borderBottom: "1px solid var(--border-subtle)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px" }}>
            <Link href="/user" style={{ color: "var(--text-muted)", display: "flex" }}>
              <ArrowLeft size={18} />
            </Link>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <div style={{ width: "32px", height: "32px", borderRadius: "9px", background: "var(--grad-primary)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 0 16px rgba(124,58,237,0.3)" }}>
                <Brain size={16} color="#fff" />
              </div>
              <div>
                <div style={{ fontSize: "14px", fontWeight: 700, color: "var(--text-primary)" }}>AI Chat</div>
                <div style={{ fontSize: "10px", color: "var(--violet-400)", fontWeight: 600 }}>RAG · llama3</div>
              </div>
            </div>
          </div>
          <button onClick={handleNewChat}
            style={{ width: "100%", padding: "10px", borderRadius: "10px", background: "var(--grad-primary)", border: "none", color: "#fff", fontSize: "13px", fontWeight: 600, cursor: "pointer", boxShadow: "0 0 16px rgba(124,58,237,0.3)", transition: "all 0.2s" }}
          >
            + New Chat
          </button>
        </div>

        {/* Sessions list */}
        <div style={{ flex: 1, overflowY: "auto", padding: "8px" }}>
          <p style={{ padding: "8px", fontSize: "10px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--text-muted)" }}>
            Recent Conversations
          </p>
          {sessions.length === 0 && (
            <p style={{ padding: "16px", fontSize: "12px", color: "var(--text-muted)", textAlign: "center" }}>No chats yet. Start one!</p>
          )}
          {sessions.map(s => (
            <button key={s.id} onClick={() => handleSelectChat(s.id)}
              style={{
                width: "100%", padding: "10px 12px", borderRadius: "8px", border: "none", textAlign: "left", cursor: "pointer", marginBottom: "2px",
                background: activeSession === s.id ? "rgba(139,92,246,0.12)" : "transparent",
                color: activeSession === s.id ? "var(--violet-300)" : "var(--text-muted)",
                fontSize: "13px", fontWeight: 500, transition: "all 0.15s",
                display: "flex", alignItems: "center", justifyContent: "space-between",
              }}
            >
              <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", flex: 1 }}>{s.title}</span>
              <button onClick={(e) => { e.stopPropagation(); deleteSession(s.id) }}
                style={{ background: "none", border: "none", color: "var(--text-muted)", cursor: "pointer", padding: "2px", opacity: 0.5, fontSize: "12px" }}>✕</button>
            </button>
          ))}
        </div>

        {/* Theme toggle */}
        <div style={{ padding: "12px", borderTop: "1px solid var(--border-subtle)" }}>
          <ThemeToggle />
        </div>
      </div>

      {/* Main chat area */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        <ChatPanel sessionId={activeSession} onSessionChange={setActiveSession} />
      </div>
    </div>
  )
}

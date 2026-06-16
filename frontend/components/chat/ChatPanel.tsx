"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import ChatComposer from "./ChatComposer"
import TypingDots from "./TypingDots"
import { cn } from "@/lib/utils"
import { Brain, Sparkles, AlertCircle, BookOpen, RotateCcw } from "lucide-react"
import {
  createSession,
  saveMessage,
  updateLastAssistantMessage,
  getSession,
  getActiveSessionId,
  setActiveSessionId,
  onChatUpdate,
  type ChatMessage as StoredMessage,
} from "@/lib/chatHistoryStore"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"

type Message = {
  role: "user" | "assistant"
  content: string
  sources?: string[]
  isError?: boolean
  timestamp?: Date
  isStreaming?: boolean
}

interface ChatPanelProps {
  className?: string
  sessionId?: string | null
  onSessionChange?: (id: string) => void
}

const SUGGESTED = [
  "💡 Explain database normalization in simple terms",
  "🚀 How do I improve my coding speed?",
  "🌿 Best practices for learning Java?",
  "🎯 Help me prepare for my SQL exam",
]

export default function ChatPanel({ className, sessionId: externalSessionId, onSessionChange }: ChatPanelProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "👋 Hi! I'm your **AI Study Assistant** powered by RAG.\n\nAsk me anything from your uploaded study material — Java, SQL, databases, and more!",
      timestamp: new Date(),
    },
  ])
  const [isTyping, setIsTyping] = useState(false)
  const [msgCount, setMsgCount] = useState(0)
  const [currentSessionId, setCurrentSessionId] = useState<string | null>(null)
  const bottomRef = useRef<HTMLDivElement | null>(null)
  const abortControllerRef = useRef<AbortController | null>(null)

  // Initialize or restore session
  useEffect(() => {
    const targetId = externalSessionId ?? getActiveSessionId()
    if (targetId) {
      const session = getSession(targetId)
      if (session && session.messages.length > 0) {
        setCurrentSessionId(targetId)
        setMessages(
          session.messages.map((m) => ({
            ...m,
            timestamp: new Date(m.timestamp),
          }))
        )
        setMsgCount(session.messages.filter((m) => m.role === "user").length)
        return
      }
    }
    // Start fresh session
    const newSession = createSession()
    setCurrentSessionId(newSession.id)
    onSessionChange?.(newSession.id)
  }, [externalSessionId]) // eslint-disable-line react-hooks/exhaustive-deps

  // Load session when external ID changes
  useEffect(() => {
    if (externalSessionId && externalSessionId !== currentSessionId) {
      const session = getSession(externalSessionId)
      if (session) {
        setCurrentSessionId(externalSessionId)
        setActiveSessionId(externalSessionId)
        if (session.messages.length > 0) {
          setMessages(
            session.messages.map((m) => ({
              ...m,
              timestamp: new Date(m.timestamp),
            }))
          )
          setMsgCount(session.messages.filter((m) => m.role === "user").length)
        } else {
          setMessages([
            {
              role: "assistant",
              content: "👋 Hi! I'm your **AI Study Assistant** powered by RAG.\n\nAsk me anything!",
              timestamp: new Date(),
            },
          ])
          setMsgCount(0)
        }
      }
    }
  }, [externalSessionId, currentSessionId])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages, isTyping])

  // Handle new chat
  const handleNewChat = useCallback(() => {
    // Abort any ongoing stream
    abortControllerRef.current?.abort()
    
    const newSession = createSession()
    setCurrentSessionId(newSession.id)
    setActiveSessionId(newSession.id)
    onSessionChange?.(newSession.id)
    setMessages([
      {
        role: "assistant",
        content: "👋 Hi! I'm your **AI Study Assistant** powered by RAG.\n\nAsk me anything!",
        timestamp: new Date(),
      },
    ])
    setMsgCount(0)
    setIsTyping(false)
  }, [onSessionChange])

  // ─── STREAMING SEND ───
  const handleSend = async (text: string) => {
    const question = text.trim()
    if (!question || isTyping) return

    // Ensure we have a session
    let sessId = currentSessionId
    if (!sessId) {
      const s = createSession()
      sessId = s.id
      setCurrentSessionId(sessId)
      onSessionChange?.(sessId)
    }

    setMsgCount((c) => c + 1)

    // Add user message
    const userMsg: Message = { role: "user", content: question, timestamp: new Date() }
    setMessages((prev) => [...prev, userMsg])

    // Save to localStorage
    saveMessage(sessId, {
      role: "user",
      content: question,
      timestamp: new Date().toISOString(),
    })

    setIsTyping(true)

    // Add streaming placeholder
    setMessages((prev) => [
      ...prev,
      { role: "assistant", content: "", isStreaming: true, timestamp: new Date() },
    ])

    // Save placeholder to localStorage so updates target the correct message
    saveMessage(sessId, {
      role: "assistant",
      content: "",
      timestamp: new Date().toISOString(),
    })

    // Create abort controller for this request
    const abortController = new AbortController()
    abortControllerRef.current = abortController

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question, stream: true }),
        signal: abortController.signal,
      })

      if (!res.ok) {
        let errMsg = "Server error"
        try {
          const errData = await res.json()
          errMsg = errData.error ?? errMsg
        } catch { /* ignore */ }
        throw new Error(errMsg)
      }

      if (!res.body) {
        throw new Error("No response stream available")
      }

      // ─── Read SSE Stream ───
      const reader = res.body.getReader()
      const decoder = new TextDecoder()
      let accumulated = ""
      let sources: string[] = []
      let buffer = ""

      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        buffer += decoder.decode(value, { stream: true })

        // Parse SSE lines
        const lines = buffer.split("\n")
        // Keep incomplete last line in buffer
        buffer = lines.pop() ?? ""

        for (const line of lines) {
          const trimmed = line.trim()
          if (!trimmed.startsWith("data: ")) continue

          const jsonStr = trimmed.slice(6)
          try {
            const data = JSON.parse(jsonStr)

            if (data.sources) {
              sources = data.sources
            }

            if (data.token) {
              accumulated += data.token
              // Update message in real-time
              setMessages((prev) => {
                const updated = [...prev]
                const last = updated[updated.length - 1]
                if (last.role === "assistant") {
                  updated[updated.length - 1] = {
                    ...last,
                    content: accumulated,
                    sources,
                    isStreaming: true,
                  }
                }
                return updated
              })
            }

            if (data.done) {
              // Finalize the message
              setMessages((prev) => {
                const updated = [...prev]
                const last = updated[updated.length - 1]
                if (last.role === "assistant") {
                  updated[updated.length - 1] = {
                    ...last,
                    content: accumulated,
                    sources,
                    isStreaming: false,
                  }
                }
                return updated
              })

              // Save final assistant message to localStorage via update
              updateLastAssistantMessage(sessId!, accumulated, sources)
            }

            if (data.error) {
              throw new Error(data.error)
            }
          } catch (parseErr) {
            // Skip malformed SSE lines silently
            if (parseErr instanceof Error && parseErr.message !== jsonStr) {
              // It's a re-thrown error from data.error, propagate it
              if (jsonStr.includes('"error"')) throw parseErr
            }
          }
        }
      }

      // If stream ended without explicit "done" event, finalize
      if (accumulated) {
        setMessages((prev) => {
          const updated = [...prev]
          const last = updated[updated.length - 1]
          if (last.role === "assistant" && last.isStreaming) {
            updated[updated.length - 1] = {
              ...last,
              content: accumulated,
              sources,
              isStreaming: false,
            }
          }
          return updated
        })

        // Save if not already saved
        updateLastAssistantMessage(sessId!, accumulated, sources)
      }
    } catch (err: unknown) {
      if ((err as Error).name === "AbortError") return // User cancelled

      const msg = err instanceof Error ? err.message : "Unknown error"
      const errorContent = `❌ ${msg}\n\nMake sure the RAG backend is running:\n\`uvicorn api:app --reload --port 8000\``

      setMessages((prev) => {
        const updated = [...prev]
        const lastIdx = updated.length - 1
        if (lastIdx >= 0 && updated[lastIdx].role === "assistant") {
          updated[lastIdx] = {
            role: "assistant",
            content: errorContent,
            isError: true,
            isStreaming: false,
            timestamp: new Date(),
          }
        }
        return updated
      })

      saveMessage(sessId!, {
        role: "assistant",
        content: errorContent,
        isError: true,
        timestamp: new Date().toISOString(),
      })
    } finally {
      setIsTyping(false)
      abortControllerRef.current = null
    }
  }

  const showEmpty = messages.length <= 1 && !isTyping

  return (
    <div
      className={cn("flex flex-col h-full", className)}
      style={{ background: "var(--bg-surface)" }}
    >
      {/* ── Header ── */}
      <div
        className="flex items-center gap-3 px-5 py-4 shrink-0"
        style={{
          borderBottom: "1px solid var(--border-subtle)",
          background: "var(--header-bg)",
          backdropFilter: "blur(16px)",
        }}
      >
        <div
          className="flex items-center justify-center w-9 h-9 rounded-xl"
          style={{ background: "var(--grad-primary)" }}
        >
          <Brain className="w-5 h-5 text-white" />
        </div>
        <div className="flex-1 min-w-0">
          <h2
            className="text-sm font-semibold leading-tight"
            style={{ color: "var(--text-primary)" }}
          >
            AI Study Assistant
          </h2>
          <p className="text-[11px]" style={{ color: "var(--text-muted)" }}>
            RAG · llama3 · {msgCount} question{msgCount !== 1 ? "s" : ""} asked
          </p>
        </div>
        <button
          onClick={handleNewChat}
          title="New Chat"
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition-all duration-200 hover:scale-105 active:scale-95"
          style={{
            background: "rgba(139,92,246,0.1)",
            border: "1px solid var(--border-subtle)",
            color: "var(--text-muted)",
            cursor: "pointer",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "rgba(139,92,246,0.2)"
            e.currentTarget.style.borderColor = "var(--border-glow)"
            e.currentTarget.style.color = "var(--violet-400)"
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "rgba(139,92,246,0.1)"
            e.currentTarget.style.borderColor = "var(--border-subtle)"
            e.currentTarget.style.color = "var(--text-muted)"
          }}
        >
          <RotateCcw className="w-3 h-3" />
          New Chat
        </button>
        <div
          className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-semibold"
          style={{
            background: "rgba(139,92,246,0.15)",
            color: "var(--violet-300)",
            border: "1px solid rgba(139,92,246,0.25)",
          }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          Online
        </div>
      </div>

      {/* ── Messages ── */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">

        {/* Empty state + suggested prompts */}
        {showEmpty && (
          <div className="flex flex-col items-center justify-center h-full gap-6 py-8 fade-up">
            <div
              className="flex items-center justify-center w-16 h-16 rounded-2xl"
              style={{ background: "rgba(139,92,246,0.15)", border: "1px solid var(--border-glow)" }}
            >
              <Sparkles className="w-8 h-8" style={{ color: "var(--violet-400)" }} />
            </div>
            <div className="text-center">
              <h3 className="text-base font-semibold mb-1" style={{ color: "var(--text-primary)" }}>
                Start Your Learning Journey
              </h3>
              <p className="text-sm" style={{ color: "var(--text-muted)" }}>
                Ask me anything about your studies. I&apos;m here to help!
              </p>
            </div>
            <div className="grid grid-cols-1 gap-2 w-full max-w-xs">
              {SUGGESTED.map((s, i) => (
                <button
                  key={i}
                  onClick={() => handleSend(s.replace(/^[\p{Emoji}\s]+/u, "").trim())}
                  className="text-left px-3 py-2.5 rounded-xl text-xs font-medium transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
                  style={{
                    background: "rgba(139,92,246,0.07)",
                    border: "1px solid var(--border-subtle)",
                    color: "var(--text-secondary)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "rgba(139,92,246,0.15)"
                    e.currentTarget.style.borderColor = "rgba(139,92,246,0.35)"
                    e.currentTarget.style.color = "var(--violet-300)"
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "rgba(139,92,246,0.07)"
                    e.currentTarget.style.borderColor = "var(--border-subtle)"
                    e.currentTarget.style.color = "var(--text-secondary)"
                  }}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Message list */}
        {!showEmpty &&
          messages.map((msg, i) => (
            <div
              key={i}
              className={`flex fade-up ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              style={{ animationDelay: `${Math.min(i * 30, 300)}ms` }}
            >
              {/* Avatar for assistant */}
              {msg.role === "assistant" && (
                <div
                  className="flex-shrink-0 w-7 h-7 rounded-lg flex items-center justify-center mr-2 mt-0.5"
                  style={{ background: "var(--grad-primary)" }}
                >
                  <Brain className="w-4 h-4 text-white" />
                </div>
              )}

              <div className="max-w-[78%] space-y-1">
                <div
                  className={`px-4 py-3 rounded-2xl text-sm whitespace-pre-wrap leading-relaxed ${
                    msg.isStreaming ? "streaming-cursor" : ""
                  }`}
                  style={
                    msg.role === "user"
                      ? {
                          background: "var(--grad-primary)",
                          color: "#fff",
                          borderBottomRightRadius: "4px",
                          boxShadow: "0 0 20px rgba(124,58,237,0.3)",
                        }
                      : msg.isError
                      ? {
                          background: "var(--error-bg)",
                          color: "var(--error-text)",
                          border: "1px solid var(--error-border)",
                          borderBottomLeftRadius: "4px",
                        }
                      : msg.content === "" && msg.isStreaming
                      ? {
                          background: "rgba(139,92,246,0.08)",
                          border: "1px solid var(--border-subtle)",
                          borderBottomLeftRadius: "4px",
                          color: "var(--text-secondary)",
                        }
                      : {
                          background: "var(--assistant-bubble-bg)",
                          border: "1px solid var(--border-subtle)",
                          color: "var(--text-primary)",
                          borderBottomLeftRadius: "4px",
                        }
                  }
                >
                  {msg.content === "" && msg.isStreaming ? (
                    <TypingDots />
                  ) : msg.role === "assistant" ? (
                    <div className="markdown-chat">
                      <ReactMarkdown remarkPlugins={[remarkGfm]}>
                        {msg.content}
                      </ReactMarkdown>
                    </div>
                  ) : (
                    msg.content
                  )}
                </div>

                {/* Source badges */}
                {msg.sources && msg.sources.length > 0 && (
                  <div className="flex flex-wrap gap-1 px-1">
                    <BookOpen
                      className="w-3 h-3 mt-0.5"
                      style={{ color: "var(--text-muted)" }}
                    />
                    {msg.sources.slice(0, 3).map((src, si) => (
                      <span
                        key={si}
                        className="text-[10px] px-1.5 py-0.5 rounded-full"
                        style={{
                          background: "rgba(139,92,246,0.12)",
                          color: "var(--violet-300)",
                          border: "1px solid rgba(139,92,246,0.2)",
                        }}
                      >
                        {src}
                      </span>
                    ))}
                  </div>
                )}

                {/* Error icon */}
                {msg.isError && (
                  <div className="flex items-center gap-1 px-1">
                    <AlertCircle className="w-3 h-3 text-red-400" />
                    <span className="text-[10px] text-red-400">Backend error</span>
                  </div>
                )}
              </div>
            </div>
          ))}

        <div ref={bottomRef} />
      </div>

      {/* ── Composer ── */}
      <div
        className="px-4 py-3 shrink-0"
        style={{
          borderTop: "1px solid var(--border-subtle)",
          background: "var(--composer-bg)",
          backdropFilter: "blur(12px)",
        }}
      >
        <ChatComposer onSend={handleSend} disabled={isTyping} />
      </div>
    </div>
  )
}
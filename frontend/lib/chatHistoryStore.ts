// lib/chatHistoryStore.ts
// Lightweight chat history manager using localStorage

export interface ChatMessage {
  role: "user" | "assistant"
  content: string
  sources?: string[]
  isError?: boolean
  timestamp: string
}

export interface ChatSession {
  id: string
  title: string
  messages: ChatMessage[]
  createdAt: string
  updatedAt: string
}

const STORAGE_KEY = "ai_chat_sessions"
const ACTIVE_SESSION_KEY = "ai_active_session"
const CHAT_UPDATE_EVENT = "chatHistoryUpdate"

// ─── Helpers ───
function generateId(): string {
  return `chat_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`
}

function generateTitle(firstMessage: string): string {
  const clean = firstMessage.replace(/^[\p{Emoji}\s]+/u, "").trim()
  return clean.length > 50 ? clean.slice(0, 50) + "…" : clean || "New Chat"
}

function broadcastUpdate() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(CHAT_UPDATE_EVENT))
  }
}

// ─── Core API ───

export function getAllSessions(): ChatSession[] {
  if (typeof window === "undefined") return []
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const sessions: ChatSession[] = JSON.parse(raw)
    return sessions.sort(
      (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    )
  } catch {
    return []
  }
}

export function getSession(id: string): ChatSession | null {
  const sessions = getAllSessions()
  return sessions.find((s) => s.id === id) ?? null
}

export function createSession(): ChatSession {
  const session: ChatSession = {
    id: generateId(),
    title: "New Chat",
    messages: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }

  const sessions = getAllSessions()
  sessions.unshift(session)
  saveSessions(sessions)
  setActiveSessionId(session.id)
  broadcastUpdate()
  return session
}

export function saveMessage(
  sessionId: string,
  message: ChatMessage
): ChatSession | null {
  const sessions = getAllSessions()
  const idx = sessions.findIndex((s) => s.id === sessionId)
  if (idx === -1) return null

  sessions[idx].messages.push(message)
  sessions[idx].updatedAt = new Date().toISOString()

  // Auto-title from first user message
  if (
    sessions[idx].title === "New Chat" &&
    message.role === "user" &&
    message.content.trim()
  ) {
    sessions[idx].title = generateTitle(message.content)
  }

  saveSessions(sessions)
  broadcastUpdate()
  return sessions[idx]
}

export function updateLastAssistantMessage(
  sessionId: string,
  content: string,
  sources?: string[]
): void {
  const sessions = getAllSessions()
  const idx = sessions.findIndex((s) => s.id === sessionId)
  if (idx === -1) return

  const msgs = sessions[idx].messages
  for (let i = msgs.length - 1; i >= 0; i--) {
    if (msgs[i].role === "assistant") {
      msgs[i].content = content
      if (sources) msgs[i].sources = sources
      break
    }
  }

  sessions[idx].updatedAt = new Date().toISOString()
  saveSessions(sessions)
  broadcastUpdate()
}

export function deleteSession(id: string): void {
  const sessions = getAllSessions().filter((s) => s.id !== id)
  saveSessions(sessions)

  // Clear active if deleted
  if (getActiveSessionId() === id) {
    clearActiveSessionId()
  }
  broadcastUpdate()
}

export function clearAllSessions(): void {
  if (typeof window === "undefined") return
  localStorage.removeItem(STORAGE_KEY)
  clearActiveSessionId()
  broadcastUpdate()
}

export function updateSessionTitle(id: string, title: string): void {
  const sessions = getAllSessions()
  const idx = sessions.findIndex((s) => s.id === id)
  if (idx === -1) return
  sessions[idx].title = title
  saveSessions(sessions)
  broadcastUpdate()
}

// ─── Active Session ───

export function getActiveSessionId(): string | null {
  if (typeof window === "undefined") return null
  return localStorage.getItem(ACTIVE_SESSION_KEY)
}

export function setActiveSessionId(id: string): void {
  if (typeof window === "undefined") return
  localStorage.setItem(ACTIVE_SESSION_KEY, id)
}

export function clearActiveSessionId(): void {
  if (typeof window === "undefined") return
  localStorage.removeItem(ACTIVE_SESSION_KEY)
}

// ─── Event Subscription ───

export function onChatUpdate(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {}
  const handler = () => callback()
  window.addEventListener(CHAT_UPDATE_EVENT, handler)
  return () => window.removeEventListener(CHAT_UPDATE_EVENT, handler)
}

// ─── Internal ───

function saveSessions(sessions: ChatSession[]): void {
  if (typeof window === "undefined") return
  try {
    // Keep max 50 sessions to avoid localStorage overflow
    const trimmed = sessions.slice(0, 50)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmed))
  } catch (e) {
    console.warn("Failed to save chat sessions:", e)
    // If quota exceeded, remove oldest sessions
    if (sessions.length > 10) {
      const trimmed = sessions.slice(0, 10)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmed))
    }
  }
}

// lib/chatStore.ts
// localStorage-backed conversation manager with cross-component sync

export type Message = {
  role: "user" | "assistant"
  content: string
  sources?: string[]
  isError?: boolean
  timestamp: string  // ISO string
}

export type Conversation = {
  id: string
  title: string
  messages: Message[]
  createdAt: string
  updatedAt: string
}

const STORAGE_KEY = "chat_history"
const ACTIVE_KEY  = "active_conversation_id"
const EVENT_NAME  = "chat-store-updated"

// ── Helpers ──

function genId(): string {
  return `conv_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`
}

function titleFromMessage(msg: string): string {
  const clean = msg.replace(/^[\p{Emoji}\s]+/u, "").trim()
  return clean.length > 50 ? clean.slice(0, 47) + "…" : clean || "New Chat"
}

function emit() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(EVENT_NAME))
  }
}

// ── CRUD ──

export function getConversations(): Conversation[] {
  if (typeof window === "undefined") return []
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const convos: Conversation[] = JSON.parse(raw)
    return convos.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
  } catch {
    return []
  }
}

export function getConversation(id: string): Conversation | null {
  return getConversations().find(c => c.id === id) ?? null
}

export function getActiveConversationId(): string | null {
  if (typeof window === "undefined") return null
  return localStorage.getItem(ACTIVE_KEY)
}

export function setActiveConversationId(id: string | null) {
  if (typeof window === "undefined") return
  if (id) localStorage.setItem(ACTIVE_KEY, id)
  else localStorage.removeItem(ACTIVE_KEY)
  emit()
}

export function createConversation(): Conversation {
  const now = new Date().toISOString()
  const conv: Conversation = {
    id: genId(),
    title: "New Chat",
    messages: [],
    createdAt: now,
    updatedAt: now,
  }
  const all = getConversations()
  all.unshift(conv)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(all))
  setActiveConversationId(conv.id)
  emit()
  return conv
}

export function saveMessages(conversationId: string, messages: Message[]) {
  const all = getConversations()
  const idx = all.findIndex(c => c.id === conversationId)
  if (idx === -1) return

  all[idx].messages = messages
  all[idx].updatedAt = new Date().toISOString()

  // Auto-title from first user message
  if (all[idx].title === "New Chat") {
    const firstUser = messages.find(m => m.role === "user")
    if (firstUser) all[idx].title = titleFromMessage(firstUser.content)
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(all))
  emit()
}

export function deleteConversation(id: string) {
  let all = getConversations()
  all = all.filter(c => c.id !== id)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(all))

  if (getActiveConversationId() === id) {
    setActiveConversationId(all.length > 0 ? all[0].id : null)
  }
  emit()
}

// ── Event subscription ──

export function onChatStoreUpdate(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {}
  const handler = () => callback()
  window.addEventListener(EVENT_NAME, handler)
  return () => window.removeEventListener(EVENT_NAME, handler)
}

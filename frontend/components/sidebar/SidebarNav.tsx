"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState, useEffect } from "react"
import {
  LayoutDashboard, MessageSquare, FileText, History,
  Brain, BookMarked, ChevronLeft, ChevronRight,
  User, Settings, Sparkles, MessageCircle, Plus, Trash2,
} from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"
import {
  getAllSessions, onChatUpdate, deleteSession,
  setActiveSessionId, type ChatSession,
} from "@/lib/chatHistoryStore"

const navItems = [
  { name: "Dashboard",    href: "/dashboard",  icon: LayoutDashboard },
  { name: "AI Chat",      href: "/chat",       icon: MessageSquare },
  { name: "Smart Notes",  href: "/notes",      icon: FileText },
  { name: "Practice MCQs",href: "/practice",   icon: Brain },
  { name: "History",      href: "/history",     icon: History },
  { name: "Bookmarks",    href: "/bookmarks",  icon: BookMarked },
]

const bottomItems = [
  { name: "Profile",  href: "/profile",  icon: User },
  { name: "Settings", href: "/settings", icon: Settings },
]

interface SidebarNavProps {
  onSelectChat?: (sessionId: string) => void
  onNewChat?: () => void
}

export function SidebarNav({ onSelectChat, onNewChat }: SidebarNavProps) {
  const pathname = usePathname()
  const [collapsed, setCollapsed] = useState(false)
  const [recentChats, setRecentChats] = useState<ChatSession[]>([])

  // Load and listen for chat history updates
  useEffect(() => {
    const loadChats = () => { setRecentChats(getAllSessions().slice(0, 5)) }
    loadChats()
    const unsub = onChatUpdate(loadChats)
    return unsub
  }, [])

  const handleDeleteChat = (e: React.MouseEvent, id: string) => {
    e.stopPropagation(); e.preventDefault()
    deleteSession(id)
  }

  return (
    <aside
      className="relative flex flex-col h-full transition-all duration-300 ease-in-out"
      style={{
        width: collapsed ? "64px" : "240px",
        background: "var(--sidebar-bg)",
        borderRight: "1px solid var(--border-subtle)",
        backdropFilter: "blur(24px)",
      }}
    >
      {/* Ambient glow */}
      <div className="absolute top-0 left-0 right-0 h-40 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at 50% -20%, rgba(139,92,246,0.15) 0%, transparent 70%)" }}
      />

      {/* Brand */}
      <div className={`flex items-center gap-3 px-3 py-5 mb-1 relative ${collapsed ? "justify-center" : ""}`}>
        <div className="flex-shrink-0 w-9 h-9 rounded-xl flex items-center justify-center shadow-lg"
          style={{ background: "var(--grad-primary)", boxShadow: "0 0 20px rgba(139,92,246,0.4)" }}>
          <Sparkles className="w-4 h-4 text-white" />
        </div>
        {!collapsed && (
          <div className="overflow-hidden">
            <p className="text-sm font-bold leading-tight tracking-tight" style={{ color: "var(--text-primary)" }}>AI Study Platform</p>
            <p className="text-[10px] font-semibold tracking-widest uppercase" style={{ color: "var(--violet-400)" }}>RAG · llama3</p>
          </div>
        )}
      </div>

      <div className="mx-3 mb-3 h-px" style={{ background: "var(--border-subtle)" }} />

      {/* Navigation */}
      <nav className="px-2 space-y-0.5 overflow-hidden">
        {!collapsed && (
          <p className="px-3 mb-2 text-[10px] font-semibold tracking-widest uppercase" style={{ color: "var(--text-muted)" }}>Menu</p>
        )}
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href || pathname.startsWith(item.href + "/")
          return (
            <Link key={item.name} href={item.href} title={collapsed ? item.name : undefined}
              className={`group relative flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 ${collapsed ? "justify-center" : ""}`}
              style={isActive
                ? { background: "rgba(139,92,246,0.15)", color: "var(--violet-300)", boxShadow: "inset 0 0 0 1px rgba(139,92,246,0.25)" }
                : { color: "var(--text-muted)" }
              }
              onMouseEnter={(e) => { if (isActive) return; e.currentTarget.style.background = "rgba(255,255,255,0.04)"; e.currentTarget.style.color = "var(--text-primary)" }}
              onMouseLeave={(e) => { if (isActive) return; e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "var(--text-muted)" }}
            >
              {isActive && !collapsed && (
                <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 rounded-r-full" style={{ background: "var(--violet-500)" }} />
              )}
              <Icon className="flex-shrink-0 h-[18px] w-[18px] transition-colors" style={{ color: isActive ? "var(--violet-400)" : "inherit" }} />
              {!collapsed && <span className="truncate">{item.name}</span>}
              {isActive && collapsed && (
                <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full" style={{ background: "var(--violet-500)" }} />
              )}
            </Link>
          )
        })}
      </nav>

      {/* Recent Chats */}
      {!collapsed && recentChats.length > 0 && (
        <div className="px-2 mt-4">
          <div className="flex items-center justify-between px-3 mb-2">
            <p className="text-[10px] font-semibold tracking-widest uppercase" style={{ color: "var(--text-muted)" }}>Recent Chats</p>
            {onNewChat && (
              <button onClick={onNewChat} title="New Chat"
                className="p-1 rounded-md transition-colors" style={{ color: "var(--text-muted)", cursor: "pointer", background: "transparent", border: "none" }}
                onMouseEnter={(e) => { e.currentTarget.style.color = "var(--violet-400)"; e.currentTarget.style.background = "rgba(139,92,246,0.1)" }}
                onMouseLeave={(e) => { e.currentTarget.style.color = "var(--text-muted)"; e.currentTarget.style.background = "transparent" }}
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
          <div className="space-y-0.5">
            {recentChats.map((chat) => (
              <div key={chat.id}
                onClick={() => { setActiveSessionId(chat.id); onSelectChat?.(chat.id) }}
                className="group w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium transition-all duration-150 text-left"
                style={{ color: "var(--text-muted)", background: "transparent", border: "none", cursor: "pointer" }}
                onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(139,92,246,0.08)"; e.currentTarget.style.color = "var(--text-secondary)" }}
                onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "var(--text-muted)" }}
              >
                <MessageCircle className="w-3.5 h-3.5 flex-shrink-0" style={{ color: "var(--violet-400)", opacity: 0.6 }} />
                <span className="truncate flex-1">{chat.title}</span>
                <button
                  onClick={(e) => handleDeleteChat(e, chat.id)}
                  className="opacity-0 group-hover:opacity-100 p-0.5 rounded transition-opacity"
                  style={{ color: "var(--text-muted)", background: "none", border: "none", cursor: "pointer" }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = "#f87171" }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = "var(--text-muted)" }}
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Spacer */}
      <div className="flex-1" />

      {/* Bottom */}
      <div className="px-2 pb-4 space-y-0.5">
        <div className="mx-1 mb-3 h-px" style={{ background: "var(--border-subtle)" }} />

        {/* Theme Toggle */}
        <div className="px-1 mb-2">
          <ThemeToggle collapsed={collapsed} />
        </div>

        {bottomItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href
          return (
            <Link key={item.name} href={item.href} title={collapsed ? item.name : undefined}
              className={`group flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 ${collapsed ? "justify-center" : ""}`}
              style={isActive ? { background: "rgba(139,92,246,0.15)", color: "var(--violet-300)" } : { color: "var(--text-muted)" }}
              onMouseEnter={(e) => { if (isActive) return; e.currentTarget.style.background = "rgba(255,255,255,0.04)"; e.currentTarget.style.color = "var(--text-primary)" }}
              onMouseLeave={(e) => { if (isActive) return; e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "var(--text-muted)" }}
            >
              <Icon className="flex-shrink-0 h-[18px] w-[18px]" />
              {!collapsed && <span>{item.name}</span>}
            </Link>
          )
        })}
      </div>

      {/* Collapse toggle */}
      <button onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-8 z-10 w-6 h-6 rounded-full flex items-center justify-center transition-all duration-200"
        style={{ background: "var(--bg-elevated)", border: "1px solid var(--border-glow)", color: "var(--violet-400)", boxShadow: "0 0 12px rgba(139,92,246,0.2)" }}
        onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(139,92,246,0.2)"; e.currentTarget.style.boxShadow = "0 0 20px rgba(139,92,246,0.4)" }}
        onMouseLeave={(e) => { e.currentTarget.style.background = "var(--bg-elevated)"; e.currentTarget.style.boxShadow = "0 0 12px rgba(139,92,246,0.2)" }}
      >
        {collapsed ? <ChevronRight className="w-3 h-3" /> : <ChevronLeft className="w-3 h-3" />}
      </button>
    </aside>
  )
}
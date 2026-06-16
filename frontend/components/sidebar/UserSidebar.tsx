"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { 
  Home, MessageCircle, Target, BookOpen, History, BarChart3, Settings,
  Brain, User, Folder, CalendarCheck, Layers, LogOut
} from "lucide-react"

import { getAvatarUrl } from "@/lib/avatar"

interface MenuItem {
  id: string
  label: string
  icon: any
  href: string
}

export function UserSidebar({ active }: { active: string }) {
  const pathname = usePathname()
  const [userProfile, setUserProfile] = useState({ name: "Student", email: "student@example.com", avatarUrl: "" })

  useEffect(() => {
    const stored = localStorage.getItem("user")
    if (stored) {
      try {
        const parsed = JSON.parse(stored)
        const email = parsed.email || ""
        const name = parsed.name || "Student"
        const avatarUrl = getAvatarUrl(email)
        setUserProfile({ name, email, avatarUrl })
      } catch (e) {
        console.error(e)
      }
    }
  }, [])

  const menuItems: MenuItem[] = [
    { id: "dashboard", label: "Dashboard", icon: Home, href: "/user" },
    { id: "chat", label: "AI Chat", icon: MessageCircle, href: "/user/chat" },
    { id: "documents", label: "RAG Hub", icon: Folder, href: "/user/documents" },
    { id: "practice", label: "Practice", icon: Target, href: "/user/practice" },
    { id: "notes", label: "Smart Notes", icon: BookOpen, href: "/user/notes" },
    { id: "history", label: "History", icon: History, href: "/user/history" },
    { id: "analytics", label: "Analytics", icon: BarChart3, href: "/user/analytics" },
    { id: "settings", label: "Settings", icon: Settings, href: "/user/settings" },
  ]

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn")
    window.location.href = "/"
  }

  return (
    <div style={{ 
      position: "fixed", 
      left: 0, 
      top: 0, 
      height: "100vh", 
      width: "256px", 
      borderRight: "1px solid var(--border-subtle)", 
      background: "var(--sidebar-bg)", 
      backdropFilter: "blur(20px)", 
      zIndex: 50,
      display: "flex",
      flexDirection: "column"
    }}>
      <div style={{ padding: "24px", display: "flex", flexDirection: "column", height: "100%" }}>
        {/* Logo Header */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "24px" }}>
          <div style={{ 
            width: "36px", 
            height: "36px", 
            borderRadius: "10px", 
            background: "var(--grad-primary)", 
            display: "flex", 
            alignItems: "center", 
            justifyContent: "center", 
            boxShadow: "0 0 16px rgba(124, 58, 237, 0.4)" 
          }}>
            <Brain className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="glow-text" style={{ fontSize: "16px", fontWeight: 800, margin: 0 }}>AI Study Portal</h1>
            <span style={{ fontSize: "9px", color: "var(--violet-400)", fontWeight: 700, letterSpacing: "0.05em" }}>COGNITIVE WORKSPACE</span>
          </div>
        </div>

        {/* Navigation Items */}
        <nav style={{ display: "flex", flexDirection: "column", gap: "4px", flex: 1, overflowY: "auto", paddingRight: "4px" }}>
          {menuItems.map((item) => {
            const isSelected = active === item.id || pathname === item.href
            return (
              <Link 
                key={item.id} 
                href={item.href}
                style={{ 
                  width: "100%", 
                  display: "flex", 
                  alignItems: "center", 
                  gap: "12px", 
                  padding: "10px 14px", 
                  borderRadius: "10px", 
                  fontSize: "13.5px", 
                  fontWeight: 600, 
                  cursor: "pointer", 
                  textDecoration: "none",
                  transition: "all 0.2s", 
                  background: isSelected ? "var(--grad-primary)" : "transparent", 
                  color: isSelected ? "#fff" : "var(--text-muted)",
                  boxShadow: isSelected ? "0 4px 12px rgba(124, 58, 237, 0.2)" : "none"
                }}
                className={!isSelected ? "sidebar-hover-item" : ""}
              >
                <item.icon className="h-4.5 w-4.5 flex-shrink-0" />
                <span>{item.label}</span>
              </Link>
            )
          })}
        </nav>

        {/* Footer actions */}
        <div style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: "16px" }}>


          {/* User profile details */}
          <div style={{ 
            padding: "12px", 
            borderRadius: "12px", 
            background: "var(--hover-overlay)", 
            border: "1px solid var(--border-subtle)", 
            display: "flex", 
            alignItems: "center", 
            gap: "10px" 
          }}>
            <div style={{ 
              width: "36px", 
              height: "36px", 
              borderRadius: "8px", 
              background: "var(--grad-primary)", 
              display: "flex", 
              alignItems: "center", 
              justifyContent: "center", 
              overflow: "hidden", 
              flexShrink: 0 
            }}>
              {userProfile.avatarUrl ? (
                <img src={userProfile.avatarUrl} alt="profile" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              ) : (
                <User className="h-5 w-5 text-white" />
              )}
            </div>
            <div style={{ minWidth: 0, flex: 1 }}>
              <div style={{ 
                fontSize: "13px", 
                fontWeight: 700, 
                color: "var(--text-primary)", 
                whiteSpace: "nowrap", 
                overflow: "hidden", 
                textOverflow: "ellipsis" 
              }}>{userProfile.name}</div>
              <div style={{ 
                fontSize: "10px", 
                color: "var(--text-muted)", 
                whiteSpace: "nowrap", 
                overflow: "hidden", 
                textOverflow: "ellipsis" 
              }}>{userProfile.email}</div>
            </div>
            <button 
              onClick={handleLogout} 
              style={{ 
                background: "none", 
                border: "none", 
                padding: "6px", 
                cursor: "pointer", 
                color: "var(--error-text)",
                borderRadius: "6px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              }}
              title="Logout"
              className="logout-hover"
            >
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </div>
      <style>{`
        .sidebar-hover-item:hover {
          background: var(--hover-overlay) !important;
          color: var(--text-primary) !important;
        }
        .logout-hover:hover {
          background: rgba(239, 68, 68, 0.08);
        }
      `}</style>
    </div>
  )
}

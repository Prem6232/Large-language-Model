"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { 
  Settings, Brain, Target, BookOpen, History, BarChart3, Home, MessageCircle, User, Activity, ShieldAlert, CheckCircle, Database, Server
} from "lucide-react"

import { getAvatarUrl } from "@/lib/avatar"
import { UserSidebar } from "@/components/sidebar/UserSidebar"
import { clearAllSessions } from "@/lib/chatHistoryStore"
import { useTheme } from "next-themes"

export default function SettingsPage() {
  const [userProfile, setUserProfile] = useState({ name: "Student", email: "student@example.com", avatarUrl: "" })
  const [tempName, setTempName] = useState("")
  const [tempEmail, setTempEmail] = useState("")
  const { theme, setTheme } = useTheme()
  const [saveSuccess, setSaveSuccess] = useState(false)
  const [ragHealth, setRagHealth] = useState({ status: "offline", chunks: 0, model: "N/A", ollamaConnected: false })

  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: Home, href: "/user" },
    { id: "chat", label: "AI Chat", icon: MessageCircle, href: "/user/chat" },
    { id: "practice", label: "Practice", icon: Target, href: "/user/practice" },
    { id: "notes", label: "Smart Notes", icon: BookOpen, href: "/user/notes" },
    { id: "history", label: "History", icon: History, href: "/user/history" },
    { id: "analytics", label: "Analytics", icon: BarChart3, href: "/user/analytics" },
    { id: "settings", label: "Settings", icon: Settings, href: "/user/settings" },
  ]

  useEffect(() => {
    const stored = localStorage.getItem("user")
    if (stored) {
      try {
        const parsed = JSON.parse(stored)
        const email = parsed.email || ""
        const name = parsed.name || "Student"
        const avatarUrl = getAvatarUrl(email)
        setUserProfile({ name, email, avatarUrl })
        setTempName(name)
        setTempEmail(email)
      } catch (e) {
        console.error(e)
      }
    }

    const checkHealth = async () => {
      try {
        const res = await fetch("http://localhost:8000/health", { signal: AbortSignal.timeout(3000) })
        if (res.ok) {
          const data = await res.json()
          setRagHealth({
            status: "online",
            chunks: data.chunks_loaded,
            model: data.model_llm,
            ollamaConnected: data.ollama_connected
          })
        }
      } catch (e) {}
    }
    checkHealth()
  }, [])

  const handleSaveProfile = () => {
    if (!tempName.trim() || !tempEmail.trim()) return
    const stored = localStorage.getItem("user")
    let parsed = {}
    if (stored) parsed = JSON.parse(stored)
    
    const updated = {
      ...parsed,
      name: tempName,
      email: tempEmail
    }
    localStorage.setItem("user", JSON.stringify(updated))
    setUserProfile({
      name: tempName,
      email: tempEmail,
      avatarUrl: getAvatarUrl(tempEmail)
    })
    setSaveSuccess(true)
    setTimeout(() => setSaveSuccess(false), 3000)
  }

  const handleResetStorage = () => {
    if (confirm("Are you sure you want to clear your chat history? This deletes all your local AI discussions.")) {
      clearAllSessions()
      alert("Local AI study database has been cleared.")
    }
  }

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg-base)" }}>
      <UserSidebar active="settings" />

      {/* Main Content */}
      <div style={{ marginLeft: "256px" }}>
        {/* Header */}
        <div style={{ borderBottom: "1px solid var(--border-subtle)", background: "var(--header-bg)", backdropFilter: "blur(20px)" }}>
          <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "16px 24px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <Settings className="h-8 w-8" style={{ color: "var(--violet-400)" }} />
              <h2 className="glow-text" style={{ fontSize: "24px", fontWeight: 700 }}>System Settings</h2>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
              <Badge style={{ background: "rgba(52, 211, 153, 0.12)", color: "#34d399", border: "1px solid rgba(52, 211, 153, 0.2)" }}>
                <Activity className="h-3 w-3 mr-1" /> Active Session
              </Badge>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", padding: "4px 12px", borderRadius: "12px", background: "var(--hover-overlay)", border: "1px solid var(--border-subtle)" }}>
                <div style={{ width: "28px", height: "28px", borderRadius: "6px", background: "var(--grad-primary)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
                  {userProfile.avatarUrl ? (
                    <img src={userProfile.avatarUrl} alt="profile" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  ) : (
                    <User className="h-4 w-4 text-white" />
                  )}
                </div>
                <span style={{ fontSize: "13px", fontWeight: 600, color: "var(--text-primary)" }}>{userProfile.name}</span>
              </div>
            </div>
          </div>
        </div>

        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "32px 24px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: "24px" }}>
            
            {/* Left Column — Account & Appearance */}
            <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
              {/* Account Card */}
              <Card className="border border-blue-800/30 bg-slate-800/50">
                <CardHeader>
                  <CardTitle className="text-white text-md">Account Settings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {saveSuccess && (
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", padding: "10px 14px", borderRadius: "8px", background: "rgba(52,211,153,0.12)", border: "1px solid rgba(52,211,153,0.2)", color: "#34d399", fontSize: "13px" }}>
                      <CheckCircle className="h-4 w-4" /> Profile saved successfully!
                    </div>
                  )}
                  <div className="space-y-2">
                    <label className="text-xs text-gray-400 font-bold block">Display Name</label>
                    <Input value={tempName} onChange={e => setTempName(e.target.value)} className="bg-slate-700/50 border-blue-800/30 text-white" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs text-gray-400 font-bold block">Email Address (Linked to Gravatar)</label>
                    <Input value={tempEmail} onChange={e => setTempEmail(e.target.value)} className="bg-slate-700/50 border-blue-800/30 text-white" />
                  </div>
                  <Button onClick={handleSaveProfile} className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold">
                    Save Changes
                  </Button>
                </CardContent>
              </Card>

              {/* Theme Selector */}
              <Card className="border border-blue-800/30 bg-slate-800/50">
                <CardHeader>
                  <CardTitle className="text-white text-md">Appearance Settings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div style={{ display: "flex", gap: "12px" }}>
                    <Button onClick={() => setTheme("light")} variant={theme === "light" ? "default" : "outline"} className={theme === "light" ? "bg-indigo-600 text-white" : "border-blue-800/30 text-gray-300"}>
                      Light Theme
                    </Button>
                    <Button onClick={() => setTheme("dark")} variant={theme === "dark" ? "default" : "outline"} className={theme === "dark" ? "bg-indigo-600 text-white" : "border-blue-800/30 text-gray-300"}>
                      Dark Theme
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Column — RAG & Reset */}
            <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
              {/* RAG Connection Settings */}
              <Card className="border border-blue-800/30 bg-slate-800/50">
                <CardHeader>
                  <CardTitle className="text-white text-md flex items-center gap-2">
                    <Server className="h-5 w-5 text-indigo-400" /> API Connection Diagnostics
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: "13px", color: "var(--text-secondary)" }}>RAG Host URL</span>
                    <Badge className="bg-slate-700/50 text-gray-300">http://localhost:8000</Badge>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: "13px", color: "var(--text-secondary)" }}>Connection Status</span>
                    <span style={{ fontSize: "13px", fontWeight: 700, color: ragHealth.status === "online" ? "#34d399" : "#f87171" }}>
                      {ragHealth.status === "online" ? "Online" : "Offline"}
                    </span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: "13px", color: "var(--text-secondary)" }}>LLM Engine Model</span>
                    <Badge className="bg-slate-700/50 text-gray-300">{ragHealth.model}</Badge>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: "13px", color: "var(--text-secondary)" }}>Embedded Knowledge Base</span>
                    <Badge className="bg-slate-700/50 text-gray-300">{ragHealth.chunks} Chunks loaded</Badge>
                  </div>
                </CardContent>
              </Card>

              {/* Danger Zone */}
              <Card className="border border-red-600/30 bg-red-950/5">
                <CardHeader>
                  <CardTitle className="text-red-400 text-md flex items-center gap-2">
                    <ShieldAlert className="h-5 w-5" /> Danger Zone
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-xs text-gray-400">Warning: Actions here are irreversible and delete your local data database.</p>
                  <Button onClick={handleResetStorage} variant="outline" className="border-red-600/50 text-red-400 hover:bg-red-950/20 w-100">
                    <Database className="h-4 w-4 mr-2" /> Clear Local Chats Database
                  </Button>
                </CardContent>
              </Card>
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}

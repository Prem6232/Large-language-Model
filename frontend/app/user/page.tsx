"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"

import {
  Home, MessageCircle, BookOpen, Target, History, BarChart3, Settings,
  Brain, Clock, Zap, Star, ArrowRight, Activity, Eye, User, Sparkles, BookMarked,
  ShieldCheck, RefreshCw, Trophy
} from "lucide-react"
import { getAvatarUrl } from "@/lib/avatar"
import { UserSidebar } from "@/components/sidebar/UserSidebar"
import { getDashboardStats } from "@/lib/chatDataService"
import { onChatUpdate } from "@/lib/chatHistoryStore"

export default function UserDashboard() {
  const [userProfile, setUserProfile] = useState({ name: "Student", email: "student@example.com", avatarUrl: "" })
  const [greeting, setGreeting] = useState("Welcome back")
  const [ragStatus, setRagStatus] = useState({ online: false, chunks: 0, model: "Loading..." })

  const [stats, setStats] = useState({
    chatCount: 0,
    totalQuestions: 0,
    totalNotes: 0,
    practiceProgress: 0,
    totalPractice: 0,
    completedPractice: 0,
    recentChat: { id: "", title: "Start a new chat", date: "" },
  })

  const studyTip = "Focusing on smaller, 25-minute study sessions (Pomodoro technique) can improve retention by 40%."

  // Load real-time stats
  const refreshStats = () => {
    setStats(getDashboardStats())
  }

  useEffect(() => {
    // Greeting
    const hrs = new Date().getHours()
    if (hrs < 12) setGreeting("Good morning")
    else if (hrs < 18) setGreeting("Good afternoon")
    else setGreeting("Good evening")

    // User profile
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

    // Initial stats
    refreshStats()

    // Live refresh every 5 seconds
    const interval = setInterval(refreshStats, 5000)

    // Also refresh when chat updates
    const unsub = onChatUpdate(refreshStats)

    return () => {
      clearInterval(interval)
      unsub()
    }
  }, [])

  // RAG health check
  useEffect(() => {
    const checkHealth = async () => {
      try {
        const res = await fetch("http://localhost:8000/health", { signal: AbortSignal.timeout(3000) })
        if (res.ok) {
          const data = await res.json()
          setRagStatus({
            online: data.status === "ok",
            chunks: data.chunks_loaded,
            model: data.model_llm
          })
        } else {
          setRagStatus({ online: false, chunks: 0, model: "Offline" })
        }
      } catch {
        setRagStatus({ online: false, chunks: 0, model: "Offline" })
      }
    }
    checkHealth()
    const interval = setInterval(checkHealth, 10000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg-base)" }}>
      <UserSidebar active="dashboard" />

      {/* Main Content */}
      <div style={{ marginLeft: "256px" }}>
        {/* Header */}
        <div style={{ borderBottom: "1px solid var(--border-subtle)", background: "var(--header-bg)", backdropFilter: "blur(20px)" }}>
          <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "16px 24px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <Home className="h-8 w-8" style={{ color: "var(--violet-400)" }} />
              <h2 className="glow-text" style={{ fontSize: "24px", fontWeight: 700 }}>Dashboard Overview</h2>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
              <Badge style={{ background: ragStatus.online ? "rgba(52, 211, 153, 0.12)" : "rgba(248, 113, 113, 0.12)", color: ragStatus.online ? "#34d399" : "#f87171", border: ragStatus.online ? "1px solid rgba(52, 211, 153, 0.2)" : "1px solid rgba(248, 113, 113, 0.2)" }}>
                <Activity className="h-3 w-3 mr-1" /> {ragStatus.online ? "RAG Server Online" : "RAG Server Offline"}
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
          {/* Welcome Banner */}
          <div style={{ 
            background: "linear-gradient(135deg, rgba(124, 58, 237, 0.15) 0%, rgba(99, 102, 241, 0.05) 100%)",
            border: "1px solid rgba(139, 92, 246, 0.25)",
            borderRadius: "24px",
            padding: "32px",
            backdropFilter: "blur(20px)",
            position: "relative",
            overflow: "hidden",
            marginBottom: "32px"
          }}>
            <div style={{ position: "absolute", top: "-50px", right: "-50px", width: "150px", height: "150px", background: "rgba(139, 92, 246, 0.25)", borderRadius: "50%", filter: "blur(50px)" }} />
            
            <div style={{ position: "relative", zIndex: 1, display: "flex", flexDirection: "column", gap: "16px" }}>
              <h2 style={{ fontSize: "36px", fontWeight: 800, color: "var(--text-primary)", letterSpacing: "-0.01em" }}>
                {greeting}, <span className="glow-text">{userProfile.name}</span>!
              </h2>
              <p style={{ fontSize: "16px", color: "var(--text-secondary)", maxWidth: "600px", lineHeight: "1.6" }}>
                Welcome to your study environment. Your AI assistant has loaded <strong>{ragStatus.chunks} document chunks</strong>. 
                You&apos;ve asked <strong>{stats.totalQuestions} questions</strong> so far!
              </p>
              
              <div style={{ display: "flex", flexDirection: "column" }}>
                <span style={{ fontSize: "14px", fontWeight: 600, color: "var(--text-primary)" }}>{stats.recentChat.title}</span>
                <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>{stats.recentChat.date || "Just now"}</span>
              </div>
              <Button onClick={() => window.location.href = stats.recentChat.id ? `/user/chat?session=${stats.recentChat.id}` : "/user/chat"} 
                className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold py-5 px-6 rounded-xl shadow-lg shadow-indigo-500/20 transition-transform hover:scale-105 w-fit">
                Continue <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </div>
          </div>

          {/* Stats Cards - All Real-Time */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "24px", marginBottom: "32px" }}>
            <div className="hover-card" style={{ background: "var(--bg-card)", border: "1px solid var(--border-subtle)", borderRadius: "20px", padding: "24px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "12px" }}>
                <div style={{ width: "40px", height: "40px", borderRadius: "12px", background: "rgba(139,92,246,0.15)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <MessageCircle className="h-5 w-5" style={{ color: "var(--violet-400)" }} />
                </div>
                <p style={{ fontSize: "14px", color: "var(--text-secondary)" }}>Chat Sessions</p>
              </div>
              <span style={{ fontSize: "36px", fontWeight: 800, color: "var(--text-primary)", lineHeight: 1 }}>
                {stats.chatCount}
              </span>
              <p style={{ fontSize: "12px", color: "var(--text-muted)", marginTop: "8px" }}>{stats.totalQuestions} questions asked</p>
            </div>

            <div className="hover-card" style={{ background: "var(--bg-card)", border: "1px solid var(--border-subtle)", borderRadius: "20px", padding: "24px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "12px" }}>
                <div style={{ width: "40px", height: "40px", borderRadius: "12px", background: "rgba(59,130,246,0.15)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <BookOpen className="h-5 w-5 text-blue-400" />
                </div>
                <p style={{ fontSize: "14px", color: "var(--text-secondary)" }}>Smart Notes</p>
              </div>
              <span style={{ fontSize: "36px", fontWeight: 800, color: "var(--text-primary)", lineHeight: 1 }}>
                {stats.totalNotes}
              </span>
              <p style={{ fontSize: "12px", color: "var(--text-muted)", marginTop: "8px" }}>Auto-generated from chat</p>
            </div>

            <div className="hover-card" style={{ background: "var(--bg-card)", border: "1px solid var(--border-subtle)", borderRadius: "20px", padding: "24px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "12px" }}>
                <div style={{ width: "40px", height: "40px", borderRadius: "12px", background: "rgba(52,211,153,0.15)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Target className="h-5 w-5 text-emerald-400" />
                </div>
                <p style={{ fontSize: "14px", color: "var(--text-secondary)" }}>Practice</p>
              </div>
              <span style={{ fontSize: "36px", fontWeight: 800, color: "var(--text-primary)", lineHeight: 1 }}>
                {stats.practiceProgress}%
              </span>
              <p style={{ fontSize: "12px", color: "var(--text-muted)", marginTop: "8px" }}>{stats.completedPractice}/{stats.totalPractice} completed</p>
              <div style={{ height: "6px", background: "var(--bg-elevated)", borderRadius: "3px", overflow: "hidden", marginTop: "12px" }}>
                <div style={{ height: "100%", width: `${stats.practiceProgress}%`, background: "var(--grad-primary)", borderRadius: "3px", transition: "width 1s cubic-bezier(0.4, 0, 0.2, 1)" }} />
              </div>
            </div>

            <div className="hover-card" style={{ background: "var(--bg-card)", border: "1px solid var(--border-subtle)", borderRadius: "20px", padding: "24px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "12px" }}>
                <div style={{ width: "40px", height: "40px", borderRadius: "12px", background: "rgba(251,191,36,0.15)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Zap className="h-5 w-5 text-yellow-400" />
                </div>
                <p style={{ fontSize: "14px", color: "var(--text-secondary)" }}>RAG Engine</p>
              </div>
              <span style={{ fontSize: "20px", fontWeight: 800, color: ragStatus.online ? "#34d399" : "#f87171", lineHeight: 1 }}>
                {ragStatus.online ? "Online" : "Offline"}
              </span>
              <p style={{ fontSize: "12px", color: "var(--text-muted)", marginTop: "8px" }}>{ragStatus.model} · {ragStatus.chunks} chunks</p>
            </div>
          </div>

          {/* Quick Actions + Study Tip */}
          <div style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr", gap: "24px" }} className="dashboard-grid">
            <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
              {/* Quick Actions */}
              <Card style={{ border: "1px solid var(--border-subtle)", background: "var(--bg-card)" }} className="hover-card">
                <CardHeader className="pb-2">
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-5 w-5" style={{ color: "var(--violet-400)" }} />
                    <CardTitle style={{ color: "var(--text-primary)", fontSize: "16px" }}>Quick Actions</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 gap-3">
                    <Button onClick={() => window.location.href = "/user/chat"}
                      className="flex flex-col items-center gap-2 h-auto py-4 bg-gradient-to-r from-blue-600/20 to-cyan-500/20 border border-blue-800/30 hover:from-blue-600/30 hover:to-cyan-500/30 text-white">
                      <MessageCircle className="h-5 w-5" />
                      <span className="text-xs">New Chat</span>
                    </Button>
                    <Button onClick={() => window.location.href = "/user/notes"}
                      className="flex flex-col items-center gap-2 h-auto py-4 bg-gradient-to-r from-purple-600/20 to-pink-500/20 border border-purple-800/30 hover:from-purple-600/30 hover:to-pink-500/30 text-white">
                      <BookOpen className="h-5 w-5" />
                      <span className="text-xs">View Notes</span>
                    </Button>
                    <Button onClick={() => window.location.href = "/user/practice"}
                      className="flex flex-col items-center gap-2 h-auto py-4 bg-gradient-to-r from-emerald-600/20 to-teal-500/20 border border-emerald-800/30 hover:from-emerald-600/30 hover:to-teal-500/30 text-white">
                      <Target className="h-5 w-5" />
                      <span className="text-xs">Practice</span>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card style={{ border: "1px solid var(--border-subtle)", background: "var(--bg-card)" }} className="relative overflow-hidden hover-card transition-all">
              <CardHeader className="pb-2">
                <div className="flex items-center gap-2">
                  <BookMarked className="h-5 w-5 text-indigo-400" />
                  <CardTitle style={{ color: "var(--text-primary)", fontSize: "16px" }}>AI Study Tip</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p style={{ fontSize: "14px", color: "var(--text-secondary)", fontStyle: "italic" }}>
                  &quot;{studyTip}&quot;
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      <style>{`
        .hover-card:hover {
          transform: translateY(-2px);
          border-color: var(--border-glow) !important;
        }
      `}
      </style>
    </div>
  )
}

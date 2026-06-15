"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { ThemeToggle } from "@/components/theme-toggle"
import {
  Home, MessageCircle, BookOpen, Target, History, BarChart3, Settings,
  Brain, Clock, Zap, Star, ArrowRight, Activity, Eye
} from "lucide-react"

export default function UserDashboard() {
  const [activeSection, setActiveSection] = useState("dashboard")
  const [stats, setStats] = useState({
    studyTime: 0, questionsAnswered: 0, accuracy: 0, weeklyProgress: 0,
    streak: 7, messagesToday: 0, topicsStudied: 0, studySessions: 0,
    notesCreated: 3, practiceCompleted: 2
  })
  const [animatedValues, setAnimatedValues] = useState({ studyTime: 0, accuracy: 0, weeklyProgress: 0 })
  const [recentActivities, setRecentActivities] = useState([
    { id: "1", action: "Completed JavaScript Arrays practice", timestamp: new Date(Date.now() - 2000), type: "practice" },
    { id: "2", action: "Created notes on SQL JOIN operations", timestamp: new Date(Date.now() - 5000), type: "note" },
    { id: "3", action: "Had chat session about React hooks", timestamp: new Date(Date.now() - 8000), type: "chat" },
  ])

  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prev => ({
        ...prev,
        accuracy: Math.min(100, 75 + Math.random() * 20),
        weeklyProgress: Math.min(100, prev.weeklyProgress + 0.3),
        questionsAnswered: prev.questionsAnswered + (Math.random() > 0.7 ? 1 : 0),
        topicsStudied: prev.topicsStudied + (Math.random() > 0.9 ? 1 : 0),
      }))
      setAnimatedValues(prev => ({
        ...prev,
        accuracy: Math.min(100, 75 + Math.random() * 20),
        weeklyProgress: Math.min(100, prev.weeklyProgress + 0.3),
      }))
      if (Math.random() > 0.8) {
        const actions = ["completed a practice session", "created new notes", "had a chat session", "mastered a new concept"]
        setRecentActivities(prev => [{ id: Date.now().toString(), action: actions[Math.floor(Math.random() * actions.length)], timestamp: new Date(), type: "session" }, ...prev.slice(0, 4)])
      }
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: Home },
    { id: "chat", label: "AI Chat", icon: MessageCircle },
    { id: "practice", label: "Practice", icon: Target },
    { id: "notes", label: "Smart Notes", icon: BookOpen },
    { id: "history", label: "History", icon: History },
    { id: "analytics", label: "Analytics", icon: BarChart3 },
    { id: "settings", label: "Settings", icon: Settings },
  ]

  const quickActions = [
    { icon: MessageCircle, title: "Start AI Chat", description: "Ask questions and get instant answers", href: "/user/chat", color: "var(--grad-primary)" },
    { icon: BookOpen, title: "Smart Notes", description: "Organize your learning materials", href: "/user/notes", color: "linear-gradient(135deg, #059669, #10b981)" },
    { icon: Target, title: "Practice Session", description: "Test your knowledge with exercises", href: "/user/practice", color: "linear-gradient(135deg, #7c3aed, #db2777)" },
    { icon: History, title: "View History", description: "Track your learning progress", href: "/user/history", color: "linear-gradient(135deg, #ea580c, #dc2626)" },
  ]

  const getTimeAgo = (timestamp: Date) => {
    const seconds = Math.floor((Date.now() - timestamp.getTime()) / 1000)
    if (seconds < 60) return `${seconds}s ago`
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`
    return `${Math.floor(seconds / 3600)}h ago`
  }

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg-base)" }}>
      {/* Sidebar */}
      <div style={{ position: "fixed", left: 0, top: 0, height: "100%", width: "256px", borderRight: "1px solid var(--border-subtle)", background: "var(--sidebar-bg)", backdropFilter: "blur(20px)", zIndex: 10 }}>
        <div style={{ padding: "24px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "32px" }}>
            <Brain className="h-8 w-8" style={{ color: "var(--violet-400)" }} />
            <h1 className="glow-text" style={{ fontSize: "20px", fontWeight: 700 }}>User Dashboard</h1>
          </div>
          <nav style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
            {menuItems.map((item) => (
              <button key={item.id} onClick={() => { setActiveSection(item.id); if (item.id !== "dashboard") window.location.href = `/user/${item.id}` }}
                style={{ width: "100%", display: "flex", alignItems: "center", gap: "12px", padding: "10px 12px", borderRadius: "10px", fontSize: "14px", fontWeight: 500, cursor: "pointer", border: "none", transition: "all 0.15s", background: activeSection === item.id ? "var(--grad-primary)" : "transparent", color: activeSection === item.id ? "#fff" : "var(--text-muted)" }}>
                <item.icon className="h-5 w-5 flex-shrink-0" />
                <span>{item.label}</span>
              </button>
            ))}
          </nav>
          <div style={{ marginTop: "24px" }}><ThemeToggle /></div>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ marginLeft: "256px" }}>
        {/* Header */}
        <div style={{ borderBottom: "1px solid var(--border-subtle)", background: "var(--header-bg)", backdropFilter: "blur(20px)" }}>
          <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "16px 24px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <Home className="h-8 w-8" style={{ color: "var(--violet-400)" }} />
              <h2 className="glow-text" style={{ fontSize: "24px", fontWeight: 700 }}>Dashboard</h2>
            </div>
            <Badge style={{ background: "var(--badge-green-bg)", color: "var(--badge-green-text)", border: "1px solid var(--badge-green-border)" }}>
              <Activity className="h-3 w-3 mr-1" /> Online
            </Badge>
          </div>
        </div>

        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "24px" }}>
          {/* Welcome */}
          <div style={{ textAlign: "center", marginBottom: "32px" }}>
            <h2 style={{ fontSize: "32px", fontWeight: 700, color: "var(--text-primary)", marginBottom: "16px" }}>Welcome back to Your Learning Journey! 🚀</h2>
            <p style={{ fontSize: "18px", color: "var(--text-muted)" }}>Continue where you left off or explore new learning opportunities</p>
          </div>

          {/* Stats */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "24px", marginBottom: "32px" }}>
            {[
              { label: "Study Time", value: `${animatedValues.studyTime.toFixed(1)}h`, icon: Clock, color: "var(--violet-400)" },
              { label: "Questions", value: stats.questionsAnswered, icon: Brain, color: "#34d399" },
              { label: "Accuracy", value: `${Math.round(animatedValues.accuracy)}%`, icon: Star, color: "#fbbf24" },
              { label: "Streak", value: `${stats.streak} days`, icon: Zap, color: "#f97316" },
            ].map((s, i) => (
              <Card key={i} style={{ border: "1px solid var(--border-subtle)", background: "var(--stat-card-bg)" }}>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle style={{ fontSize: "14px", fontWeight: 500, color: "var(--text-muted)" }}>{s.label}</CardTitle>
                  <s.icon className="h-4 w-4" style={{ color: s.color }} />
                </CardHeader>
                <CardContent>
                  <div style={{ fontSize: "24px", fontWeight: 700, color: "var(--text-primary)" }}>{s.value}</div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Quick Actions */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "24px", marginBottom: "32px" }}>
            {quickActions.map((action, i) => (
              <Card key={i} className="group cursor-pointer" style={{ border: "1px solid var(--border-subtle)", background: "var(--stat-card-bg)", transition: "all 0.3s" }}
                onClick={() => window.location.href = action.href}>
                <CardContent style={{ padding: "24px" }}>
                  <div style={{ width: "48px", height: "48px", background: action.color, borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "16px", transition: "transform 0.3s" }}>
                    <action.icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 style={{ fontSize: "16px", fontWeight: 600, color: "var(--text-primary)", marginBottom: "8px" }}>{action.title}</h3>
                  <p style={{ fontSize: "13px", color: "var(--text-muted)", marginBottom: "16px" }}>{action.description}</p>
                  <Button style={{ width: "100%", background: action.color, border: "none", color: "#fff" }}>
                    Get Started <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Activity + Progress */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
            <Card style={{ border: "1px solid var(--border-subtle)", background: "var(--stat-card-bg)" }}>
              <CardHeader><CardTitle style={{ color: "var(--text-primary)", display: "flex", alignItems: "center", gap: "8px" }}><Activity className="h-5 w-5" style={{ color: "var(--violet-400)" }} /> Recent Activity</CardTitle></CardHeader>
              <CardContent>
                <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  {recentActivities.map((a) => (
                    <div key={a.id} className="pop-in" style={{ display: "flex", alignItems: "center", gap: "12px", padding: "12px", borderRadius: "8px", background: "var(--hover-overlay)" }}>
                      <div style={{ width: "32px", height: "32px", background: "var(--grad-primary)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <Eye className="h-4 w-4 text-white" />
                      </div>
                      <div style={{ flex: 1 }}>
                        <p style={{ fontSize: "14px", color: "var(--text-primary)" }}>{a.action}</p>
                        <p style={{ fontSize: "12px", color: "var(--text-muted)" }}>{getTimeAgo(a.timestamp)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card style={{ border: "1px solid var(--border-subtle)", background: "var(--stat-card-bg)" }}>
              <CardHeader><CardTitle style={{ color: "var(--text-primary)", display: "flex", alignItems: "center", gap: "8px" }}><BarChart3 className="h-5 w-5" style={{ color: "var(--violet-400)" }} /> Learning Progress</CardTitle></CardHeader>
              <CardContent>
                <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                  {[
                    { label: "Weekly Goal", value: animatedValues.weeklyProgress, color: "var(--violet-400)" },
                    { label: "Topics Mastered", value: (stats.topicsStudied / 10) * 100, color: "#34d399" },
                    { label: "Practice Sessions", value: (stats.studySessions / 5) * 100, color: "var(--violet-500)" },
                    { label: "Notes Created", value: (stats.notesCreated / 10) * 100, color: "#f97316" },
                  ].map((p, i) => (
                    <div key={i}>
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: "14px", marginBottom: "8px" }}>
                        <span style={{ color: "var(--text-muted)" }}>{p.label}</span>
                        <span style={{ color: p.color, fontWeight: 600 }}>{Math.round(p.value)}%</span>
                      </div>
                      <Progress value={p.value} className="h-2" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

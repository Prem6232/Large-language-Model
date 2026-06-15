"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { 
  MessageCircle, BookOpen, Brain, TrendingUp, Clock, Target, Award, Users, 
  Calendar, BarChart3, Settings, Home, Menu, X, Activity, Zap, Sparkles, 
  LogOut, User, Bell, Shield, Palette, Globe, Target as TargetIcon, Trophy, 
  Star, LineChart, Timer, ArrowUp, ArrowDown, Filter, Download
} from "lucide-react"

const V = {
  bg: "#0a0a0f",
  surface: "#0f0f1a",
  card: "rgba(20, 20, 37, 0.9)",
  border: "rgba(139, 92, 246, 0.15)",
  borderGlow: "rgba(139, 92, 246, 0.35)",
  violet: "#8b5cf6",
  violet2: "#7c3aed",
  indigo: "#6366f1",
  text: "#f1f0ff",
  muted: "#a5a3c9",
  dim: "#6b698f",
  grad: "linear-gradient(135deg, #7c3aed, #4f46e5)",
  green: "#34d399",
  yellow: "#fbbf24",
  red: "#f87171"
}

export default function MainDashboard() {
  const [activeSection, setActiveSection] = useState("dashboard")
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [stats, setStats] = useState({
    studySessions: 12, topicsStudied: 8, studyTime: 24.5, accuracy: 88,
    streak: 5, activeUsers: 142, messagesToday: 24, questionsAnswered: 156
  })

  useEffect(() => {
    const loginStatus = localStorage.getItem('isLoggedIn')
    setIsLoggedIn(loginStatus === 'true')
  }, [])

  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: Home },
    { id: "chat", label: "AI Chat", icon: MessageCircle },
    { id: "analytics", label: "Analytics", icon: BarChart3 },
    { id: "settings", label: "Settings", icon: Settings },
  ]

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn')
    window.location.href = '/landing'
  }

  const StatCard = ({ label, value, sub, icon: Icon, color }: any) => (
    <div style={{ 
      background: V.card, 
      border: `1px solid ${V.border}`, 
      borderRadius: "16px", 
      padding: "24px", 
      backdropFilter: "blur(12px)",
      position: "relative",
      overflow: "hidden"
    }}>
      <div style={{ position: "absolute", top: "-20px", right: "-20px", width: "80px", height: "80px", background: `${color}10`, borderRadius: "50%", filter: "blur(20px)" }} />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
        <span style={{ fontSize: "14px", fontWeight: 600, color: V.muted }}>{label}</span>
        <div style={{ width: "36px", height: "36px", borderRadius: "10px", background: `${color}15`, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Icon size={18} color={color} />
        </div>
      </div>
      <div style={{ fontSize: "32px", fontWeight: 800, color: V.text, marginBottom: "4px" }}>{value}</div>
      <p style={{ fontSize: "12px", color: V.dim }}>{sub}</p>
    </div>
  )

  const renderOverview = () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
        <div>
          <h1 style={{ fontSize: "32px", fontWeight: 800, color: V.text, marginBottom: "8px" }}>Welcome Back!</h1>
          <p style={{ fontSize: "16px", color: V.muted }}>Ready to continue your learning journey?</p>
        </div>
        <button 
          onClick={() => setActiveSection("chat")}
          style={{ 
            padding: "12px 24px", 
            borderRadius: "12px", 
            background: V.grad, 
            color: "#fff", 
            fontWeight: 700, 
            border: "none", 
            cursor: "pointer",
            boxShadow: "0 8px 20px rgba(124, 58, 237, 0.3)"
          }}>
          Start Learning Now
        </button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "24px" }}>
        <StatCard label="Study Time" value={`${stats.studyTime}h`} sub="This week" icon={Clock} color={V.violet} />
        <StatCard label="Accuracy" value={`${stats.accuracy}%`} sub="Across all topics" icon={Target} color={V.green} />
        <StatCard label="Day Streak" value={stats.streak} sub="Keep it up! 🔥" icon={Zap} color={V.yellow} />
        <StatCard label="Topics Mastered" value={stats.topicsStudied} sub="2 this week" icon={BookOpen} color={V.indigo} />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "24px" }} className="dashboard-grid">
        <div style={{ background: V.card, border: `1px solid ${V.border}`, borderRadius: "20px", padding: "24px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "24px" }}>
            <TrendingUp size={20} color={V.violet} />
            <h2 style={{ fontSize: "20px", fontWeight: 700, color: V.text }}>Learning Progress</h2>
          </div>
          <div style={{ height: "200px", display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(255,255,255,0.03)", borderRadius: "12px", border: `1px dashed ${V.border}` }}>
            <p style={{ color: V.dim }}>Interactive Progress Chart Placeholder</p>
          </div>
        </div>
        
        <div style={{ background: V.card, border: `1px solid ${V.border}`, borderRadius: "20px", padding: "24px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "24px" }}>
            <Trophy size={20} color={V.yellow} />
            <h2 style={{ fontSize: "20px", fontWeight: 700, color: V.text }}>Recent Awards</h2>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {["Night Owl", "Topic Master", "Quick Learner"].map((award, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: "12px", padding: "12px", background: "rgba(255,255,255,0.03)", borderRadius: "12px" }}>
                <div style={{ width: "32px", height: "32px", borderRadius: "8px", background: V.grad, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Award size={16} color="#fff" />
                </div>
                <span style={{ fontSize: "14px", fontWeight: 600, color: V.text }}>{award}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )

  const renderAIChat = () => (
    <div style={{ height: "calc(100vh - 120px)", display: "flex", flexDirection: "column", background: V.card, border: `1px solid ${V.border}`, borderRadius: "20px", overflow: "hidden" }}>
      <div style={{ padding: "20px 24px", borderBottom: `1px solid ${V.border}`, background: "rgba(139, 92, 246, 0.05)" }}>
        <h2 style={{ fontSize: "20px", fontWeight: 700, color: V.text }}>AI Study Assistant</h2>
        <p style={{ fontSize: "13px", color: V.muted }}>Ask me anything about your notes</p>
      </div>
      <div style={{ flex: 1, padding: "24px", overflowY: "auto", display: "flex", flexDirection: "column", gap: "16px" }}>
        <div style={{ alignSelf: "flex-start", maxWidth: "80%", padding: "16px", borderRadius: "16px 16px 16px 4px", background: "rgba(255,255,255,0.05)", border: `1px solid ${V.border}` }}>
          <p style={{ fontSize: "14px", color: V.text, lineHeight: 1.6 }}>Hello! I'm your AI Study Assistant. I've indexed your notes on Java and Databases. How can I help you today?</p>
        </div>
      </div>
      <div style={{ padding: "24px", borderTop: `1px solid ${V.border}`, background: "rgba(0,0,0,0.2)" }}>
        <div style={{ display: "flex", gap: "12px" }}>
          <input 
            type="text" 
            placeholder="Ask a question..." 
            style={{ 
              flex: 1, 
              padding: "14px 20px", 
              borderRadius: "12px", 
              background: "rgba(255,255,255,0.04)", 
              border: `1px solid ${V.border}`, 
              color: V.text, 
              outline: "none" 
            }} 
          />
          <button style={{ padding: "0 24px", borderRadius: "12px", background: V.grad, border: "none", color: "#fff", fontWeight: 700, cursor: "pointer" }}>
            Send
          </button>
        </div>
      </div>
    </div>
  )

  return (
    <div style={{ display: "flex", height: "100vh", background: V.bg, overflow: "hidden" }}>
      {/* Sidebar */}
      <div style={{ 
        width: isSidebarOpen ? "260px" : "80px", 
        background: V.surface, 
        borderRight: `1px solid ${V.border}`, 
        display: "flex", 
        flexDirection: "column",
        transition: "width 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
        position: "relative",
        zIndex: 10
      }}>
        <div style={{ padding: "24px", display: "flex", alignItems: "center", justifyContent: isSidebarOpen ? "space-between" : "center", marginBottom: "32px" }}>
          {isSidebarOpen && (
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <div style={{ width: "36px", height: "36px", borderRadius: "10px", background: V.grad, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Brain size={20} color="#fff" />
              </div>
              <span style={{ fontWeight: 800, color: V.text, fontSize: "18px" }}>AI Study</span>
            </div>
          )}
          <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} style={{ background: "none", border: "none", cursor: "pointer", color: V.muted }}>
            {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <nav style={{ flex: 1, padding: "0 16px", display: "flex", flexDirection: "column", gap: "8px" }}>
          {menuItems.map(item => (
            <button 
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              style={{ 
                display: "flex", 
                alignItems: "center", 
                gap: "12px", 
                padding: "12px 16px", 
                borderRadius: "12px", 
                background: activeSection === item.id ? "rgba(139, 92, 246, 0.1)" : "transparent",
                color: activeSection === item.id ? V.violet : V.muted,
                border: "none",
                cursor: "pointer",
                transition: "all 0.2s",
                justifyContent: isSidebarOpen ? "flex-start" : "center"
              }}>
              <item.icon size={20} />
              {isSidebarOpen && <span style={{ fontWeight: 600 }}>{item.label}</span>}
            </button>
          ))}
        </nav>

        <div style={{ padding: "24px", borderTop: `1px solid ${V.border}` }}>
          <button 
            onClick={handleLogout}
            style={{ 
              display: "flex", 
              alignItems: "center", 
              gap: "12px", 
              padding: "12px 16px", 
              borderRadius: "12px", 
              color: V.red, 
              background: "rgba(248, 113, 113, 0.05)",
              border: "none",
              cursor: "pointer",
              width: "100%",
              justifyContent: isSidebarOpen ? "flex-start" : "center"
            }}>
            <LogOut size={20} />
            {isSidebarOpen && <span style={{ fontWeight: 600 }}>Logout</span>}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        <header style={{ height: "80px", borderBottom: `1px solid ${V.border}`, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 40px", background: "rgba(10, 10, 15, 0.8)", backdropFilter: "blur(12px)", zIndex: 5 }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <span style={{ fontSize: "14px", fontWeight: 600, color: V.muted, textTransform: "uppercase", letterSpacing: "0.1em" }}>{activeSection}</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
            <button style={{ background: "none", border: "none", color: V.muted, cursor: "pointer" }}><Bell size={20} /></button>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", padding: "6px 12px", borderRadius: "12px", background: "rgba(255,255,255,0.05)", border: `1px solid ${V.border}` }}>
              <div style={{ width: "32px", height: "32px", borderRadius: "8px", background: V.grad, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <User size={18} color="#fff" />
              </div>
              <span style={{ fontSize: "14px", fontWeight: 600, color: V.text }}>Student</span>
            </div>
          </div>
        </header>

        <main style={{ flex: 1, overflowY: "auto", padding: "40px" }}>
          {activeSection === "dashboard" ? renderOverview() : activeSection === "chat" ? renderAIChat() : (
            <div style={{ textAlign: "center", paddingTop: "100px" }}>
              <h2 style={{ color: V.text }}>{activeSection.charAt(0).toUpperCase() + activeSection.slice(1)} Section</h2>
              <p style={{ color: V.muted }}>Coming soon...</p>
            </div>
          )}
        </main>
      </div>

      <style>{`
        @media(max-width: 900px) {
          .dashboard-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  )
}

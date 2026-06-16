"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  BarChart3, Brain, Target, BookOpen, Clock, History, Home, MessageCircle, User, Activity, Trophy, Timer, Star,
  Settings, Sparkles, TrendingUp, Zap
} from "lucide-react"

import { getAvatarUrl } from "@/lib/avatar"
import { UserSidebar } from "@/components/sidebar/UserSidebar"
import { getDashboardStats } from "@/lib/chatDataService"
import { getAllSessions, onChatUpdate } from "@/lib/chatHistoryStore"

interface TopicStat {
  label: string
  chatCount: number
  noteCount: number
  practiceScore: number
  progress: number
}

interface DayActivity {
  day: string
  chats: number
  questions: number
}

interface Milestone {
  title: string
  desc: string
  date: string
  icon: string
}

export default function AnalyticsPage() {
  const [userProfile, setUserProfile] = useState({ name: "Student", email: "student@example.com", avatarUrl: "" })
  const [stats, setStats] = useState({ chatCount: 0, totalQuestions: 0, totalNotes: 0, practiceProgress: 0, totalPractice: 0, completedPractice: 0, recentChat: { id: "", title: "", date: "" } })
  const [topicStats, setTopicStats] = useState<TopicStat[]>([])
  const [weeklyActivity, setWeeklyActivity] = useState<DayActivity[]>([])
  const [milestones, setMilestones] = useState<Milestone[]>([])
  const [accuracy, setAccuracy] = useState(0)

  const loadAnalytics = () => {
    const dashStats = getDashboardStats()
    setStats(dashStats)

    // ─── Build topic stats from real data ───
    const topicMap: Record<string, { chats: number; notes: number; scores: number[] }> = {}

    // From chat sessions
    const sessions = getAllSessions()
    for (const session of sessions) {
      for (const msg of session.messages) {
        if (msg.role === "user" && msg.content.trim()) {
          const topics = detectTopics(msg.content)
          for (const topic of topics) {
            if (!topicMap[topic]) topicMap[topic] = { chats: 0, notes: 0, scores: [] }
            topicMap[topic].chats++
          }
        }
      }
    }

    // From notes
    try {
      const notesRaw = localStorage.getItem("user_notes")
      if (notesRaw) {
        const notes = JSON.parse(notesRaw)
        for (const note of notes) {
          const tags = note.tags || []
          for (const tag of tags) {
            if (!topicMap[tag]) topicMap[tag] = { chats: 0, notes: 0, scores: [] }
            topicMap[tag].notes++
          }
        }
      }
    } catch {}

    // From practice
    try {
      const practiceRaw = localStorage.getItem("user_practice")
      if (practiceRaw) {
        const practices = JSON.parse(practiceRaw)
        for (const p of practices) {
          const tags = p.tags || []
          for (const tag of tags) {
            if (!topicMap[tag]) topicMap[tag] = { chats: 0, notes: 0, scores: [] }
            if (p.completed && p.score != null) topicMap[tag].scores.push(p.score)
          }
        }
      }
    } catch {}

    const topics: TopicStat[] = Object.entries(topicMap)
      .map(([label, data]) => {
        const avgScore = data.scores.length > 0 ? Math.round(data.scores.reduce((a, b) => a + b, 0) / data.scores.length) : 0
        const progress = Math.min(100, Math.round(
          (data.chats * 15) + (data.notes * 20) + (avgScore * 0.5)
        ))
        return { label, chatCount: data.chats, noteCount: data.notes, practiceScore: avgScore, progress }
      })
      .sort((a, b) => b.progress - a.progress)
      .slice(0, 6)

    setTopicStats(topics)

    // ─── Weekly activity from chat timestamps ───
    const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
    const today = new Date()
    const weekData: DayActivity[] = []

    for (let i = 6; i >= 0; i--) {
      const d = new Date(today)
      d.setDate(d.getDate() - i)
      const dayStart = new Date(d.getFullYear(), d.getMonth(), d.getDate())
      const dayEnd = new Date(dayStart.getTime() + 86400000)

      let chats = 0
      let questions = 0
      for (const session of sessions) {
        const updated = new Date(session.updatedAt)
        if (updated >= dayStart && updated < dayEnd) {
          chats++
          questions += session.messages.filter(m => m.role === "user").length
        }
      }
      weekData.push({ day: dayNames[dayStart.getDay()], chats, questions })
    }
    setWeeklyActivity(weekData)

    // ─── Practice accuracy ───
    let totalCorrect = 0
    let totalAttempted = 0
    try {
      const practiceRaw = localStorage.getItem("user_practice")
      if (practiceRaw) {
        const practices = JSON.parse(practiceRaw)
        for (const p of practices) {
          if (p.completed && p.score != null) {
            totalCorrect += Math.round((p.score / 100) * (p.quizQuestions?.length || p.questions || 4))
            totalAttempted += (p.quizQuestions?.length || p.questions || 4)
          }
        }
      }
    } catch {}
    setAccuracy(totalAttempted > 0 ? Math.round((totalCorrect / totalAttempted) * 100) : 0)

    // ─── Milestones from real activity ───
    const ms: Milestone[] = []

    if (dashStats.chatCount > 0) {
      ms.push({ title: "First AI Chat", desc: `Started ${dashStats.chatCount} chat session${dashStats.chatCount > 1 ? "s" : ""}`, date: "Active", icon: "💬" })
    }
    if (dashStats.totalQuestions >= 5) {
      ms.push({ title: "Curious Mind", desc: `Asked ${dashStats.totalQuestions} questions`, date: "Achieved", icon: "🧠" })
    }
    if (dashStats.totalQuestions >= 10) {
      ms.push({ title: "Question Machine", desc: `10+ questions asked!`, date: "Achieved", icon: "🚀" })
    }
    if (dashStats.totalNotes > 0) {
      ms.push({ title: "Note Taker", desc: `${dashStats.totalNotes} smart notes generated`, date: "Active", icon: "📝" })
    }
    if (dashStats.completedPractice > 0) {
      ms.push({ title: "Quiz Taker", desc: `Completed ${dashStats.completedPractice} practice quiz${dashStats.completedPractice > 1 ? "zes" : ""}`, date: "Achieved", icon: "🎯" })
    }
    if (accuracy >= 80 && totalAttempted > 0) {
      ms.push({ title: "High Scorer", desc: `${accuracy}% overall accuracy`, date: "Achieved", icon: "🏆" })
    }

    setMilestones(ms)
  }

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

    loadAnalytics()

    // Auto-refresh
    const interval = setInterval(loadAnalytics, 5000)
    const unsub = onChatUpdate(() => setTimeout(loadAnalytics, 500))
    return () => { clearInterval(interval); unsub() }
  }, [])

  const maxQuestions = Math.max(1, ...weeklyActivity.map(d => d.questions))

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg-base)" }}>
      <UserSidebar active="analytics" />

      <div style={{ marginLeft: "256px" }}>
        {/* Header */}
        <div style={{ borderBottom: "1px solid var(--border-subtle)", background: "var(--header-bg)", backdropFilter: "blur(20px)" }}>
          <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "16px 24px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <BarChart3 className="h-8 w-8" style={{ color: "var(--violet-400)" }} />
              <h2 className="glow-text" style={{ fontSize: "24px", fontWeight: 700 }}>Learning Analytics</h2>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
              <Badge style={{ background: "rgba(52, 211, 153, 0.12)", color: "#34d399", border: "1px solid rgba(52, 211, 153, 0.2)" }}>
                <Activity className="h-3 w-3 mr-1" /> Live Data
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

          {/* Summary Stats Row */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "16px", marginBottom: "24px" }}>
            {[
              { label: "Chat Sessions", value: stats.chatCount, icon: <MessageCircle className="h-5 w-5 text-blue-400" />, color: "rgba(59,130,246,0.15)" },
              { label: "Questions Asked", value: stats.totalQuestions, icon: <Brain className="h-5 w-5 text-purple-400" />, color: "rgba(139,92,246,0.15)" },
              { label: "Smart Notes", value: stats.totalNotes, icon: <BookOpen className="h-5 w-5 text-green-400" />, color: "rgba(52,211,153,0.15)" },
              { label: "Practice Done", value: stats.completedPractice, icon: <Target className="h-5 w-5 text-orange-400" />, color: "rgba(251,146,60,0.15)" },
              { label: "Accuracy", value: `${accuracy}%`, icon: <Star className="h-5 w-5 text-yellow-400" />, color: "rgba(251,191,36,0.15)" },
            ].map((s, i) => (
              <Card key={i} className="border border-blue-800/30 bg-slate-800/50">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: s.color }}>
                      {s.icon}
                    </div>
                    <div>
                      <p className="text-xs text-gray-400">{s.label}</p>
                      <p className="text-xl font-bold text-white">{s.value}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          {/* Main Charts Row */}
          <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: "24px", marginBottom: "24px" }}>
            {/* Weekly Activity Bar Chart — Real Data */}
            <Card className="border border-blue-800/30 bg-slate-800/50">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-white text-md flex items-center gap-2">
                    <Timer className="h-5 w-5 text-indigo-400" /> Questions per Day
                  </CardTitle>
                  <span className="text-xs text-gray-400">Past 7 Days</span>
                </div>
              </CardHeader>
              <CardContent style={{ padding: "20px", display: "flex", flexDirection: "column", alignItems: "center" }}>
                {weeklyActivity.some(d => d.questions > 0) ? (
                  <svg width="100%" height="220" viewBox="0 0 500 220" style={{ overflow: "visible" }}>
                    <defs>
                      <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="var(--violet-400)" />
                        <stop offset="100%" stopColor="var(--indigo-600)" />
                      </linearGradient>
                    </defs>
                    
                    <line x1="40" y1="20" x2="480" y2="20" stroke="rgba(255,255,255,0.05)" strokeDasharray="3" />
                    <line x1="40" y1="70" x2="480" y2="70" stroke="rgba(255,255,255,0.05)" strokeDasharray="3" />
                    <line x1="40" y1="120" x2="480" y2="120" stroke="rgba(255,255,255,0.05)" strokeDasharray="3" />
                    <line x1="40" y1="170" x2="480" y2="170" stroke="rgba(255,255,255,0.08)" />

                    <text x="15" y="25" fill="#6b698f" fontSize="10" fontWeight="bold">{maxQuestions}</text>
                    <text x="15" y="75" fill="#6b698f" fontSize="10" fontWeight="bold">{Math.round(maxQuestions * 0.67)}</text>
                    <text x="15" y="125" fill="#6b698f" fontSize="10" fontWeight="bold">{Math.round(maxQuestions * 0.33)}</text>
                    <text x="15" y="175" fill="#6b698f" fontSize="10" fontWeight="bold">0</text>

                    {weeklyActivity.map((item, idx) => {
                      const barHeight = maxQuestions > 0 ? Math.round((item.questions / maxQuestions) * 150) : 0
                      const x = 55 + idx * 60
                      const y = 170 - barHeight
                      return (
                        <g key={idx}>
                          {barHeight > 0 && <text x={x + 15} y={y - 6} fill="#f1f0ff" fontSize="9" fontWeight="bold" textAnchor="middle">{item.questions}Q</text>}
                          <rect x={x} y={y} width="30" height={Math.max(barHeight, 2)} rx="6" fill={barHeight > 0 ? "url(#barGrad)" : "rgba(255,255,255,0.03)"} style={{ transition: "all 0.5s ease" }} />
                          <text x={x + 15} y="192" fill="#a5a3c9" fontSize="11" fontWeight="600" textAnchor="middle">{item.day}</text>
                        </g>
                      )
                    })}
                  </svg>
                ) : (
                  <div className="flex flex-col items-center justify-center h-48 text-gray-500">
                    <BarChart3 className="h-10 w-10 mb-2" />
                    <p className="text-sm">No activity yet — start chatting!</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Accuracy Donut — Real Data */}
            <Card className="border border-blue-800/30 bg-slate-800/50">
              <CardHeader>
                <CardTitle className="text-white text-md flex items-center gap-2">
                  <Star className="h-5 w-5 text-yellow-400" /> Practice Accuracy
                </CardTitle>
              </CardHeader>
              <CardContent style={{ padding: "20px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
                <svg width="160" height="160" viewBox="0 0 160 160">
                  <circle cx="80" cy="80" r="60" fill="transparent" stroke="rgba(255,255,255,0.03)" strokeWidth="16" />
                  <circle cx="80" cy="80" r="60" fill="transparent" stroke="var(--violet-500)" strokeWidth="16"
                    strokeDasharray="377" strokeDashoffset={377 - (377 * accuracy) / 100} strokeLinecap="round" transform="rotate(-90 80 80)"
                    style={{ transition: "stroke-dashoffset 1s ease" }} />
                  <text x="80" y="86" fill="var(--text-primary)" fontSize="22" fontWeight="900" textAnchor="middle">
                    {accuracy}%
                  </text>
                </svg>
                <div style={{ marginTop: "16px", display: "flex", gap: "16px", fontSize: "12px", fontWeight: 600 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "var(--text-secondary)" }}>
                    <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "var(--violet-500)" }} />
                    {stats.completedPractice > 0 ? "Correct Answer Rate" : "Complete a quiz to see accuracy"}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Milestones & Topic Mastery */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
            <Card className="border border-blue-800/30 bg-slate-800/50">
              <CardHeader>
                <CardTitle className="text-white text-md flex items-center gap-2">
                  <Trophy className="h-5 w-5 text-yellow-400" /> Milestones
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {milestones.length > 0 ? milestones.map((m, idx) => (
                  <div key={idx} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px", background: "rgba(139, 92, 246, 0.05)", borderRadius: "12px", border: "1px solid var(--border-subtle)" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                      <span style={{ fontSize: "20px" }}>{m.icon}</span>
                      <div>
                        <div style={{ fontSize: "13px", fontWeight: 700, color: "var(--text-primary)" }}>{m.title}</div>
                        <div style={{ fontSize: "11px", color: "var(--text-muted)" }}>{m.desc}</div>
                      </div>
                    </div>
                    <Badge style={{ background: "rgba(52,211,153,0.12)", color: "#34d399", border: "1px solid rgba(52,211,153,0.2)", fontSize: "10px" }}>
                      {m.date}
                    </Badge>
                  </div>
                )) : (
                  <div className="text-center py-8 text-gray-500">
                    <Trophy className="h-8 w-8 mx-auto mb-2" />
                    <p className="text-sm">Start learning to unlock milestones!</p>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card className="border border-blue-800/30 bg-slate-800/50">
              <CardHeader>
                <CardTitle className="text-white text-md flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-green-400" /> Topic Mastery
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {topicStats.length > 0 ? topicStats.map((t, idx) => (
                  <div key={idx} style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", fontWeight: 600 }}>
                      <span style={{ color: "var(--text-secondary)" }}>{t.label}</span>
                      <span style={{ color: "var(--violet-400)" }}>{t.progress}%</span>
                    </div>
                    <div style={{ width: "100%", height: "6px", background: "rgba(255,255,255,0.05)", borderRadius: "3px", overflow: "hidden" }}>
                      <div style={{ width: `${t.progress}%`, height: "100%", background: "var(--grad-primary)", borderRadius: "3px", transition: "width 0.5s ease" }} />
                    </div>
                    <div style={{ display: "flex", gap: "12px", fontSize: "10px", color: "var(--text-muted)" }}>
                      <span>{t.chatCount} chats</span>
                      <span>{t.noteCount} notes</span>
                      {t.practiceScore > 0 && <span>{t.practiceScore}% quiz</span>}
                    </div>
                  </div>
                )) : (
                  <div className="text-center py-8 text-gray-500">
                    <BookOpen className="h-8 w-8 mx-auto mb-2" />
                    <p className="text-sm">Ask questions to build topic mastery!</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

        </div>
      </div>
    </div>
  )
}

// ─── Topic detection helper ───
function detectTopics(text: string): string[] {
  const lower = text.toLowerCase()
  const TOPICS: Record<string, string[]> = {
    "JavaScript": ["javascript", "js", "es6", "typescript", "node", "callback", "promise", "async", "closure"],
    "Java": ["java", "jvm", "spring", "class", "object", "inheritance", "polymorphism", "oop", "encapsulation"],
    "Python": ["python", "pip", "django", "flask", "pandas", "numpy"],
    "SQL": ["sql", "mysql", "query", "select", "join", "where", "group by", "table", "normalization"],
    "React": ["react", "jsx", "hook", "usestate", "useeffect", "component", "next.js"],
    "Database": ["database", "db", "schema", "nosql", "mongodb", "redis", "crud"],
    "Data Structures": ["array", "linked list", "stack", "queue", "tree", "graph", "hash", "heap"],
    "Algorithms": ["algorithm", "sorting", "binary search", "dynamic programming", "recursion", "bfs", "dfs"],
    "CSS": ["css", "flexbox", "grid", "responsive", "animation", "tailwind"],
    "HTML": ["html", "dom", "semantic", "form"],
    "Backend": ["api", "rest", "graphql", "server", "microservice", "docker"],
    "Networking": ["network", "tcp", "http", "dns", "ip", "osi", "socket"],
  }

  const found: string[] = []
  for (const [topic, keywords] of Object.entries(TOPICS)) {
    if (keywords.some(kw => lower.includes(kw))) {
      found.push(topic)
    }
  }
  return found.length > 0 ? found.slice(0, 3) : ["General"]
}

"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { 
  History, Search, Calendar, Clock, MessageCircle, BookOpen, Target, Brain, Award, 
  TrendingUp, Download, Eye, Trash2, Star, CheckCircle, AlertCircle, Home, Settings, User, Activity
} from "lucide-react"

import { getAvatarUrl } from "@/lib/avatar"
import { UserSidebar } from "@/components/sidebar/UserSidebar"
import { getAllSessions, onChatUpdate, clearAllSessions } from "@/lib/chatHistoryStore"

interface HistoryItem {
  id: string
  type: "chat" | "note" | "practice" | "achievement"
  title: string
  description: string
  timestamp: Date
  duration?: number
  score?: number
  status: "completed" | "in-progress" | "failed"
  category: string
  tags: string[]
  metadata?: {
    questions?: number
    accuracy?: number
    topics?: string[]
    level?: string
    score?: number
  }
}

export default function HistoryPage() {
  const [userProfile, setUserProfile] = useState({ name: "Student", email: "", avatarUrl: "" })
  const [historyItems, setHistoryItems] = useState<HistoryItem[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedType, setSelectedType] = useState("All")
  const [sortBy, setSortBy] = useState("date")

  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: Home, href: "/user" },
    { id: "chat", label: "AI Chat", icon: MessageCircle, href: "/user/chat" },
    { id: "practice", label: "Practice", icon: Target, href: "/user/practice" },
    { id: "notes", label: "Smart Notes", icon: BookOpen, href: "/user/notes" },
    { id: "history", label: "History", icon: History, href: "/user/history" },
  ]

  useEffect(() => {
    // Load user profile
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

    // Combine static items with actual chat sessions
    const loadHistory = () => {
      const items: HistoryItem[] = []

      // Chat sessions from localStorage
      const chatSessions = getAllSessions()
      for (const session of chatSessions) {
        const userMsgCount = session.messages.filter(m => m.role === "user").length
        if (userMsgCount === 0) continue // Skip empty sessions
        items.push({
          id: session.id,
          type: "chat",
          title: session.title,
          description: session.messages.length > 0 
            ? session.messages[session.messages.length - 1].content.slice(0, 100) + (session.messages[session.messages.length - 1].content.length > 100 ? "..." : "")
            : "Started a conversation with AI.",
          timestamp: new Date(session.updatedAt),
          status: "completed",
          category: "AI Chat",
          tags: ["AI", "RAG", "LLM"],
          metadata: {
            questions: userMsgCount,
            topics: session.messages.filter(m => m.role === "user").slice(0, 3).map(m => m.content.slice(0, 30))
          }
        })
      }

      // Notes from localStorage
      try {
        const notesRaw = localStorage.getItem("user_notes")
        if (notesRaw) {
          const notes = JSON.parse(notesRaw)
          for (const note of notes) {
            items.push({
              id: `note_${note.id}`,
              type: "note",
              title: note.title,
              description: note.content?.slice(0, 100) || "Smart note",
              timestamp: new Date(note.createdAt),
              status: "completed",
              category: note.category || "General",
              tags: note.tags || [],
              metadata: { topics: note.tags }
            })
          }
        }
      } catch {}

      // Practice from localStorage
      try {
        const practiceRaw = localStorage.getItem("user_practice")
        if (practiceRaw) {
          const practices = JSON.parse(practiceRaw)
          for (const p of practices) {
            if (p.attempts === 0 && !p.completed) continue // Only show attempted ones
            items.push({
              id: `practice_${p.id}`,
              type: "practice",
              title: p.title,
              description: p.completed ? `Completed with ${p.score}% score` : "In progress",
              timestamp: new Date(p.lastAttempt || p.createdAt || Date.now()),
              duration: p.duration,
              score: p.score,
              status: p.completed ? "completed" : "in-progress",
              category: p.category || "General",
              tags: p.tags || [],
              metadata: { questions: p.questions, accuracy: p.score, level: p.difficulty }
            })
          }
        }
      } catch {}

      setHistoryItems(items)
    }

    loadHistory()
    const unsub = onChatUpdate(loadHistory)
    return unsub
  }, [])

  const types = ["All", "chat", "note", "practice", "achievement"]

  const filteredItems = historyItems.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    const matchesType = selectedType === "All" || item.type === selectedType
    return matchesSearch && matchesType
  })

  const sortedItems = [...filteredItems].sort((a, b) => {
    switch (sortBy) {
      case "date":
        return b.timestamp.getTime() - a.timestamp.getTime()
      case "title":
        return a.title.localeCompare(b.title)
      default:
        return 0
    }
  })

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "chat": return <MessageCircle className="h-5 w-5 text-blue-400" />
      case "note": return <BookOpen className="h-5 w-5 text-green-400" />
      case "practice": return <Target className="h-5 w-5 text-purple-400" />
      case "achievement": return <Award className="h-5 w-5 text-yellow-400" />
      default: return <History className="h-5 w-5 text-gray-400" />
    }
  }

  const getTypeBadgeColor = (type: string) => {
    switch (type) {
      case "chat": return "bg-blue-500/10 text-blue-400 border-blue-500/20"
      case "note": return "bg-green-500/10 text-green-400 border-green-500/20"
      case "practice": return "bg-purple-500/10 text-purple-400 border-purple-500/20"
      case "achievement": return "bg-yellow-500/10 text-yellow-400 border-yellow-500/20"
      default: return "bg-gray-500/10 text-gray-400 border-gray-500/20"
    }
  }

  const stats = {
    totalItems: historyItems.length,
    completedItems: historyItems.filter(item => item.status === "completed").length,
    chatSessions: historyItems.filter(item => item.type === "chat").length,
    practiceSessions: historyItems.filter(item => item.type === "practice").length,
  }

  const handleClearHistory = () => {
    if (confirm("Are you sure you want to clear all history? This will delete all chats, notes, and practice data.")) {
      clearAllSessions()
      localStorage.removeItem("user_notes")
      localStorage.removeItem("user_practice")
      setHistoryItems([])
    }
  }

  const formatDate = (date: Date) => {
    const now = new Date()
    const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60)
    
    if (diffInHours < 1) return "Just now"
    if (diffInHours < 24) return `${Math.max(1, Math.floor(diffInHours))} hours ago`
    if (diffInHours < 48) return "Yesterday"
    return date.toLocaleDateString()
  }

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg-base)" }}>
      <UserSidebar active="history" />

      {/* Main Content */}
      <div style={{ marginLeft: "256px" }}>
        {/* Header */}
        <div style={{ borderBottom: "1px solid var(--border-subtle)", background: "var(--header-bg)", backdropFilter: "blur(20px)" }}>
          <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "16px 24px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <History className="h-8 w-8" style={{ color: "var(--violet-400)" }} />
              <h2 className="glow-text" style={{ fontSize: "24px", fontWeight: 700 }}>Learning History</h2>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
              <Badge style={{ background: "var(--badge-green-bg)", color: "var(--badge-green-text)", border: "1px solid var(--badge-green-border)" }}>
                <Activity className="h-3 w-3 mr-1" /> Online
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

        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "24px" }}>
          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <Card className="border border-blue-800/30 bg-slate-800/50">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-400">Total Activities</p>
                    <p className="text-2xl font-bold text-white">{stats.totalItems}</p>
                  </div>
                  <History className="h-8 w-8 text-blue-400" />
                </div>
              </CardContent>
            </Card>
            <Card className="border border-blue-800/30 bg-slate-800/50">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-400">Completed</p>
                    <p className="text-2xl font-bold text-white">{stats.completedItems}</p>
                  </div>
                  <CheckCircle className="h-8 w-8 text-green-400" />
                </div>
              </CardContent>
            </Card>
            <Card className="border border-blue-800/30 bg-slate-800/50">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-400">Chat Sessions</p>
                    <p className="text-2xl font-bold text-white">{stats.chatSessions}</p>
                  </div>
                  <MessageCircle className="h-8 w-8 text-orange-400" />
                </div>
              </CardContent>
            </Card>
            <Card className="border border-blue-800/30 bg-slate-800/50">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-400">Practice Modules</p>
                    <p className="text-2xl font-bold text-white">{stats.practiceSessions}</p>
                  </div>
                  <Target className="h-8 w-8 text-purple-400" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Filters & Actions */}
          <div className="flex flex-col lg:flex-row gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500" />
              <Input
                placeholder="Search history..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-slate-800/50 border-blue-800/30 text-white placeholder-gray-500"
              />
            </div>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="px-4 py-2 bg-slate-800/50 border border-blue-800/30 rounded-lg text-white"
            >
              {types.map(type => (
                <option key={type} value={type}>{type === "All" ? "All Types" : type.charAt(0).toUpperCase() + type.slice(1)}</option>
              ))}
            </select>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 bg-slate-800/50 border border-blue-800/30 rounded-lg text-white"
            >
              <option value="date">Sort by Date</option>
              <option value="title">Sort by Title</option>
            </select>
            <Button variant="outline" onClick={handleClearHistory} className="border-red-600/50 text-red-400 hover:bg-red-950/20">
              <Trash2 className="h-4 w-4 mr-2" />
              Clear History
            </Button>
          </div>

          {/* History List */}
          <div className="space-y-4">
            {sortedItems.map((item) => (
              <Card key={item.id} className="border border-blue-800/30 bg-slate-800/50 hover:bg-slate-800/70 transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-lg flex items-center justify-center flex-shrink-0">
                      {getTypeIcon(item.type)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="text-lg font-semibold text-white mb-1">{item.title}</h3>
                          <p className="text-gray-300 text-sm">{item.description}</p>
                        </div>
                        <Badge className={`border ${getTypeBadgeColor(item.type)}`}>
                          {item.type}
                        </Badge>
                      </div>

                      <div className="flex flex-wrap gap-2 mb-3">
                        {item.tags.map((tag, index) => (
                          <span key={index} className="text-xs px-2 py-1 bg-slate-700/50 text-gray-300 rounded">
                            #{tag}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-4 text-gray-400">
                          <div className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            <span>{formatDate(item.timestamp)}</span>
                          </div>
                          {item.duration && (
                            <div className="flex items-center gap-1">
                              <Clock className="h-4 w-4" />
                              <span>{item.duration} min</span>
                            </div>
                          )}
                          {item.score && (
                            <div className="flex items-center gap-1">
                              <Star className="h-4 w-4" />
                              <span className="text-white">{item.score}%</span>
                            </div>
                          )}
                        </div>
                        <div className="flex gap-2">
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            className="text-gray-400 hover:text-white"
                            onClick={() => {
                              if (item.type === "chat") {
                                window.location.href = `/user/chat?session=${item.id}`
                              } else if (item.type === "note") {
                                window.location.href = `/user/notes`
                              } else if (item.type === "practice") {
                                window.location.href = `/user/practice`
                              }
                            }}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {sortedItems.length === 0 && (
            <div className="text-center py-12">
              <History className="h-12 w-12 text-gray-500 mx-auto mb-4" />
              <h3 className="text-xl font-medium text-white mb-2">No history yet</h3>
              <p className="text-gray-400 mb-4">
                {searchTerm || selectedType !== "All" 
                  ? "No activities match your filter."
                  : "Start chatting with AI to see your activity here!"
                }
              </p>
              {!searchTerm && selectedType === "All" && (
                <Button 
                  onClick={() => window.location.href = "/user/chat"}
                  className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white"
                >
                  <MessageCircle className="h-4 w-4 mr-2" />
                  Start Chatting
                </Button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

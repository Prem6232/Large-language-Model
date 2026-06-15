"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { 
  History,
  Search,
  Filter,
  Calendar,
  Clock,
  MessageCircle,
  BookOpen,
  Target,
  Brain,
  Award,
  TrendingUp,
  Download,
  Eye,
  Trash2,
  RefreshCw,
  ArrowUp,
  ArrowDown,
  Star,
  CheckCircle,
  XCircle,
  AlertCircle,
  FileText
} from "lucide-react"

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
  const [historyItems, setHistoryItems] = useState<HistoryItem[]>([
    {
      id: "1",
      type: "practice",
      title: "JavaScript Array Methods",
      description: "Completed practice session with 85% score",
      timestamp: new Date(Date.now() - 3600000),
      duration: 15,
      score: 85,
      status: "completed",
      category: "Programming",
      tags: ["JavaScript", "Arrays"],
      metadata: {
        questions: 10,
        accuracy: 85,
        topics: ["map", "filter", "reduce"],
        level: "Medium"
      }
    },
    {
      id: "2",
      type: "chat",
      title: "React Hooks Discussion",
      description: "Had a detailed conversation about React hooks and their use cases",
      timestamp: new Date(Date.now() - 7200000),
      duration: 25,
      status: "completed",
      category: "Frontend",
      tags: ["React", "Hooks", "JavaScript"],
      metadata: {
        topics: ["useState", "useEffect", "custom hooks"],
        level: "Intermediate"
      }
    },
    {
      id: "3",
      type: "note",
      title: "SQL JOIN Operations",
      description: "Created comprehensive notes on SQL JOIN types",
      timestamp: new Date(Date.now() - 86400000),
      status: "completed",
      category: "Database",
      tags: ["SQL", "Database", "Queries"],
      metadata: {
        topics: ["INNER JOIN", "LEFT JOIN", "RIGHT JOIN", "FULL JOIN"]
      }
    },
    {
      id: "4",
      type: "achievement",
      title: "First Perfect Score",
      description: "Achieved 100% score in CSS Grid Layout practice",
      timestamp: new Date(Date.now() - 172800000),
      status: "completed",
      category: "Achievement",
      tags: ["CSS", "Grid", "Milestone"],
      metadata: {
        level: "Easy",
        score: 100
      }
    },
    {
      id: "5",
      type: "practice",
      title: "Python Data Structures",
      description: "Attempted practice session but didn't complete",
      timestamp: new Date(Date.now() - 259200000),
      duration: 8,
      status: "in-progress",
      category: "Programming",
      tags: ["Python", "Data Structures"],
      metadata: {
        questions: 5,
        accuracy: 60,
        topics: ["lists", "tuples", "dictionaries"],
        level: "Easy"
      }
    },
    {
      id: "6",
      type: "chat",
      title: "Algorithm Complexity",
      description: "Discussed time and space complexity with AI tutor",
      timestamp: new Date(Date.now() - 345600000),
      duration: 30,
      status: "completed",
      category: "Algorithms",
      tags: ["Algorithms", "Complexity", "Big O"],
      metadata: {
        topics: ["O(n)", "O(log n)", "O(n²)", "Space complexity"],
        level: "Advanced"
      }
    }
  ])

  const [searchTerm, setSearchTerm] = useState("")
  const [selectedType, setSelectedType] = useState("All")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [selectedStatus, setSelectedStatus] = useState("All")
  const [sortBy, setSortBy] = useState("date")

  const types = ["All", "chat", "note", "practice", "achievement"]
  const categories = ["All", "Programming", "Database", "Frontend", "Algorithms", "Achievement"]
  const statuses = ["All", "completed", "in-progress", "failed"]

  const filteredItems = historyItems.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    const matchesType = selectedType === "All" || item.type === selectedType
    const matchesCategory = selectedCategory === "All" || item.category === selectedCategory
    const matchesStatus = selectedStatus === "All" || item.status === selectedStatus
    return matchesSearch && matchesType && matchesCategory && matchesStatus
  })

  const sortedItems = [...filteredItems].sort((a, b) => {
    switch (sortBy) {
      case "date":
        return b.timestamp.getTime() - a.timestamp.getTime()
      case "title":
        return a.title.localeCompare(b.title)
      case "duration":
        return (b.duration || 0) - (a.duration || 0)
      case "score":
        return (b.score || 0) - (a.score || 0)
      default:
        return 0
    }
  })

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "chat": return <MessageCircle className="h-5 w-5" />
      case "note": return <BookOpen className="h-5 w-5" />
      case "practice": return <Target className="h-5 w-5" />
      case "achievement": return <Award className="h-5 w-5" />
      default: return <FileText className="h-5 w-5" />
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "chat": return "bg-blue-900/50 text-blue-300 border-blue-600/30"
      case "note": return "bg-green-900/50 text-green-300 border-green-600/30"
      case "practice": return "bg-purple-900/50 text-purple-300 border-purple-600/30"
      case "achievement": return "bg-yellow-900/50 text-yellow-300 border-yellow-600/30"
      default: return "bg-gray-900/50 text-gray-300 border-gray-600/30"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed": return <CheckCircle className="h-4 w-4 text-green-400" />
      case "in-progress": return <AlertCircle className="h-4 w-4 text-yellow-400" />
      case "failed": return <XCircle className="h-4 w-4 text-red-400" />
      default: return <Clock className="h-4 w-4 text-gray-400" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed": return "text-green-400"
      case "in-progress": return "text-yellow-400"
      case "failed": return "text-red-400"
      default: return "text-gray-400"
    }
  }

  const stats = {
    totalItems: historyItems.length,
    completedItems: historyItems.filter(item => item.status === "completed").length,
    totalDuration: historyItems.reduce((acc, item) => acc + (item.duration || 0), 0),
    averageScore: historyItems.filter(item => item.score).reduce((acc, item) => acc + (item.score || 0), 0) / historyItems.filter(item => item.score).length || 0,
    chatSessions: historyItems.filter(item => item.type === "chat").length,
    practiceSessions: historyItems.filter(item => item.type === "practice").length,
    notesCreated: historyItems.filter(item => item.type === "note").length,
    achievements: historyItems.filter(item => item.type === "achievement").length
  }

  const exportHistory = () => {
    const dataStr = JSON.stringify(historyItems, null, 2)
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr)
    const exportFileDefaultName = `learning_history_${new Date().toISOString().split('T')[0]}.json`
    const linkElement = document.createElement('a')
    linkElement.setAttribute('href', dataUri)
    linkElement.setAttribute('download', exportFileDefaultName)
    linkElement.click()
  }

  const clearHistory = () => {
    if (confirm("Are you sure you want to clear all history? This action cannot be undone.")) {
      setHistoryItems([])
    }
  }

  const formatDate = (date: Date) => {
    const now = new Date()
    const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60)
    
    if (diffInHours < 1) return "Just now"
    if (diffInHours < 24) return `${Math.floor(diffInHours)} hours ago`
    if (diffInHours < 48) return "Yesterday"
    return date.toLocaleDateString()
  }

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Header */}
      <div className="border-b border-blue-800/30 bg-slate-900/50 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <History className="h-8 w-8 text-cyan-400" />
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Learning History
              </h1>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" onClick={exportHistory} className="border-blue-800/30 text-gray-300">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button variant="outline" onClick={clearHistory} className="border-red-600/50 text-red-400">
                <Trash2 className="h-4 w-4 mr-2" />
                Clear All
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-6">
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
                  <p className="text-sm text-gray-400">Total Time</p>
                  <p className="text-2xl font-bold text-white">{Math.round(stats.totalDuration)}m</p>
                </div>
                <Clock className="h-8 w-8 text-orange-400" />
              </div>
            </CardContent>
          </Card>
          <Card className="border border-blue-800/30 bg-slate-800/50">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400">Avg Score</p>
                  <p className="text-2xl font-bold text-white">{Math.round(stats.averageScore)}%</p>
                </div>
                <TrendingUp className="h-8 w-8 text-purple-400" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Activity Type Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <Card className="border border-blue-800/30 bg-slate-800/50">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400">Chat Sessions</p>
                  <p className="text-xl font-bold text-white">{stats.chatSessions}</p>
                </div>
                <MessageCircle className="h-6 w-6 text-blue-400" />
              </div>
            </CardContent>
          </Card>
          <Card className="border border-blue-800/30 bg-slate-800/50">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400">Practice Sessions</p>
                  <p className="text-xl font-bold text-white">{stats.practiceSessions}</p>
                </div>
                <Target className="h-6 w-6 text-purple-400" />
              </div>
            </CardContent>
          </Card>
          <Card className="border border-blue-800/30 bg-slate-800/50">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400">Notes Created</p>
                  <p className="text-xl font-bold text-white">{stats.notesCreated}</p>
                </div>
                <BookOpen className="h-6 w-6 text-green-400" />
              </div>
            </CardContent>
          </Card>
          <Card className="border border-blue-800/30 bg-slate-800/50">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400">Achievements</p>
                  <p className="text-xl font-bold text-white">{stats.achievements}</p>
                </div>
                <Award className="h-6 w-6 text-yellow-400" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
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
              <option key={type} value={type}>{type.charAt(0).toUpperCase() + type.slice(1)}</option>
            ))}
          </select>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-4 py-2 bg-slate-800/50 border border-blue-800/30 rounded-lg text-white"
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="px-4 py-2 bg-slate-800/50 border border-blue-800/30 rounded-lg text-white"
          >
            {statuses.map(status => (
              <option key={status} value={status}>{status.charAt(0).toUpperCase() + status.slice(1)}</option>
            ))}
          </select>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2 bg-slate-800/50 border border-blue-800/30 rounded-lg text-white"
          >
            <option value="date">Sort by Date</option>
            <option value="title">Sort by Title</option>
            <option value="duration">Sort by Duration</option>
            <option value="score">Sort by Score</option>
          </select>
        </div>

        {/* History Timeline */}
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
                      <div className="flex items-center gap-2">
                        {getStatusIcon(item.status)}
                        <Badge className={getTypeColor(item.type)}>
                          {item.type}
                        </Badge>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-3">
                      {item.tags.map((tag, index) => (
                        <span key={index} className="text-xs px-2 py-1 bg-slate-700/50 text-gray-300 rounded">
                          #{tag}
                        </span>
                      ))}
                    </div>

                    {item.metadata && (
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-3">
                        {item.metadata.questions && (
                          <div className="text-sm">
                            <span className="text-gray-400">Questions:</span>
                            <span className="text-white ml-2">{item.metadata.questions}</span>
                          </div>
                        )}
                        {item.metadata.accuracy && (
                          <div className="text-sm">
                            <span className="text-gray-400">Accuracy:</span>
                            <span className="text-white ml-2">{item.metadata.accuracy}%</span>
                          </div>
                        )}
                        {item.metadata.level && (
                          <div className="text-sm">
                            <span className="text-gray-400">Level:</span>
                            <span className="text-white ml-2">{item.metadata.level}</span>
                          </div>
                        )}
                        {item.metadata.topics && (
                          <div className="text-sm">
                            <span className="text-gray-400">Topics:</span>
                            <span className="text-white ml-2">{item.metadata.topics.slice(0, 2).join(", ")}{item.metadata.topics.length > 2 ? "..." : ""}</span>
                          </div>
                        )}
                      </div>
                    )}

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
                        <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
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
            <h3 className="text-xl font-medium text-white mb-2">No history found</h3>
            <p className="text-gray-400">
              Try adjusting your search or filters to find what you're looking for.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { 
  Target,
  Play,
  Clock,
  CheckCircle,
  XCircle,
  RefreshCw,
  Award,
  TrendingUp,
  Brain,
  Code,
  Database,
  Globe,
  BarChart3,
  Zap,
  Timer,
  Star,
  ArrowRight,
  Filter,
  Search
} from "lucide-react"

interface PracticeSession {
  id: string
  title: string
  description: string
  category: string
  difficulty: "Easy" | "Medium" | "Hard"
  duration: number
  questions: number
  completed: boolean
  score?: number
  bestScore?: number
  attempts: number
  lastAttempt?: Date
  tags: string[]
}

export default function PracticePage() {
  const [sessions, setSessions] = useState<PracticeSession[]>([
    {
      id: "1",
      title: "JavaScript Array Methods",
      description: "Practice map, filter, reduce and other array methods",
      category: "Programming",
      difficulty: "Medium",
      duration: 15,
      questions: 10,
      completed: true,
      score: 85,
      bestScore: 92,
      attempts: 3,
      lastAttempt: new Date(Date.now() - 86400000),
      tags: ["JavaScript", "Arrays", "Functions"]
    },
    {
      id: "2",
      title: "SQL JOIN Operations",
      description: "Master INNER JOIN, LEFT JOIN, RIGHT JOIN and FULL JOIN",
      category: "Database",
      difficulty: "Hard",
      duration: 20,
      questions: 15,
      completed: true,
      score: 78,
      bestScore: 78,
      attempts: 2,
      lastAttempt: new Date(Date.now() - 172800000),
      tags: ["SQL", "Database", "Queries"]
    },
    {
      id: "3",
      title: "React Hooks Fundamentals",
      description: "Learn useState, useEffect, and custom hooks",
      category: "Frontend",
      difficulty: "Medium",
      duration: 18,
      questions: 12,
      completed: false,
      attempts: 0,
      tags: ["React", "Hooks", "Frontend"]
    },
    {
      id: "4",
      title: "Binary Search Algorithms",
      description: "Implement and understand binary search patterns",
      category: "Algorithms",
      difficulty: "Hard",
      duration: 25,
      questions: 8,
      completed: false,
      attempts: 0,
      tags: ["Algorithms", "Search", "Complexity"]
    },
    {
      id: "5",
      title: "CSS Grid Layout",
      description: "Master CSS Grid for responsive layouts",
      category: "Frontend",
      difficulty: "Easy",
      duration: 12,
      questions: 8,
      completed: true,
      score: 95,
      bestScore: 95,
      attempts: 1,
      lastAttempt: new Date(Date.now() - 259200000),
      tags: ["CSS", "Grid", "Layout"]
    },
    {
      id: "6",
      title: "Python Data Structures",
      description: "Lists, tuples, dictionaries, and sets in Python",
      category: "Programming",
      difficulty: "Easy",
      duration: 15,
      questions: 10,
      completed: false,
      attempts: 0,
      tags: ["Python", "Data Structures", "Basics"]
    }
  ])

  const [selectedCategory, setSelectedCategory] = useState("All")
  const [selectedDifficulty, setSelectedDifficulty] = useState("All")
  const [searchTerm, setSearchTerm] = useState("")
  const [activeSession, setActiveSession] = useState<string | null>(null)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<string[]>([])
  const [sessionStartTime, setSessionStartTime] = useState<number | null>(null)

  const categories = ["All", "Programming", "Database", "Frontend", "Algorithms", "Backend"]
  const difficulties = ["All", "Easy", "Medium", "Hard"]

  const filteredSessions = sessions.filter(session => {
    const matchesCategory = selectedCategory === "All" || session.category === selectedCategory
    const matchesDifficulty = selectedDifficulty === "All" || session.difficulty === selectedDifficulty
    const matchesSearch = session.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         session.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         session.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    return matchesCategory && matchesDifficulty && matchesSearch
  })

  const stats = {
    totalSessions: sessions.length,
    completedSessions: sessions.filter(s => s.completed).length,
    averageScore: sessions.filter(s => s.completed).reduce((acc, s) => acc + (s.score || 0), 0) / sessions.filter(s => s.completed).length || 0,
    totalTime: sessions.reduce((acc, s) => acc + s.duration * s.attempts, 0),
    bestScore: Math.max(...sessions.map(s => s.bestScore || 0))
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Easy": return "bg-green-900/50 text-green-300 border-green-600/30"
      case "Medium": return "bg-yellow-900/50 text-yellow-300 border-yellow-600/30"
      case "Hard": return "bg-red-900/50 text-red-300 border-red-600/30"
      default: return "bg-gray-900/50 text-gray-300 border-gray-600/30"
    }
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Programming": return <Code className="h-5 w-5" />
      case "Database": return <Database className="h-5 w-5" />
      case "Frontend": return <Globe className="h-5 w-5" />
      case "Algorithms": return <BarChart3 className="h-5 w-5" />
      case "Backend": return <Brain className="h-5 w-5" />
      default: return <Target className="h-5 w-5" />
    }
  }

  const startSession = (sessionId: string) => {
    setActiveSession(sessionId)
    setCurrentQuestion(0)
    setAnswers([])
    setSessionStartTime(Date.now())
  }

  const endSession = (sessionId: string, score: number) => {
    const session = sessions.find(s => s.id === sessionId)
    if (session) {
      setSessions(sessions.map(s => 
        s.id === sessionId 
          ? { 
              ...s, 
              completed: true, 
              score, 
              bestScore: Math.max(score, s.bestScore || 0),
              attempts: s.attempts + 1,
              lastAttempt: new Date()
            }
          : s
      ))
    }
    setActiveSession(null)
    setSessionStartTime(null)
  }

  const resetProgress = (sessionId: string) => {
    if (confirm("Are you sure you want to reset your progress for this session?")) {
      setSessions(sessions.map(s => 
        s.id === sessionId 
          ? { ...s, completed: false, score: undefined, attempts: 0, lastAttempt: undefined }
          : s
      ))
    }
  }

  if (activeSession) {
    const session = sessions.find(s => s.id === activeSession)
    if (!session) return null

    return (
      <div className="min-h-screen bg-slate-950">
        <div className="border-b border-blue-800/30 bg-slate-900/50 backdrop-blur-xl">
          <div className="max-w-4xl mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Target className="h-8 w-8 text-cyan-400" />
                <div>
                  <h1 className="text-xl font-bold text-white">{session.title}</h1>
                  <p className="text-sm text-gray-400">Question {currentQuestion + 1} of {session.questions}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 text-sm text-gray-300">
                  <Timer className="h-4 w-4" />
                  <span>{session.duration} min</span>
                </div>
                <Button variant="outline" onClick={() => setActiveSession(null)} className="border-red-600/50 text-red-400">
                  Exit Session
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-6 py-8">
          <div className="mb-6">
            <Progress value={(currentQuestion / session.questions) * 100} className="h-2" />
          </div>

          <Card className="border border-blue-800/30 bg-slate-800/50 mb-6">
            <CardHeader>
              <CardTitle className="text-white">
                Sample Question {currentQuestion + 1}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <p className="text-lg text-gray-300">
                  What is the correct way to create a new array in JavaScript using the map function?
                </p>
                <div className="space-y-3">
                  {[
                    "const newArray = oldArray.map(item => item * 2)",
                    "const newArray = map(oldArray, item => item * 2)",
                    "newArray = oldArray.mapFunction(item => item * 2)",
                    "const newArray = oldArray.createMap(item => item * 2)"
                  ].map((option, index) => (
                    <label key={index} className="flex items-center gap-3 p-4 border border-blue-800/30 rounded-lg cursor-pointer hover:bg-slate-700/50 transition-colors">
                      <input
                        type="radio"
                        name="answer"
                        value={option}
                        onChange={(e) => {
                          const newAnswers = [...answers]
                          newAnswers[currentQuestion] = e.target.value
                          setAnswers(newAnswers)
                        }}
                        className="text-blue-600"
                      />
                      <span className="text-gray-300">{option}</span>
                    </label>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="flex justify-between">
            <Button
              variant="outline"
              onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
              disabled={currentQuestion === 0}
              className="border-blue-800/30 text-gray-300"
            >
              Previous
            </Button>
            <div className="flex gap-2">
              {currentQuestion < session.questions - 1 ? (
                <Button
                  onClick={() => setCurrentQuestion(currentQuestion + 1)}
                  className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white"
                >
                  Next
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              ) : (
                <Button
                  onClick={() => endSession(activeSession, 85)}
                  className="bg-gradient-to-r from-green-600 to-emerald-500 hover:from-green-700 hover:to-emerald-600 text-white"
                >
                  Submit & Finish
                  <CheckCircle className="h-4 w-4 ml-2" />
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Header */}
      <div className="border-b border-blue-800/30 bg-slate-900/50 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Target className="h-8 w-8 text-cyan-400" />
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Practice Sessions
              </h1>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm text-gray-400">Your Best Score</p>
                <p className="text-2xl font-bold text-white">{stats.bestScore}%</p>
              </div>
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
                  <p className="text-sm text-gray-400">Total Sessions</p>
                  <p className="text-2xl font-bold text-white">{stats.totalSessions}</p>
                </div>
                <Target className="h-8 w-8 text-blue-400" />
              </div>
            </CardContent>
          </Card>
          <Card className="border border-blue-800/30 bg-slate-800/50">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400">Completed</p>
                  <p className="text-2xl font-bold text-white">{stats.completedSessions}</p>
                </div>
                <CheckCircle className="h-8 w-8 text-green-400" />
              </div>
            </CardContent>
          </Card>
          <Card className="border border-blue-800/30 bg-slate-800/50">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400">Average Score</p>
                  <p className="text-2xl font-bold text-white">{Math.round(stats.averageScore)}%</p>
                </div>
                <TrendingUp className="h-8 w-8 text-purple-400" />
              </div>
            </CardContent>
          </Card>
          <Card className="border border-blue-800/30 bg-slate-800/50">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400">Total Time</p>
                  <p className="text-2xl font-bold text-white">{Math.round(stats.totalTime)}m</p>
                </div>
                <Clock className="h-8 w-8 text-orange-400" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500" />
            <Input
              placeholder="Search practice sessions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-slate-800/50 border-blue-800/30 text-white placeholder-gray-500"
            />
          </div>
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
            value={selectedDifficulty}
            onChange={(e) => setSelectedDifficulty(e.target.value)}
            className="px-4 py-2 bg-slate-800/50 border border-blue-800/30 rounded-lg text-white"
          >
            {difficulties.map(diff => (
              <option key={diff} value={diff}>{diff}</option>
            ))}
          </select>
        </div>

        {/* Practice Sessions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSessions.map((session) => (
            <Card key={session.id} className="border border-blue-800/30 bg-slate-800/50 hover:bg-slate-800/70 transition-all duration-300">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-lg flex items-center justify-center">
                      {getCategoryIcon(session.category)}
                    </div>
                    <div>
                      <CardTitle className="text-white text-lg">{session.title}</CardTitle>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge className={getDifficultyColor(session.difficulty)}>
                          {session.difficulty}
                        </Badge>
                        <Badge className="bg-slate-700/50 text-gray-300 border-slate-600/30">
                          {session.category}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  {session.completed && (
                    <CheckCircle className="h-6 w-6 text-green-400" />
                  )}
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300 text-sm mb-4">{session.description}</p>
                
                <div className="flex flex-wrap gap-1 mb-4">
                  {session.tags.map((tag, index) => (
                    <span key={index} className="text-xs px-2 py-1 bg-slate-700/50 text-gray-300 rounded">
                      #{tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between text-sm text-gray-400 mb-4">
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    <span>{session.duration} min</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Target className="h-4 w-4" />
                    <span>{session.questions} questions</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <RefreshCw className="h-4 w-4" />
                    <span>{session.attempts} attempts</span>
                  </div>
                </div>

                {session.completed && (
                  <div className="mb-4">
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span className="text-gray-400">Last Score</span>
                      <span className="text-white font-medium">{session.score}%</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-400">Best Score</span>
                      <span className="text-green-400 font-medium">{session.bestScore}%</span>
                    </div>
                    <Progress value={session.score || 0} className="h-2 mt-2" />
                  </div>
                )}

                <div className="flex gap-2">
                  <Button
                    onClick={() => startSession(session.id)}
                    className="flex-1 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white"
                  >
                    {session.completed ? "Retake" : "Start"}
                    <Play className="h-4 w-4 ml-2" />
                  </Button>
                  {session.completed && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => resetProgress(session.id)}
                      className="border-red-600/50 text-red-400 hover:bg-red-900/20"
                    >
                      <RefreshCw className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredSessions.length === 0 && (
          <div className="text-center py-12">
            <Target className="h-12 w-12 text-gray-500 mx-auto mb-4" />
            <h3 className="text-xl font-medium text-white mb-2">No practice sessions found</h3>
            <p className="text-gray-400">
              Try adjusting your search or filters to find what you're looking for.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

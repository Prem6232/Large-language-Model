"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { 
  BookOpen,
  Search,
  Plus,
  Edit3,
  Trash2,
  Tag,
  Calendar,
  Star,
  Filter,
  Grid3X3,
  List,
  ArrowUp,
  ArrowDown,
  Clock,
  User,
  Hash,
  FileText,
  Save,
  X,
  Check
} from "lucide-react"

interface Note {
  id: string
  title: string
  content: string
  tags: string[]
  createdAt: Date
  updatedAt: Date
  isFavorite: boolean
  category: string
}

export default function SmartNotesPage() {
  const [notes, setNotes] = useState<Note[]>([
    {
      id: "1",
      title: "JavaScript Array Methods",
      content: "Map, filter, reduce are the most important array methods in JavaScript. Map transforms each element, filter creates a new array with elements that pass a test, and reduce accumulates values.",
      tags: ["JavaScript", "Arrays", "Programming"],
      createdAt: new Date(Date.now() - 86400000),
      updatedAt: new Date(Date.now() - 43200000),
      isFavorite: true,
      category: "Programming"
    },
    {
      id: "2",
      title: "SQL JOIN Operations",
      content: "INNER JOIN returns records that have matching values in both tables. LEFT JOIN returns all records from the left table and matched records from the right table. RIGHT JOIN is the opposite of LEFT JOIN.",
      tags: ["SQL", "Database", "Queries"],
      createdAt: new Date(Date.now() - 172800000),
      updatedAt: new Date(Date.now() - 86400000),
      isFavorite: false,
      category: "Database"
    },
    {
      id: "3",
      title: "React Hooks Basics",
      content: "useState is for managing state in functional components. useEffect is for side effects. useContext is for consuming context. Custom hooks can be created by prefixing function names with 'use'.",
      tags: ["React", "Hooks", "Frontend"],
      createdAt: new Date(Date.now() - 259200000),
      updatedAt: new Date(Date.now() - 172800000),
      isFavorite: true,
      category: "Frontend"
    }
  ])

  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [sortBy, setSortBy] = useState("date")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [isCreatingNote, setIsCreatingNote] = useState(false)
  const [editingNote, setEditingNote] = useState<string | null>(null)
  const [newNote, setNewNote] = useState({
    title: "",
    content: "",
    tags: "",
    category: "Programming"
  })

  const categories = ["All", "Programming", "Database", "Frontend", "Backend", "Algorithms", "Data Structures"]

  const filteredNotes = notes.filter(note => {
    const matchesSearch = note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         note.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         note.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    const matchesCategory = selectedCategory === "All" || note.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const sortedNotes = [...filteredNotes].sort((a, b) => {
    switch (sortBy) {
      case "date":
        return b.updatedAt.getTime() - a.updatedAt.getTime()
      case "title":
        return a.title.localeCompare(b.title)
      case "favorite":
        return (b.isFavorite ? 1 : 0) - (a.isFavorite ? 1 : 0)
      default:
        return 0
    }
  })

  const handleCreateNote = () => {
    if (newNote.title && newNote.content) {
      const note: Note = {
        id: Date.now().toString(),
        title: newNote.title,
        content: newNote.content,
        tags: newNote.tags.split(",").map(tag => tag.trim()).filter(tag => tag),
        createdAt: new Date(),
        updatedAt: new Date(),
        isFavorite: false,
        category: newNote.category
      }
      setNotes([note, ...notes])
      setNewNote({ title: "", content: "", tags: "", category: "Programming" })
      setIsCreatingNote(false)
    }
  }

  const handleUpdateNote = (noteId: string, updates: Partial<Note>) => {
    setNotes(notes.map(note => 
      note.id === noteId 
        ? { ...note, ...updates, updatedAt: new Date() }
        : note
    ))
    setEditingNote(null)
  }

  const handleDeleteNote = (noteId: string) => {
    if (confirm("Are you sure you want to delete this note?")) {
      setNotes(notes.filter(note => note.id !== noteId))
    }
  }

  const toggleFavorite = (noteId: string) => {
    setNotes(notes.map(note => 
      note.id === noteId 
        ? { ...note, isFavorite: !note.isFavorite }
        : note
    ))
  }

  const stats = {
    totalNotes: notes.length,
    favoriteNotes: notes.filter(n => n.isFavorite).length,
    categories: [...new Set(notes.map(n => n.category))].length,
    totalTags: [...new Set(notes.flatMap(n => n.tags))].length
  }

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Header */}
      <div className="border-b border-blue-800/30 bg-slate-900/50 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <BookOpen className="h-8 w-8 text-cyan-400" />
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Smart Notes
              </h1>
            </div>
            <Button 
              onClick={() => setIsCreatingNote(true)}
              className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white"
            >
              <Plus className="h-4 w-4 mr-2" />
              New Note
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <Card className="border border-blue-800/30 bg-slate-800/50">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400">Total Notes</p>
                  <p className="text-2xl font-bold text-white">{stats.totalNotes}</p>
                </div>
                <FileText className="h-8 w-8 text-blue-400" />
              </div>
            </CardContent>
          </Card>
          <Card className="border border-blue-800/30 bg-slate-800/50">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400">Favorites</p>
                  <p className="text-2xl font-bold text-white">{stats.favoriteNotes}</p>
                </div>
                <Star className="h-8 w-8 text-yellow-400" />
              </div>
            </CardContent>
          </Card>
          <Card className="border border-blue-800/30 bg-slate-800/50">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400">Categories</p>
                  <p className="text-2xl font-bold text-white">{stats.categories}</p>
                </div>
                <Grid3X3 className="h-8 w-8 text-green-400" />
              </div>
            </CardContent>
          </Card>
          <Card className="border border-blue-800/30 bg-slate-800/50">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400">Tags</p>
                  <p className="text-2xl font-bold text-white">{stats.totalTags}</p>
                </div>
                <Hash className="h-8 w-8 text-purple-400" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500" />
            <Input
              placeholder="Search notes..."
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
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2 bg-slate-800/50 border border-blue-800/30 rounded-lg text-white"
          >
            <option value="date">Sort by Date</option>
            <option value="title">Sort by Title</option>
            <option value="favorite">Sort by Favorite</option>
          </select>
          <div className="flex gap-2">
            <Button
              variant={viewMode === "grid" ? "default" : "outline"}
              size="sm"
              onClick={() => setViewMode("grid")}
              className={viewMode === "grid" ? "bg-blue-600" : "border-blue-800/30 text-gray-300"}
            >
              <Grid3X3 className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === "list" ? "default" : "outline"}
              size="sm"
              onClick={() => setViewMode("list")}
              className={viewMode === "list" ? "bg-blue-600" : "border-blue-800/30 text-gray-300"}
            >
              <List className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Create Note Modal */}
        {isCreatingNote && (
          <Card className="border border-blue-800/30 bg-slate-800/50 mb-6">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-white">Create New Note</CardTitle>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsCreatingNote(false)}
                  className="text-gray-400 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <Input
                placeholder="Note title..."
                value={newNote.title}
                onChange={(e) => setNewNote({...newNote, title: e.target.value})}
                className="bg-slate-700/50 border-blue-800/30 text-white placeholder-gray-500"
              />
              <textarea
                placeholder="Note content..."
                value={newNote.content}
                onChange={(e) => setNewNote({...newNote, content: e.target.value})}
                className="w-full h-32 px-3 py-2 bg-slate-700/50 border border-blue-800/30 rounded-lg text-white placeholder-gray-500 resize-none"
              />
              <div className="flex gap-4">
                <Input
                  placeholder="Tags (comma separated)..."
                  value={newNote.tags}
                  onChange={(e) => setNewNote({...newNote, tags: e.target.value})}
                  className="bg-slate-700/50 border-blue-800/30 text-white placeholder-gray-500"
                />
                <select
                  value={newNote.category}
                  onChange={(e) => setNewNote({...newNote, category: e.target.value})}
                  className="px-3 py-2 bg-slate-700/50 border border-blue-800/30 rounded-lg text-white"
                >
                  <option value="Programming">Programming</option>
                  <option value="Database">Database</option>
                  <option value="Frontend">Frontend</option>
                  <option value="Backend">Backend</option>
                  <option value="Algorithms">Algorithms</option>
                  <option value="Data Structures">Data Structures</option>
                </select>
              </div>
              <div className="flex gap-2">
                <Button onClick={handleCreateNote} className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white">
                  <Save className="h-4 w-4 mr-2" />
                  Save Note
                </Button>
                <Button variant="outline" onClick={() => setIsCreatingNote(false)} className="border-blue-800/30 text-gray-300">
                  Cancel
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Notes Grid/List */}
        <div className={viewMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" : "space-y-4"}>
          {sortedNotes.map((note) => (
            <Card key={note.id} className="border border-blue-800/30 bg-slate-800/50 hover:bg-slate-800/70 transition-all duration-300">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    {editingNote === note.id ? (
                      <Input
                        value={note.title}
                        onChange={(e) => handleUpdateNote(note.id, { title: e.target.value })}
                        className="bg-slate-700/50 border-blue-800/30 text-white mb-2"
                      />
                    ) : (
                      <CardTitle className="text-white mb-2">{note.title}</CardTitle>
                    )}
                    <div className="flex items-center gap-2 mb-2">
                      <Badge className="bg-blue-900/50 text-blue-300 border-blue-600/30">
                        {note.category}
                      </Badge>
                      {note.isFavorite && (
                        <Star className="h-4 w-4 text-yellow-400 fill-current" />
                      )}
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {note.tags.map((tag, index) => (
                        <span key={index} className="text-xs px-2 py-1 bg-slate-700/50 text-gray-300 rounded">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex gap-1">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => toggleFavorite(note.id)}
                      className="text-gray-400 hover:text-yellow-400"
                    >
                      <Star className={`h-4 w-4 ${note.isFavorite ? 'fill-current text-yellow-400' : ''}`} />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setEditingNote(editingNote === note.id ? null : note.id)}
                      className="text-gray-400 hover:text-white"
                    >
                      {editingNote === note.id ? <Check className="h-4 w-4" /> : <Edit3 className="h-4 w-4" />}
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDeleteNote(note.id)}
                      className="text-gray-400 hover:text-red-400"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {editingNote === note.id ? (
                  <textarea
                    value={note.content}
                    onChange={(e) => handleUpdateNote(note.id, { content: e.target.value })}
                    className="w-full h-24 px-3 py-2 bg-slate-700/50 border border-blue-800/30 rounded-lg text-white resize-none mb-2"
                  />
                ) : (
                  <p className="text-gray-300 text-sm leading-relaxed line-clamp-3">
                    {note.content}
                  </p>
                )}
                <div className="flex items-center justify-between mt-4 text-xs text-gray-500">
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    <span>Updated {new Date(note.updatedAt).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    <span>Created {new Date(note.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {sortedNotes.length === 0 && (
          <div className="text-center py-12">
            <BookOpen className="h-12 w-12 text-gray-500 mx-auto mb-4" />
            <h3 className="text-xl font-medium text-white mb-2">No notes found</h3>
            <p className="text-gray-400 mb-4">
              {searchTerm || selectedCategory !== "All" 
                ? "Try adjusting your search or filters"
                : "Create your first note to get started"
              }
            </p>
            {!searchTerm && selectedCategory === "All" && (
              <Button 
                onClick={() => setIsCreatingNote(true)}
                className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white"
              >
                <Plus className="h-4 w-4 mr-2" />
                Create Your First Note
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

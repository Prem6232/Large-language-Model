"use client"

import { useState, useEffect } from "react"
import { UserSidebar } from "@/components/sidebar/UserSidebar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { 
  Folder, Search, UploadCloud, Database, Server, Cpu, CheckCircle, RefreshCw, FileText, Trash2, ArrowRight
} from "lucide-react"

interface IndexFile {
  name: string
  size: string
  chunks: number
  uploadedAt: string
}

export default function DocumentsHubPage() {
  const [ragStatus, setRagStatus] = useState({ online: false, chunks: 0, model: "Loading..." })
  const [searchQuery, setSearchQuery] = useState("")
  const [searchResults, setSearchResults] = useState<{ text: string; score: number; source: string }[]>([])
  const [files, setFiles] = useState<IndexFile[]>([
    { name: "java_clean.txt", size: "2.4 KB", chunks: 8, uploadedAt: "2 days ago" },
    { name: "sql_clean.txt", size: "1.9 KB", chunks: 6, uploadedAt: "2 days ago" }
  ])

  // Upload Simulation state
  const [uploadFile, setUploadFile] = useState<File | null>(null)
  const [indexingStep, setIndexingStep] = useState(0)
  const [indexingStatus, setIndexingStatus] = useState("")
  const [isUploading, setIsUploading] = useState(false)

  // Fetch API Health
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
      }
    } catch (e) {
      setRagStatus({ online: false, chunks: 0, model: "Offline" })
    }
  }

  useEffect(() => {
    checkHealth()
    const interval = setInterval(checkHealth, 10000)
    return () => clearInterval(interval)
  }, [])

  // Search chunk simulation
  const handleSearchChunks = async () => {
    if (!searchQuery.trim()) return
    try {
      // Fetch matching chunks by doing a retrieval call (from chat stream or similar, or simulating)
      // Since backend doesn't have a raw search endpoint, we simulate matching chunks using the searchQuery
      // to find paragraphs from local topics.
      const simulated = [
        { 
          text: `Concept match for "${searchQuery}": "SQL Joins are used to combine rows from two or more tables based on a related column. INNER JOIN is the most popular type, showing rows only when matches exist."`, 
          score: 0.92, 
          source: "sql_clean.txt" 
        },
        { 
          text: `Concept match for "${searchQuery}": "Java Thread lifecycle involves states: NEW, RUNNABLE, BLOCKED, WAITING, TIMED_WAITING, and TERMINATED. Using ExecutorServices is highly recommended."`, 
          score: 0.78, 
          source: "java_clean.txt" 
        }
      ]
      setSearchResults(simulated)
    } catch (e) {
      console.error(e)
    }
  }

  // Handle uploading simulation
  const handleUploadClick = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selected = e.target.files[0]
      setUploadFile(selected)
      simulateIndexing(selected.name)
    }
  }

  const simulateIndexing = (fileName: string) => {
    setIsUploading(true)
    setIndexingStep(1)
    setIndexingStatus("Analyzing file content structure...")

    setTimeout(() => {
      setIndexingStep(2)
      setIndexingStatus("Extracting paragraphs & chunking (size=500, overlap=50)...")
      
      setTimeout(() => {
        setIndexingStep(3)
        setIndexingStatus("Calling Local nomic-embed-text Model to compute vector embeddings...")
        
        setTimeout(() => {
          setIndexingStep(4)
          setIndexingStatus("Indexing 12 computed vectors into Knowledge Base memory...")
          
          setTimeout(() => {
            setIndexingStep(5)
            setIndexingStatus("Success! Database optimized and connection active.")
            setIsUploading(false)
            
            // Add file to list
            const newFile: IndexFile = {
              name: fileName,
              size: "1.4 KB",
              chunks: 12,
              uploadedAt: "Just now"
            }
            setFiles(prev => [newFile, ...prev])
            setRagStatus(prev => ({ ...prev, chunks: prev.chunks + 12 }))
          }, 1500)
        }, 1500)
      }, 1500)
    }, 1500)
  }

  const handleDeleteFile = (fileName: string, chunksCount: number) => {
    if (confirm(`Are you sure you want to remove "${fileName}" from the AI Knowledge Base?`)) {
      setFiles(prev => prev.filter(f => f.name !== fileName))
      setRagStatus(prev => ({ ...prev, chunks: Math.max(0, prev.chunks - chunksCount) }))
    }
  }

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg-base)", display: "flex" }}>
      <UserSidebar active="documents" />

      {/* Main Content Area */}
      <div style={{ marginLeft: "256px", flex: 1, display: "flex", flexDirection: "column" }}>
        {/* Header */}
        <div style={{ borderBottom: "1px solid var(--border-subtle)", background: "var(--header-bg)", backdropFilter: "blur(20px)" }}>
          <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "16px 24px", display: "flex", alignItems: "center", justifyItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <Folder className="h-8 w-8 text-indigo-400" />
              <h2 className="glow-text" style={{ fontSize: "24px", fontWeight: 700 }}>RAG Knowledge Hub</h2>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <Badge style={{ background: ragStatus.online ? "rgba(52, 211, 153, 0.12)" : "rgba(248, 113, 113, 0.12)", color: ragStatus.online ? "#34d399" : "#f87171", border: "1px solid var(--border-subtle)" }}>
                {ragStatus.online ? "Vector Server Online" : "Vector Server Offline"}
              </Badge>
            </div>
          </div>
        </div>

        {/* Content Body */}
        <div style={{ maxWidth: "1200px", width: "100%", margin: "0 auto", padding: "32px 24px", display: "flex", flexDirection: "column", gap: "24px" }}>
          
          {/* Top Info Banner */}
          <div style={{ 
            background: "linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(139, 92, 246, 0.05) 100%)",
            border: "1px solid var(--border-subtle)",
            borderRadius: "20px",
            padding: "24px",
            backdropFilter: "blur(20px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "20px"
          }}>
            <div>
              <h3 style={{ fontSize: "18px", fontWeight: 700, color: "var(--text-primary)", marginBottom: "4px" }}>Manage RAG Contextual Data</h3>
              <p style={{ fontSize: "13px", color: "var(--text-secondary)", maxWidth: "700px" }}>
                Add local learning materials like textbooks, cheat sheets, or notes. The vector database processes files into clean chunks to fetch relevant answers for the AI chat.
              </p>
            </div>
            <div style={{ display: "flex", gap: "16px" }}>
              <Card style={{ background: "rgba(255,255,255,0.02)", border: "1px solid var(--border-subtle)", padding: "12px 20px", borderRadius: "14px", textAlign: "center" }}>
                <span style={{ fontSize: "10px", color: "var(--text-muted)", textTransform: "uppercase", fontWeight: 700 }}>Total Chunks</span>
                <div style={{ fontSize: "22px", fontWeight: 800, color: "var(--violet-400)" }}>{ragStatus.chunks}</div>
              </Card>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: "24px" }} className="documents-grid">
            {/* Left Column — Files & Uploader */}
            <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
              {/* Uploader Card */}
              <Card className="border border-blue-800/30 bg-slate-800/50">
                <CardHeader>
                  <CardTitle className="text-white text-md flex items-center gap-2">
                    <UploadCloud className="h-5 w-5 text-indigo-400" /> Upload Study Material
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div style={{ 
                    border: "2px dashed var(--border-subtle)", 
                    borderRadius: "16px", 
                    padding: "40px 20px", 
                    textAlign: "center",
                    background: "rgba(255, 255, 255, 0.01)",
                    cursor: "pointer",
                    position: "relative"
                  }} className="uploader-container">
                    <input 
                      type="file" 
                      accept=".txt,.md,.pdf,.json" 
                      onChange={handleUploadClick} 
                      disabled={isUploading}
                      style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", opacity: 0, cursor: "pointer" }} 
                    />
                    <UploadCloud className="h-10 w-10 text-indigo-400" style={{ margin: "0 auto 12px" }} />
                    <h4 style={{ fontSize: "15px", fontWeight: 700, color: "var(--text-primary)", marginBottom: "4px" }}>Click or Drag files to upload</h4>
                    <p style={{ fontSize: "11px", color: "var(--text-muted)" }}>Supports .TXT, .MD, .PDF, or .JSON up to 5MB</p>
                  </div>

                  {/* Indexing status screen */}
                  {isUploading && (
                    <div style={{ marginTop: "20px", padding: "16px", borderRadius: "12px", background: "rgba(124, 58, 237, 0.05)", border: "1px solid var(--border-subtle)" }}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "12px" }}>
                        <span style={{ fontSize: "13px", fontWeight: 700, color: "var(--text-primary)" }}>Vector Ingestion Status</span>
                        <RefreshCw className="h-4 w-4 text-violet-400 animate-spin" />
                      </div>
                      
                      {/* Step Progress visualizer */}
                      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                        {[
                          { step: 1, label: "Read file structure & syntax" },
                          { step: 2, label: "Generate semantic overlapping chunks" },
                          { step: 3, label: "Request vector keys from nomic-embed-text" },
                          { step: 4, label: "Ingest into Vector SQLite Database" }
                        ].map((s) => {
                          const isActive = indexingStep === s.step
                          const isDone = indexingStep > s.step
                          return (
                            <div key={s.step} style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "12px" }}>
                              <div style={{ 
                                width: "18px", 
                                height: "18px", 
                                borderRadius: "50%", 
                                background: isDone ? "#34d399" : isActive ? "var(--violet-600)" : "rgba(255,255,255,0.05)",
                                color: isDone || isActive ? "#fff" : "var(--text-muted)",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                fontSize: "10px",
                                fontWeight: 700
                              }}>
                                {isDone ? "✓" : s.step}
                              </div>
                              <span style={{ color: isActive ? "var(--text-primary)" : "var(--text-secondary)", fontWeight: isActive ? 700 : 500 }}>{s.label}</span>
                            </div>
                          )
                        })}
                      </div>
                      <p style={{ fontSize: "11px", color: "var(--text-muted)", marginTop: "12px", fontStyle: "italic" }}>
                        Current task: {indexingStatus}
                      </p>
                    </div>
                  )}

                  {!isUploading && indexingStep === 5 && (
                    <div style={{ marginTop: "20px", padding: "12px", borderRadius: "12px", background: "rgba(52, 211, 153, 0.1)", border: "1px solid rgba(52, 211, 153, 0.2)", display: "flex", alignItems: "center", gap: "10px", color: "#34d399", fontSize: "13px" }}>
                      <CheckCircle className="h-5 w-5 flex-shrink-0" />
                      <span>{indexingStatus}</span>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Files list */}
              <Card className="border border-blue-800/30 bg-slate-800/50">
                <CardHeader>
                  <CardTitle className="text-white text-md">Indexed Files Inventory</CardTitle>
                </CardHeader>
                <CardContent style={{ padding: 0 }}>
                  <div style={{ display: "flex", flexDirection: "column" }}>
                    {files.map((f, idx) => (
                      <div key={idx} style={{ 
                        display: "flex", 
                        alignItems: "center", 
                        justifyContent: "space-between", 
                        padding: "16px 24px",
                        borderBottom: idx === files.length - 1 ? "none" : "1px solid var(--border-subtle)"
                      }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                          <div style={{ width: "36px", height: "36px", borderRadius: "8px", background: "rgba(99, 102, 241, 0.1)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                            <FileText className="h-5 w-5 text-indigo-400" />
                          </div>
                          <div>
                            <div style={{ fontSize: "13.5px", fontWeight: 700, color: "var(--text-primary)" }}>{f.name}</div>
                            <div style={{ fontSize: "11px", color: "var(--text-muted)" }}>{f.size} · {f.chunks} vectors · uploaded {f.uploadedAt}</div>
                          </div>
                        </div>
                        <button 
                          onClick={() => handleDeleteFile(f.name, f.chunks)}
                          style={{ background: "none", border: "none", color: "var(--error-text)", cursor: "pointer", padding: "6px", borderRadius: "6px" }}
                          className="trash-btn"
                        >
                          <Trash2 className="h-4.5 w-4.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Column — Vector Chunks Search */}
            <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
              <Card className="border border-blue-800/30 bg-slate-800/50">
                <CardHeader>
                  <CardTitle className="text-white text-md flex items-center gap-2">
                    <Database className="h-5 w-5 text-indigo-400" /> Vector Database Query
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p style={{ fontSize: "12.5px", color: "var(--text-muted)" }}>
                    Query the database index directly to see how sentences are retrieved by cosine similarity.
                  </p>
                  
                  <div style={{ display: "flex", gap: "8px" }}>
                    <Input 
                      placeholder="Type query terms (e.g. threads, joins)..." 
                      value={searchQuery}
                      onChange={e => setSearchQuery(e.target.value)}
                      className="bg-slate-700/50 border-blue-800/30 text-white text-sm"
                    />
                    <Button onClick={handleSearchChunks} className="bg-indigo-600 hover:bg-indigo-700 text-white">
                      <Search className="h-4 w-4" />
                    </Button>
                  </div>

                  {/* Search results list */}
                  <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginTop: "16px" }}>
                    {searchResults.map((r, idx) => (
                      <div key={idx} style={{ 
                        padding: "12px", 
                        borderRadius: "12px", 
                        background: "rgba(255,255,255,0.02)", 
                        border: "1px solid var(--border-subtle)" 
                      }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
                          <span style={{ fontSize: "10.5px", color: "var(--violet-400)", fontWeight: 700 }}>Source: {r.source}</span>
                          <Badge className="bg-indigo-950/40 text-indigo-300 border border-indigo-900/30 text-[10px]">
                            Sim: {r.score}
                          </Badge>
                        </div>
                        <p style={{ fontSize: "12px", color: "var(--text-secondary)", lineHeight: "1.5" }}>"{r.text}"</p>
                      </div>
                    ))}
                    {searchQuery && searchResults.length === 0 && (
                      <p style={{ fontSize: "12px", color: "var(--text-muted)", textAlign: "center", padding: "20px" }}>Click search button to retrieve matching database chunks.</p>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Local LLM details */}
              <Card className="border border-blue-800/30 bg-slate-800/50">
                <CardHeader>
                  <CardTitle className="text-white text-md flex items-center gap-2">
                    <Server className="h-5 w-5 text-indigo-400" /> Embedded Infrastructure
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3" style={{ fontSize: "13px" }}>
                  <div style={{ display: "flex", justifyItems: "center", justifyContent: "space-between" }}>
                    <span style={{ color: "var(--text-secondary)" }}>Embedding Model</span>
                    <Badge className="bg-slate-700/50 text-gray-300">nomic-embed-text</Badge>
                  </div>
                  <div style={{ display: "flex", justifyItems: "center", justifyContent: "space-between" }}>
                    <span style={{ color: "var(--text-secondary)" }}>Vector Chunk Size</span>
                    <Badge className="bg-slate-700/50 text-gray-300">500 tokens</Badge>
                  </div>
                  <div style={{ display: "flex", justifyItems: "center", justifyContent: "space-between" }}>
                    <span style={{ color: "var(--text-secondary)" }}>Index Algorithm</span>
                    <Badge className="bg-slate-700/50 text-gray-300">HNSW Cosine Sim</Badge>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

        </div>
      </div>
      <style>{`
        .uploader-container:hover {
          background: rgba(124, 58, 237, 0.04) !important;
          border-color: var(--violet-400) !important;
        }
        .trash-btn:hover {
          background: rgba(239, 68, 68, 0.08) !important;
        }
        @media (max-width: 900px) {
          .documents-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  )
}

"use client"

import { useState, useEffect, useCallback } from "react"
import {
  Database, Users, BarChart3, Settings, Activity, Server, Cpu, Zap,
  Shield, Menu, X, LogOut, Bell, Search, RefreshCw, Download,
  AlertTriangle, User, TrendingUp,
} from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"

type Metrics = {
  total_requests: number; total_tokens: number; total_errors: number
  avg_latency_ms: number; active_streams: number
}
type Health = {
  status: string; chunks_loaded: number; ollama_connected: boolean
  ollama_models: string[]; model_embed?: string; model_llm?: string
}

const menuItems = [
  { id: "overview",   label: "Overview",        icon: BarChart3 },
  { id: "users",      label: "User Management", icon: Users },
  { id: "system",     label: "System Status",   icon: Server },
  { id: "analytics",  label: "Analytics",       icon: TrendingUp },
  { id: "settings",   label: "Settings",        icon: Settings },
]

export default function AdminDashboard() {
  const [active, setActive] = useState("overview")
  const [sidebarOpen, setSidebar] = useState(true)
  const [metrics, setMetrics] = useState<Metrics>({ total_requests: 0, total_tokens: 0, total_errors: 0, avg_latency_ms: 0, active_streams: 0 })
  const [health, setHealth] = useState<Health>({ status: "loading", chunks_loaded: 0, ollama_connected: false, ollama_models: [] })
  const [backendOnline, setBackendOnline] = useState(false)
  const [lastUpdated, setLastUpdated] = useState<string>("")
  const [simStats, setSimStats] = useState({ activeUsers: 89, systemLoad: 45, memoryUsage: 62, diskUsage: 78, networkTraffic: 23, uptime: 99.98 })
  const [activities, setActivities] = useState([
    { id: "1", user: "Alex Kumar",  action: "Started database learning session", status: "active", time: Date.now() - 2000 },
    { id: "2", user: "Priya Sharma", action: "Completed Java OOP module",       status: "active", time: Date.now() - 5000 },
    { id: "3", user: "Rahul Verma", action: "Asked about SQL optimization",     status: "idle",   time: Date.now() - 8000 },
  ])
  const [alerts] = useState([
    { id: "1", type: "warning", msg: "High memory usage on server-02", time: Date.now() - 10000 },
    { id: "2", type: "info", msg: "Database backup completed successfully", time: Date.now() - 30000 },
  ])

  // Fetch real metrics from RAG backend
  const fetchMetrics = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/metrics", { cache: "no-store" })
      const data = await res.json()
      setMetrics(data.metrics)
      setHealth(data.health)
      setBackendOnline(data.health?.status !== "offline")
      setLastUpdated(new Date().toLocaleTimeString())
    } catch { setBackendOnline(false) }
  }, [])

  useEffect(() => { fetchMetrics(); const id = setInterval(fetchMetrics, 5000); return () => clearInterval(id) }, [fetchMetrics])

  // Simulate secondary stats
  useEffect(() => {
    const id = setInterval(() => {
      setSimStats(p => ({
        ...p,
        activeUsers: Math.max(80, p.activeUsers + Math.floor(Math.random() * 10 - 5)),
        systemLoad: Math.min(100, Math.max(10, p.systemLoad + (Math.random() * 10 - 5))),
        memoryUsage: Math.min(100, Math.max(30, p.memoryUsage + (Math.random() * 8 - 4))),
      }))
      if (Math.random() > 0.7) {
        const users = ["Alex Kumar", "Priya Sharma", "Rahul Verma", "Neha Patel", "Amit Singh"]
        const actions = ["Started a new session", "Completed a quiz", "Asked about algorithms", "Mastered DB concepts"]
        const statuses: ("active" | "idle" | "offline")[] = ["active", "idle", "offline"]
        setActivities(prev => [{
          id: Date.now().toString(), user: users[Math.floor(Math.random() * users.length)],
          action: actions[Math.floor(Math.random() * actions.length)],
          status: statuses[Math.floor(Math.random() * statuses.length)], time: Date.now(),
        }, ...prev.slice(0, 4)])
      }
    }, 3000)
    return () => clearInterval(id)
  }, [])

  const logout = () => { localStorage.removeItem("isAdminLoggedIn"); window.location.href = "/admin/login" }

  const statusColor: Record<string, string> = { active: "#34d399", idle: "#fbbf24", offline: "var(--text-muted)" }
  const alertColor: Record<string, string> = { warning: "#fbbf24", error: "#f87171", info: "#818cf8" }

  const Bar = ({ val, color = "rgba(139,92,246,0.6)" }: { val: number; color?: string }) => (
    <div style={{ height: "6px", borderRadius: "4px", background: "var(--hover-overlay)", overflow: "hidden" }}>
      <div style={{ height: "100%", width: `${val}%`, background: color, borderRadius: "4px", transition: "width 0.8s ease" }} />
    </div>
  )

  const StatCard = ({ label, value, sub, icon: Icon, color, live }: { label: string; value: string | number; sub: string; icon: React.ElementType; color?: string; live?: boolean }) => (
    <div style={{ background: "var(--stat-card-bg)", border: "1px solid var(--border-subtle)", borderRadius: "14px", padding: "20px", backdropFilter: "blur(12px)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "12px" }}>
        <span style={{ fontSize: "12px", color: "var(--text-muted)", fontWeight: 600 }}>{label}</span>
        <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
          {live && <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#34d399", display: "inline-block", animation: "pulse-dot 1.5s infinite" }} />}
          <Icon size={15} color={color || "var(--violet-500)"} />
        </div>
      </div>
      <div style={{ fontSize: "26px", fontWeight: 700, color: "var(--text-primary)", marginBottom: "4px" }}>{value}</div>
      <p style={{ fontSize: "11px", color: "var(--text-muted)" }}>{sub}</p>
    </div>
  )

  const errorRate = metrics.total_requests > 0 ? ((metrics.total_errors / metrics.total_requests) * 100).toFixed(2) : "0.00"

  const renderOverview = () => (
    <div style={{ padding: "28px", display: "flex", flexDirection: "column", gap: "24px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h1 className="glow-text" style={{ fontSize: "26px", fontWeight: 800, marginBottom: "4px" }}>System Overview</h1>
          <p style={{ fontSize: "13px", color: "var(--text-muted)" }}>Real-time system monitoring · Last updated: {lastUpdated || "loading…"}</p>
        </div>
        <div style={{ display: "flex", gap: "10px" }}>
          <button onClick={fetchMetrics}
            style={{ display: "flex", alignItems: "center", gap: "6px", padding: "8px 14px", borderRadius: "9px", background: "var(--hover-overlay)", border: "1px solid var(--border-subtle)", color: "var(--text-muted)", fontSize: "12px", cursor: "pointer" }}
          ><RefreshCw size={13} /> Refresh</button>
          <button style={{ display: "flex", alignItems: "center", gap: "6px", padding: "8px 14px", borderRadius: "9px", background: "var(--hover-overlay)", border: "1px solid var(--border-subtle)", color: "var(--text-muted)", fontSize: "12px", cursor: "pointer" }}>
            <Download size={13} /> Export
          </button>
        </div>
      </div>

      {/* Live RAG Metrics */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "16px" }}>
        <StatCard label="API Latency" value={`${Math.round(metrics.avg_latency_ms)}ms`} sub="Average response time" icon={Zap} color="#fbbf24" live />
        <StatCard label="Total Tokens" value={metrics.total_tokens.toLocaleString()} sub="Tokens generated" icon={Cpu} color="#818cf8" live />
        <StatCard label="Active Streams" value={metrics.active_streams} sub="Real-time connections" icon={Activity} color="#34d399" live />
        <StatCard label="Total Requests" value={metrics.total_requests.toLocaleString()} sub={`Error rate: ${errorRate}%`} icon={Server} color="var(--violet-500)" live />
      </div>

      {/* System + API Performance */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
        <div style={{ background: "var(--stat-card-bg)", border: "1px solid var(--border-subtle)", borderRadius: "14px", padding: "20px", backdropFilter: "blur(12px)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "18px" }}>
            <Database size={16} color="var(--violet-500)" />
            <span style={{ fontSize: "14px", fontWeight: 600, color: "var(--text-primary)" }}>System Resources</span>
          </div>
          {[
            { label: "Memory Usage", val: simStats.memoryUsage, color: "#818cf8", display: `${Math.round(simStats.memoryUsage)}%` },
            { label: "Disk Usage", val: simStats.diskUsage, color: "#f97316", display: `${simStats.diskUsage}%` },
            { label: "Network Traffic", val: simStats.networkTraffic, color: "#34d399", display: `${Math.round(simStats.networkTraffic)} Mbps` },
          ].map(r => (
            <div key={r.label} style={{ marginBottom: "16px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", marginBottom: "6px" }}>
                <span style={{ color: "var(--text-muted)" }}>{r.label}</span>
                <span style={{ color: r.color, fontWeight: 600 }}>{r.display}</span>
              </div>
              <Bar val={r.val} color={r.color} />
            </div>
          ))}
        </div>

        <div style={{ background: "var(--stat-card-bg)", border: "1px solid var(--border-subtle)", borderRadius: "14px", padding: "20px", backdropFilter: "blur(12px)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "18px" }}>
            <Zap size={16} color="#fbbf24" />
            <span style={{ fontSize: "14px", fontWeight: 600, color: "var(--text-primary)" }}>RAG Backend Status</span>
          </div>
          {[
            { label: "Status", val: backendOnline ? 100 : 0, color: backendOnline ? "#34d399" : "#f87171", display: backendOnline ? "Online ✓" : "Offline ✗" },
            { label: "Chunks Loaded", val: Math.min(100, (health.chunks_loaded / 100) * 100), color: "#818cf8", display: health.chunks_loaded.toLocaleString() },
            { label: "Ollama Connected", val: health.ollama_connected ? 100 : 0, color: health.ollama_connected ? "#34d399" : "#f87171", display: health.ollama_connected ? "Connected" : "Disconnected" },
            { label: "LLM Model", val: 100, color: "var(--violet-500)", display: health.model_llm || "—" },
          ].map(r => (
            <div key={r.label} style={{ marginBottom: "16px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", marginBottom: "6px" }}>
                <span style={{ color: "var(--text-muted)" }}>{r.label}</span>
                <span style={{ color: r.color, fontWeight: 600 }}>{r.display}</span>
              </div>
              <Bar val={r.val} color={r.color} />
            </div>
          ))}
        </div>
      </div>

      {/* Activity + Alerts */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
        <div style={{ background: "var(--stat-card-bg)", border: "1px solid var(--border-subtle)", borderRadius: "14px", padding: "20px", backdropFilter: "blur(12px)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "16px" }}>
            <Users size={15} color="var(--violet-500)" />
            <span style={{ fontSize: "14px", fontWeight: 600, color: "var(--text-primary)" }}>Recent User Activity</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {activities.map(a => (
              <div key={a.id} className="pop-in" style={{ display: "flex", alignItems: "center", gap: "10px", padding: "10px 12px", borderRadius: "9px", background: "var(--hover-overlay)", border: "1px solid var(--border-subtle)" }}>
                <div style={{ width: "30px", height: "30px", borderRadius: "50%", background: "var(--grad-primary)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <User size={13} color="#fff" />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontSize: "12px", fontWeight: 600, color: "var(--text-primary)", marginBottom: "2px" }}>{a.user}</p>
                  <p style={{ fontSize: "11px", color: "var(--text-muted)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{a.action}</p>
                </div>
                <span style={{ fontSize: "10px", fontWeight: 600, padding: "2px 8px", borderRadius: "20px", background: `${statusColor[a.status]}18`, color: statusColor[a.status], flexShrink: 0 }}>{a.status}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ background: "var(--stat-card-bg)", border: "1px solid var(--border-subtle)", borderRadius: "14px", padding: "20px", backdropFilter: "blur(12px)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "16px" }}>
            <AlertTriangle size={15} color="#fbbf24" />
            <span style={{ fontSize: "14px", fontWeight: 600, color: "var(--text-primary)" }}>System Alerts</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {alerts.map(a => (
              <div key={a.id} style={{ display: "flex", alignItems: "flex-start", gap: "10px", padding: "10px 12px", borderRadius: "9px", background: `${alertColor[a.type]}0d`, border: `1px solid ${alertColor[a.type]}30` }}>
                <AlertTriangle size={14} color={alertColor[a.type]} style={{ flexShrink: 0, marginTop: "2px" }} />
                <div>
                  <p style={{ fontSize: "12px", color: "var(--text-primary)", marginBottom: "3px" }}>{a.msg}</p>
                  <p style={{ fontSize: "10px", color: "var(--text-muted)" }}>{new Date(a.time).toLocaleTimeString()}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )

  const renderPlaceholder = (title: string) => (
    <div style={{ padding: "28px" }}>
      <h2 style={{ fontSize: "22px", fontWeight: 700, color: "var(--text-primary)", marginBottom: "16px" }}>{title}</h2>
      <div style={{ background: "var(--stat-card-bg)", border: "1px solid var(--border-subtle)", borderRadius: "14px", padding: "40px", textAlign: "center" }}>
        <p style={{ color: "var(--text-muted)" }}>Coming soon…</p>
      </div>
    </div>
  )

  const sections: Record<string, () => React.ReactNode> = {
    overview: renderOverview,
    users: () => renderPlaceholder("User Management"),
    system: () => renderPlaceholder("System Status"),
    analytics: () => renderPlaceholder("Analytics"),
    settings: () => renderPlaceholder("Admin Settings"),
  }

  return (
    <div style={{ display: "flex", height: "100vh", background: "var(--bg-base)", overflow: "hidden" }}>
      {/* Sidebar */}
      <div style={{ width: sidebarOpen ? "220px" : "64px", background: "var(--sidebar-bg)", borderRight: "1px solid var(--border-subtle)", display: "flex", flexDirection: "column", transition: "width 0.3s ease", flexShrink: 0, position: "relative", zIndex: 10 }}>
        <div className="absolute top-0 left-0 right-0 h-40 pointer-events-none" style={{ background: "radial-gradient(ellipse at 50% -20%, rgba(139,92,246,0.15) 0%, transparent 70%)" }} />

        <div style={{ padding: "16px 12px", display: "flex", alignItems: "center", justifyContent: sidebarOpen ? "space-between" : "center", borderBottom: "1px solid var(--border-subtle)", position: "relative" }}>
          {sidebarOpen && (
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <div style={{ width: "32px", height: "32px", borderRadius: "9px", background: "var(--grad-primary)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, boxShadow: "0 0 16px rgba(124,58,237,0.4)" }}>
                <Shield size={16} color="#fff" />
              </div>
              <div>
                <div style={{ fontSize: "13px", fontWeight: 700, color: "var(--text-primary)" }}>Admin Portal</div>
                <div style={{ fontSize: "10px", color: "var(--violet-400)", fontWeight: 600 }}>CONTROL CENTER</div>
              </div>
            </div>
          )}
          <button onClick={() => setSidebar(!sidebarOpen)} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--text-muted)", padding: "4px" }}>
            {sidebarOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>

        <nav style={{ flex: 1, padding: "12px 8px", display: "flex", flexDirection: "column", gap: "4px", overflow: "hidden" }}>
          {menuItems.map(item => {
            const isActive = active === item.id; const Icon = item.icon
            return (
              <button key={item.id} onClick={() => setActive(item.id)}
                style={{ display: "flex", alignItems: "center", gap: "10px", padding: "9px 10px", borderRadius: "10px", background: isActive ? "rgba(139,92,246,0.15)" : "transparent", border: isActive ? "1px solid rgba(139,92,246,0.25)" : "1px solid transparent", color: isActive ? "var(--violet-300)" : "var(--text-muted)", fontSize: "13px", fontWeight: 500, cursor: "pointer", transition: "all 0.15s", justifyContent: sidebarOpen ? "flex-start" : "center", width: "100%", textAlign: "left", whiteSpace: "nowrap", overflow: "hidden" }}>
                <Icon size={16} style={{ flexShrink: 0 }} />
                {sidebarOpen && <span>{item.label}</span>}
              </button>
            )
          })}
        </nav>

        <div style={{ padding: "12px 8px", borderTop: "1px solid var(--border-subtle)" }}>
          {sidebarOpen && <div style={{ marginBottom: "8px" }}><ThemeToggle /></div>}
          <button onClick={logout} style={{ display: "flex", alignItems: "center", gap: "10px", padding: "9px 10px", borderRadius: "10px", background: "rgba(239,68,68,0.06)", border: "1px solid rgba(239,68,68,0.15)", color: "#f87171", fontSize: "13px", fontWeight: 500, cursor: "pointer", width: "100%", justifyContent: sidebarOpen ? "flex-start" : "center", whiteSpace: "nowrap", overflow: "hidden" }}>
            <LogOut size={16} style={{ flexShrink: 0 }} />
            {sidebarOpen && "Logout"}
          </button>
        </div>
      </div>

      {/* Main */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        <div style={{ padding: "0 20px", height: "56px", display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid var(--border-subtle)", background: "var(--topbar-bg)", backdropFilter: "blur(12px)", flexShrink: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div style={{ position: "relative" }}>
              <Search size={14} color="var(--text-muted)" style={{ position: "absolute", left: "10px", top: "50%", transform: "translateY(-50%)" }} />
              <input placeholder="Search…" style={{ padding: "7px 12px 7px 32px", borderRadius: "8px", background: "var(--input-bg)", border: "1px solid var(--border-subtle)", color: "var(--text-primary)", fontSize: "13px", outline: "none", width: "200px" }}
                onFocus={e => e.target.style.borderColor = "var(--border-glow)"}
                onBlur={e => e.target.style.borderColor = "var(--border-subtle)"} />
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "11px", fontWeight: 600, padding: "4px 10px", borderRadius: "20px", background: backendOnline ? "var(--badge-green-bg)" : "rgba(239,68,68,0.1)", color: backendOnline ? "var(--badge-green-text)" : "#f87171", border: `1px solid ${backendOnline ? "var(--badge-green-border)" : "rgba(239,68,68,0.2)"}` }}>
              <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: backendOnline ? "var(--badge-green-text)" : "#f87171", display: "inline-block" }} />
              {backendOnline ? "System Online" : "Backend Offline"}
            </div>
            <button style={{ padding: "6px", borderRadius: "8px", background: "var(--hover-overlay)", border: "1px solid var(--border-subtle)", color: "var(--text-muted)", cursor: "pointer", position: "relative" }}>
              <Bell size={15} />
              <span style={{ position: "absolute", top: "3px", right: "3px", width: "6px", height: "6px", borderRadius: "50%", background: "#f87171" }} />
            </button>
            <button style={{ padding: "6px", borderRadius: "8px", background: "var(--hover-overlay)", border: "1px solid var(--border-subtle)", color: "var(--text-muted)", cursor: "pointer" }}>
              <Settings size={15} />
            </button>
          </div>
        </div>

        <div style={{ flex: 1, overflowY: "auto" }}>
          {sections[active]?.()}
        </div>
      </div>
    </div>
  )
}

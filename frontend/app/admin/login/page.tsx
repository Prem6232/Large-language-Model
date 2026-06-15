"use client"

import { useState } from "react"
import Link from "next/link"
import { Eye, EyeOff, Mail, Lock, Shield, ArrowRight, Database, Users, BarChart3, Settings, AlertCircle, CheckCircle } from "lucide-react"


export default function AdminLoginPage() {
  const [email, setEmail]     = useState("")
  const [password, setPassword] = useState("")
  const [showPw, setShowPw]   = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState("")
  const [success, setSuccess] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.includes("admin")) { setError("Please use admin credentials"); return }
    if (password.length < 6)     { setError("Invalid admin password"); return }
    setLoading(true); setError("")
    setTimeout(() => {
      localStorage.setItem("isAdminLoggedIn", "true")
      setSuccess("Admin authenticated! Redirecting…")
      setTimeout(() => window.location.href = "/admin/dashboard", 1200)
      setLoading(false)
    }, 1600)
  }

  const features = [
    { icon: Database,  label: "System Overview",       desc: "Real-time database monitoring and performance metrics" },
    { icon: Users,     label: "User Management",       desc: "Manage accounts, permissions and access controls" },
    { icon: BarChart3, label: "Analytics Dashboard",   desc: "Comprehensive analytics and reporting tools" },
    { icon: Settings,  label: "System Configuration",  desc: "Platform settings and configuration management" },
  ]

  return (
    <div style={{ minHeight:"100vh", background:"var(--bg-base)", display:"flex", alignItems:"center", justifyContent:"center", padding:"24px", position:"relative", overflow:"hidden" }}>
      {/* Blobs */}
      <div style={{ position:"absolute", top:"-15%", right:"-10%", width:"500px", height:"500px", borderRadius:"50%", background:"rgba(139,92,246,0.1)", filter:"blur(110px)", pointerEvents:"none" }} />
      <div style={{ position:"absolute", bottom:"-15%", left:"-10%", width:"450px", height:"450px", borderRadius:"50%", background:"rgba(79,70,229,0.1)", filter:"blur(110px)", pointerEvents:"none" }} />

      <div style={{ width:"100%", maxWidth:"960px", display:"grid", gridTemplateColumns:"1fr 1fr", gap:"52px", position:"relative", zIndex:1 }} className="auth-grid">

        {/* Left */}
        <div style={{ display:"flex", flexDirection:"column", justifyContent:"center", gap:"28px" }}>
          <div style={{ display:"flex", alignItems:"center", gap:"12px" }}>
            <div style={{ width:"48px", height:"48px", borderRadius:"14px", background:"var(--grad-primary)", display:"flex", alignItems:"center", justifyContent:"center", boxShadow:"0 0 28px rgba(124,58,237,0.45)" }}>
              <Shield size={24} color="#fff" />
            </div>
            <div>
              <h1 className="glow-text" style={{ fontSize:"22px", fontWeight:800 }}>Admin Portal</h1>
              <p style={{ fontSize:"12px", color:"var(--text-muted)" }}>System Management Center</p>
            </div>
          </div>

          <div>
            <h2 style={{ fontSize:"34px", fontWeight:800, color:"var(--text-primary)", lineHeight:1.2, marginBottom:"10px" }}>Secure Access</h2>
            <p style={{ fontSize:"14px", color:"var(--text-muted)", lineHeight:1.7 }}>
              Welcome to the admin control panel. Monitor performance, manage users, and oversee platform operations from this centralized dashboard.
            </p>
          </div>

          <div style={{ display:"flex", flexDirection:"column", gap:"16px" }}>
            {features.map(({ icon: Icon, label, desc }) => (
              <div key={label} style={{ display:"flex", alignItems:"flex-start", gap:"14px" }}>
                <div style={{ width:"36px", height:"36px", borderRadius:"10px", background:"rgba(139,92,246,0.1)", border:"1px solid rgba(139,92,246,0.2)", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, marginTop:"2px" }}>
                  <Icon size={16} color="var(--violet-500)" />
                </div>
                <div>
                  <div style={{ fontSize:"13px", fontWeight:600, color:"var(--text-primary)", marginBottom:"2px" }}>{label}</div>
                  <div style={{ fontSize:"12px", color:"var(--text-muted)", lineHeight:1.5 }}>{desc}</div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ padding:"16px 20px", borderRadius:"12px", background:"rgba(139,92,246,0.07)", border:"1px solid rgba(139,92,246,0.2)", display:"flex", gap:"12px", alignItems:"flex-start" }}>
            <Shield size={18} color="var(--violet-500)" style={{ flexShrink:0, marginTop:"2px" }} />
            <p style={{ fontSize:"12px", color:"var(--text-muted)", lineHeight:1.6 }}>
              This admin portal is for authorized personnel only. All access attempts are logged and monitored.
            </p>
          </div>
        </div>

        {/* Right — form */}
        <div style={{ background:"var(--glass-bg-strong)", backdropFilter:"blur(28px)", borderRadius:"22px", border:"1px solid var(--border-subtle)", padding:"40px", boxShadow:"var(--shadow-card)" }}>
          <div style={{ width:"60px", height:"60px", borderRadius:"16px", background:"var(--grad-primary)", display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 20px", boxShadow:"0 0 28px rgba(124,58,237,0.4)" }}>
            <Shield size={28} color="#fff" />
          </div>
          <h2 style={{ fontSize:"22px", fontWeight:700, color:"var(--text-primary)", textAlign:"center", marginBottom:"4px" }}>Admin Sign In</h2>
          <p style={{ fontSize:"13px", color:"var(--text-muted)", textAlign:"center", marginBottom:"28px" }}>Enter your administrator credentials</p>

          {success && (
            <div style={{ display:"flex", alignItems:"center", gap:"10px", padding:"12px 16px", borderRadius:"10px", background:"rgba(16,185,129,0.1)", border:"1px solid rgba(16,185,129,0.25)", marginBottom:"20px" }}>
              <CheckCircle size={16} color="#34d399" />
              <span style={{ fontSize:"13px", color:"#34d399" }}>{success}</span>
            </div>
          )}
          {error && (
            <div style={{ display:"flex", alignItems:"center", gap:"10px", padding:"12px 16px", borderRadius:"10px", background:"rgba(239,68,68,0.08)", border:"1px solid rgba(239,68,68,0.2)", marginBottom:"20px" }}>
              <AlertCircle size={16} color="#f87171" />
              <span style={{ fontSize:"13px", color:"#f87171" }}>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display:"flex", flexDirection:"column", gap:"18px" }}>
            {/* Email */}
            <div>
              <label style={{ display:"block", fontSize:"12px", fontWeight:600, color:"var(--text-muted)", marginBottom:"8px" }}>Admin Email</label>
              <div style={{ position:"relative" }}>
                <Mail size={15} color="var(--text-muted)" style={{ position:"absolute", left:"13px", top:"50%", transform:"translateY(-50%)" }} />
                <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="admin@example.com"
                  style={{ width:"100%", padding:"12px 12px 12px 40px", borderRadius:"10px", background:"var(--input-bg)", border:"1px solid var(--border-subtle)", color:"var(--text-primary)", fontSize:"14px", outline:"none", boxSizing:"border-box" }}
                  onFocus={e => e.target.style.borderColor = "var(--border-glow)"}
                  onBlur={e => e.target.style.borderColor = "var(--border-subtle)"} />
              </div>
            </div>

            {/* Password */}
            <div>
              <label style={{ display:"block", fontSize:"12px", fontWeight:600, color:"var(--text-muted)", marginBottom:"8px" }}>Admin Password</label>
              <div style={{ position:"relative" }}>
                <Lock size={15} color="var(--text-muted)" style={{ position:"absolute", left:"13px", top:"50%", transform:"translateY(-50%)" }} />
                <input type={showPw ? "text" : "password"} value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter admin password"
                  style={{ width:"100%", padding:"12px 44px 12px 40px", borderRadius:"10px", background:"var(--input-bg)", border:"1px solid var(--border-subtle)", color:"var(--text-primary)", fontSize:"14px", outline:"none", boxSizing:"border-box" }}
                  onFocus={e => e.target.style.borderColor = "var(--border-glow)"}
                  onBlur={e => e.target.style.borderColor = "var(--border-subtle)"} />
                <button type="button" onClick={() => setShowPw(!showPw)} style={{ position:"absolute", right:"12px", top:"50%", transform:"translateY(-50%)", background:"none", border:"none", cursor:"pointer", padding:0 }}>
                  {showPw ? <EyeOff size={15} color="var(--text-muted)" /> : <Eye size={15} color="var(--text-muted)" />}
                </button>
              </div>
            </div>

            <button type="submit" disabled={loading}
              style={{ width:"100%", padding:"13px", borderRadius:"12px", background:"var(--grad-primary)", border:"none", color:"#fff", fontSize:"15px", fontWeight:600, cursor:loading?"not-allowed":"pointer", boxShadow:"0 0 24px rgba(124,58,237,0.4)", opacity:loading?0.7:1, transition:"all 0.2s" }}>
              {loading ? "Authenticating…" : (
                <span style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:"8px" }}>
                  <Shield size={16} /> Access Admin Portal <ArrowRight size={16} />
                </span>
              )}
            </button>
          </form>

          <Link href="/" style={{ display:"block", width:"100%", textAlign:"center", padding:"12px", borderRadius:"12px", border:"1px solid var(--border-subtle)", color:"var(--text-muted)", fontSize:"13px", marginTop:"14px", textDecoration:"none", transition:"all 0.2s" }}
            onMouseEnter={(e: React.MouseEvent<HTMLAnchorElement>) => { (e.currentTarget as HTMLElement).style.background = "rgba(139,92,246,0.08)"; (e.currentTarget as HTMLElement).style.color = "var(--text-primary)" }}
            onMouseLeave={(e: React.MouseEvent<HTMLAnchorElement>) => { (e.currentTarget as HTMLElement).style.background = "transparent"; (e.currentTarget as HTMLElement).style.color = "var(--text-muted)" }}>
            ← Back to Home
          </Link>

          <div style={{ marginTop:"20px", padding:"14px", borderRadius:"10px", background:"rgba(139,92,246,0.06)", border:"1px solid var(--border-subtle)", textAlign:"center" }}>
            <p style={{ fontSize:"11px", color:"var(--text-muted)", marginBottom:"6px" }}>Demo Credentials</p>
            <p style={{ fontSize:"12px", color:"var(--text-secondary)", fontFamily:"monospace" }}>Email: admin@example.com<br />Password: admin123</p>
          </div>
        </div>
      </div>
      <style>{`@media(max-width:700px){.auth-grid{grid-template-columns:1fr!important;}} input::placeholder{color:#6b698f;}`}</style>
    </div>
  )
}

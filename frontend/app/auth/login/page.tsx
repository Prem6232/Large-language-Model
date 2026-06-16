"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Eye, EyeOff, Mail, Lock, ArrowRight, Sparkles, CheckCircle, AlertCircle } from "lucide-react"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPw, setShowPw] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  useEffect(() => {
    const stored = localStorage.getItem("user")
    if (!stored) {
      localStorage.setItem("user", JSON.stringify({
        name: "Prem",
        email: "prem@gmail.com",
        level: "Undergraduate"
      }))
    }
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !password) { setError("Please fill in all fields"); return }
    setLoading(true); setError("")
    setTimeout(() => {
      let stored = localStorage.getItem("user")
      let userObj = stored ? JSON.parse(stored) : null
      
      // Auto-create profile if logging in with new email for seamless experience
      if (!userObj || userObj.email !== email) {
        const generatedName = email.split("@")[0].charAt(0).toUpperCase() + email.split("@")[0].slice(1)
        userObj = {
          name: generatedName,
          email: email,
          level: "Student"
        }
        localStorage.setItem("user", JSON.stringify(userObj))
      }
      
      localStorage.setItem("isLoggedIn", "true")
      setSuccess("Welcome back! Redirecting…")
      setTimeout(() => window.location.href = "/user", 1000)
    }, 1200)
  }

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg-base)", display: "flex", alignItems: "center", justifyContent: "center", padding: "24px", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: "-10%", right: "-10%", width: "500px", height: "500px", borderRadius: "50%", background: "rgba(139,92,246,0.12)", filter: "blur(100px)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: "-10%", left: "-10%", width: "400px", height: "400px", borderRadius: "50%", background: "rgba(79,70,229,0.12)", filter: "blur(100px)", pointerEvents: "none" }} />

      <div style={{ width: "100%", maxWidth: "900px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "48px", position: "relative", zIndex: 1 }} className="auth-grid">
        {/* Left — info */}
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: "32px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div style={{ width: "44px", height: "44px", borderRadius: "12px", background: "var(--grad-primary)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 0 24px rgba(124,58,237,0.4)" }}>
              <Sparkles size={22} color="#fff" />
            </div>
            <div>
              <div style={{ fontSize: "18px", fontWeight: 700, color: "var(--text-primary)" }}>AI Study Platform</div>
              <div style={{ fontSize: "11px", color: "var(--violet-400)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em" }}>RAG · llama3</div>
            </div>
          </div>

          <div>
            <h1 style={{ fontSize: "36px", fontWeight: 800, color: "var(--text-primary)", lineHeight: 1.2, marginBottom: "12px" }}>Welcome Back!</h1>
            <p style={{ fontSize: "15px", color: "var(--text-muted)", lineHeight: 1.7 }}>Sign in to continue your personalized AI-powered learning journey.</p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {["Pick up exactly where you left off", "Personalized recommendations", "Track your improvement over time"].map((t, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <div style={{ width: "28px", height: "28px", borderRadius: "8px", background: "rgba(139,92,246,0.15)", border: "1px solid rgba(139,92,246,0.25)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <CheckCircle size={14} color="var(--violet-500)" />
                </div>
                <span style={{ fontSize: "14px", color: "var(--text-muted)" }}>{t}</span>
              </div>
            ))}
          </div>

          <div style={{ padding: "20px", borderRadius: "14px", background: "rgba(139,92,246,0.08)", border: "1px solid rgba(139,92,246,0.2)" }}>
            <div style={{ fontSize: "13px", color: "var(--text-muted)", lineHeight: 1.7 }}>
              Students who study consistently with our AI tutor improve their grades by an average of <strong style={{ color: "var(--violet-500)" }}>35%</strong> in just 3 weeks!
            </div>
          </div>
        </div>

        {/* Right — form */}
        <div style={{ background: "var(--glass-bg-strong)", backdropFilter: "blur(24px)", borderRadius: "20px", border: "1px solid var(--border-subtle)", padding: "36px", boxShadow: "var(--shadow-card)" }}>
          <h2 style={{ fontSize: "22px", fontWeight: 700, color: "var(--text-primary)", marginBottom: "6px", textAlign: "center" }}>Sign In</h2>
          <p style={{ fontSize: "13px", color: "var(--text-muted)", textAlign: "center", marginBottom: "28px" }}>Welcome back! Enter your details below</p>

          {success && (
            <div style={{ display: "flex", alignItems: "center", gap: "10px", padding: "12px 16px", borderRadius: "10px", background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.25)", marginBottom: "20px" }}>
              <CheckCircle size={16} color="#34d399" />
              <span style={{ fontSize: "13px", color: "#34d399" }}>{success}</span>
            </div>
          )}
          {error && (
            <div style={{ display: "flex", alignItems: "center", gap: "10px", padding: "12px 16px", borderRadius: "10px", background: "var(--error-bg)", border: "1px solid var(--error-border)", marginBottom: "20px" }}>
              <AlertCircle size={16} color="var(--error-text)" />
              <span style={{ fontSize: "13px", color: "var(--error-text)" }}>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
            <div>
              <label style={{ display: "block", fontSize: "12px", fontWeight: 600, color: "var(--text-muted)", marginBottom: "8px" }}>Email Address</label>
              <div style={{ position: "relative" }}>
                <Mail size={15} color="var(--text-muted)" style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)" }} />
                <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Enter your email"
                  style={{ width: "100%", padding: "12px 12px 12px 40px", borderRadius: "10px", background: "var(--input-bg)", border: "1px solid var(--border-subtle)", color: "var(--text-primary)", fontSize: "14px", outline: "none", boxSizing: "border-box" }}
                  onFocus={e => e.target.style.borderColor = "var(--border-glow)"}
                  onBlur={e => e.target.style.borderColor = "var(--border-subtle)"}
                />
              </div>
            </div>

            <div>
              <label style={{ display: "block", fontSize: "12px", fontWeight: 600, color: "var(--text-muted)", marginBottom: "8px" }}>Password</label>
              <div style={{ position: "relative" }}>
                <Lock size={15} color="var(--text-muted)" style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)" }} />
                <input type={showPw ? "text" : "password"} value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter your password"
                  style={{ width: "100%", padding: "12px 44px 12px 40px", borderRadius: "10px", background: "var(--input-bg)", border: "1px solid var(--border-subtle)", color: "var(--text-primary)", fontSize: "14px", outline: "none", boxSizing: "border-box" }}
                  onFocus={e => e.target.style.borderColor = "var(--border-glow)"}
                  onBlur={e => e.target.style.borderColor = "var(--border-subtle)"}
                />
                <button type="button" onClick={() => setShowPw(!showPw)} style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", padding: 0 }}>
                  {showPw ? <EyeOff size={15} color="var(--text-muted)" /> : <Eye size={15} color="var(--text-muted)" />}
                </button>
              </div>
            </div>

            <button type="submit" disabled={loading}
              style={{ width: "100%", padding: "13px", borderRadius: "12px", background: "var(--grad-primary)", border: "none", color: "#fff", fontSize: "15px", fontWeight: 600, cursor: loading ? "not-allowed" : "pointer", boxShadow: "0 0 24px rgba(124,58,237,0.4)", transition: "all 0.2s", opacity: loading ? 0.7 : 1 }}
            >
              {loading ? "Signing In…" : <span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>Sign In <ArrowRight size={16} /></span>}
            </button>
          </form>

          <div style={{ textAlign: "center", marginTop: "20px", fontSize: "13px", color: "var(--text-muted)" }}>
            Don&apos;t have an account?{" "}
            <Link href="/auth/signup" style={{ color: "var(--violet-500)", fontWeight: 600, textDecoration: "none" }}>Sign Up</Link>
          </div>
        </div>
      </div>

      <style>{`
        @media(max-width:700px){.auth-grid{grid-template-columns:1fr!important;}}
      `}</style>
    </div>
  )
}

"use client"

import Link from "next/link"
import { Brain, MessageCircle, TrendingUp, Users, Award, Zap, ArrowRight, Cpu } from "lucide-react"
import { useState, useEffect } from "react"
import { ThemeToggle } from "@/components/theme-toggle"

const features = [
  { icon: Brain, title: "AI-Powered Learning", desc: "Get personalized learning experiences with our advanced AI tutor that adapts to your style." },
  { icon: MessageCircle, title: "Interactive Chat", desc: "Ask questions and get instant answers from our intelligent AI assistant." },
  { icon: TrendingUp, title: "Progress Tracking", desc: "Monitor your learning journey with detailed analytics and insights." },
  { icon: Users, title: "Collaborative Learning", desc: "Connect with other learners and share knowledge in our community." },
  { icon: Award, title: "Achievements", desc: "Earn badges and certificates as you reach your learning milestones." },
  { icon: Zap, title: "Fast Learning", desc: "Learn faster with our adaptive RAG AI technology." },
]

export default function RootPage() {
  const [mounted, setMounted] = useState(false)
  useEffect(() => { setMounted(true) }, [])
  if (!mounted) return null

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg-base)", color: "var(--text-primary)", fontFamily: "'Inter', sans-serif", overflowX: "hidden" }}>
      {/* Ambient effects */}
      <div style={{ position: "fixed", top: "-10%", right: "-10%", width: "500px", height: "500px", borderRadius: "50%", background: "rgba(139, 92, 246, 0.12)", filter: "blur(100px)", pointerEvents: "none", zIndex: 0 }} />
      <div style={{ position: "fixed", bottom: "-10%", left: "-10%", width: "400px", height: "400px", borderRadius: "50%", background: "rgba(79, 70, 229, 0.1)", filter: "blur(100px)", pointerEvents: "none", zIndex: 0 }} />

      {/* Nav */}
      <nav style={{ position: "sticky", top: 0, zIndex: 100, borderBottom: "1px solid var(--border-subtle)", background: "var(--header-bg)", backdropFilter: "blur(20px)", padding: "0 24px", height: "70px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ maxWidth: "1200px", width: "100%", margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div style={{ width: "40px", height: "40px", borderRadius: "10px", background: "var(--grad-primary)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 0 20px rgba(124, 58, 237, 0.3)" }}>
              <Cpu size={20} color="#fff" />
            </div>
            <span className="glow-text" style={{ fontSize: "20px", fontWeight: 800 }}>AI Study Platform</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <ThemeToggle collapsed={true} />
            <Link href="/auth/login" style={{ padding: "8px 16px", color: "var(--text-muted)", fontSize: "14px", fontWeight: 600, textDecoration: "none" }}>Sign In</Link>
            <Link href="/auth/signup" style={{ padding: "10px 20px", borderRadius: "10px", background: "var(--grad-primary)", color: "#fff", fontSize: "14px", fontWeight: 700, textDecoration: "none", boxShadow: "0 4px 15px rgba(124, 58, 237, 0.3)" }}>Get Started</Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section style={{ maxWidth: "1200px", margin: "0 auto", padding: "100px 24px", textAlign: "center", position: "relative", zIndex: 1 }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "6px 16px", borderRadius: "20px", background: "rgba(139, 92, 246, 0.1)", border: "1px solid rgba(139, 92, 246, 0.3)", marginBottom: "32px" }}>
          <Zap size={14} color="var(--violet-500)" />
          <span style={{ fontSize: "12px", fontWeight: 700, color: "var(--violet-300)" }}>Powered by RAG &amp; Local LLMs</span>
        </div>
        <h1 style={{ fontSize: "clamp(40px, 8vw, 72px)", fontWeight: 900, lineHeight: 1.1, marginBottom: "24px", letterSpacing: "-0.02em", color: "var(--text-primary)" }}>
          Master Your Studies with<br />
          <span className="glow-text">Intelligent AI</span>
        </h1>
        <p style={{ fontSize: "20px", color: "var(--text-muted)", maxWidth: "700px", margin: "0 auto 48px", lineHeight: 1.6 }}>
          Experience personalized learning with a locally-hosted AI tutor that actually knows your study material. Instant answers, perfect recall.
        </p>
        <div style={{ display: "flex", justifyContent: "center", gap: "20px", flexWrap: "wrap" }}>
          <Link href="/dashboard" style={{ display: "flex", alignItems: "center", gap: "8px", padding: "16px 36px", borderRadius: "14px", background: "var(--grad-primary)", color: "#fff", fontSize: "16px", fontWeight: 700, textDecoration: "none", boxShadow: "0 10px 30px rgba(124, 58, 237, 0.4)" }}>
            Launch App <ArrowRight size={20} />
          </Link>
          <Link href="/auth/login" style={{ display: "flex", alignItems: "center", gap: "8px", padding: "16px 36px", borderRadius: "14px", border: "1px solid var(--border-subtle)", color: "var(--text-primary)", fontSize: "16px", fontWeight: 600, textDecoration: "none", background: "var(--hover-overlay)" }}>
            Sign In to Dashboard
          </Link>
        </div>
      </section>

      {/* Features */}
      <section style={{ maxWidth: "1200px", margin: "0 auto", padding: "60px 24px 100px", position: "relative", zIndex: 1 }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "24px" }}>
          {features.map((f, i) => (
            <div key={i} className="feature-card" style={{ background: "var(--stat-card-bg)", backdropFilter: "blur(20px)", border: "1px solid var(--border-subtle)", borderRadius: "24px", padding: "32px", transition: "transform 0.3s ease, border-color 0.3s ease" }}>
              <div style={{ width: "48px", height: "48px", borderRadius: "12px", background: "rgba(139, 92, 246, 0.1)", border: "1px solid rgba(139, 92, 246, 0.2)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "20px" }}>
                <f.icon size={24} color="var(--violet-500)" />
              </div>
              <h3 style={{ fontSize: "20px", fontWeight: 700, color: "var(--text-primary)", marginBottom: "12px" }}>{f.title}</h3>
              <p style={{ fontSize: "15px", color: "var(--text-muted)", lineHeight: 1.6 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer style={{ borderTop: "1px solid var(--border-subtle)", background: "var(--sidebar-bg)", padding: "60px 24px", textAlign: "center", position: "relative", zIndex: 1 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", marginBottom: "24px" }}>
          <div style={{ width: "32px", height: "32px", borderRadius: "8px", background: "var(--grad-primary)", display: "flex", alignItems: "center", justifyContent: "center" }}><Cpu size={16} color="#fff" /></div>
          <span style={{ fontSize: "18px", fontWeight: 800, color: "var(--text-primary)" }}>AI Study Platform</span>
        </div>
        <p style={{ fontSize: "14px", color: "var(--text-muted)" }}>© 2024 AI Study Platform. Empowering students worldwide.</p>
      </footer>
    </div>
  )
}
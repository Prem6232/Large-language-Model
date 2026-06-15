"use client"

import Link from "next/link"
import { Brain, MessageCircle, BookOpen, TrendingUp, Users, Award, Zap, ArrowRight, Star, Shield, Cpu } from "lucide-react"
import { useState } from "react"

const V = {
  bg:"#0a0a0f", text:"#f1f0ff", muted:"#a5a3c9", dim:"#6b698f",
  violet:"#8b5cf6", indigo:"#6366f1",
  border:"rgba(139,92,246,0.15)", borderGlow:"rgba(139,92,246,0.35)",
  grad:"linear-gradient(135deg,#7c3aed,#4f46e5,#2563eb)",
  cardBg:"rgba(15,15,26,0.85)",
}

const features = [
  { icon: Brain,         title: "AI-Powered Learning",  desc: "Personalized answers from your own uploaded study material" },
  { icon: MessageCircle, title: "24/7 Study Assistant", desc: "Your locally-hosted AI tutor is always available" },
  { icon: TrendingUp,    title: "Track Progress",        desc: "Monitor your journey with detailed analytics" },
  { icon: Users,         title: "Study Community",       desc: "Connect with other learners and share knowledge" },
  { icon: Award,         title: "Achievements",          desc: "Earn badges as you reach learning milestones" },
  { icon: Zap,           title: "Fast Learning",         desc: "Learn faster with adaptive RAG AI technology" },
]

const testimonials = [
  { name:"Alex Kumar",   role:"CS Student",       content:"This AI tutor helped me understand complex database concepts in minutes. Game changer!", rating:5 },
  { name:"Priya Sharma", role:"Java Developer",    content:"The personalized learning approach is amazing. I learned OOP concepts faster than ever.",  rating:5 },
  { name:"Rahul Verma",  role:"Data Science Student", content:"Real-time feedback and interactive sessions make learning so much more engaging.",       rating:5 },
]

export default function LandingPage() {
  const [testimonial, setTestimonial] = useState(0)

  return (
    <div style={{ minHeight:"100vh", background:V.bg, color:V.text, fontFamily:"'Inter',system-ui,sans-serif", overflow:"hidden" }}>
      {/* Ambient */}
      <div style={{ position:"fixed", top:"-20%", right:"-10%", width:"600px", height:"600px", borderRadius:"50%", background:"rgba(139,92,246,0.12)", filter:"blur(120px)", pointerEvents:"none", zIndex:0 }} />
      <div style={{ position:"fixed", top:"40%", left:"-10%", width:"500px", height:"500px", borderRadius:"50%", background:"rgba(79,70,229,0.1)", filter:"blur(120px)", pointerEvents:"none", zIndex:0 }} />

      {/* Nav */}
      <nav style={{ position:"sticky", top:0, zIndex:50, borderBottom:`1px solid ${V.border}`, background:"rgba(10,10,15,0.75)", backdropFilter:"blur(20px)", padding:"0 24px", height:"64px", display:"flex", alignItems:"center", justifyContent:"space-between", maxWidth:"1200px", margin:"0 auto" }}>
        <div style={{ display:"flex", alignItems:"center", gap:"10px" }}>
          <div style={{ width:"38px", height:"38px", borderRadius:"10px", background:V.grad, display:"flex", alignItems:"center", justifyContent:"center", boxShadow:"0 0 20px rgba(124,58,237,0.35)" }}>
            <Cpu size={18} color="#fff" />
          </div>
          <span style={{ fontSize:"17px", fontWeight:800, background:"linear-gradient(135deg,#a78bfa,#818cf8,#e879f9)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>AI Study Platform</span>
        </div>
        <div style={{ display:"flex", alignItems:"center", gap:"12px" }}>
          <Link href="/auth/login" style={{ padding:"7px 16px", borderRadius:"9px", color:V.muted, fontSize:"13px", fontWeight:500, textDecoration:"none", background:"transparent", border:"none", cursor:"pointer" }}>Sign In</Link>
          <Link href="/auth/signup" style={{ padding:"8px 18px", borderRadius:"9px", background:V.grad, color:"#fff", fontSize:"13px", fontWeight:600, textDecoration:"none", boxShadow:"0 0 20px rgba(124,58,237,0.35)" }}>Get Started Free</Link>
          <Link href="/admin/login" style={{ padding:"7px 14px", borderRadius:"9px", border:`1px solid rgba(139,92,246,0.3)`, color:"#c4b5fd", fontSize:"13px", fontWeight:500, textDecoration:"none", display:"flex", alignItems:"center", gap:"5px" }}>
            <Shield size={13} /> Admin
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section style={{ maxWidth:"1200px", margin:"0 auto", padding:"80px 24px 60px", textAlign:"center", position:"relative", zIndex:1 }}>
        <div style={{ display:"inline-flex", alignItems:"center", gap:"8px", padding:"6px 16px", borderRadius:"20px", background:"rgba(139,92,246,0.1)", border:`1px solid rgba(139,92,246,0.3)`, marginBottom:"28px" }}>
          <Zap size={13} color={V.violet} />
          <span style={{ fontSize:"12px", fontWeight:600, color:"#c4b5fd" }}>Powered by RAG & Local LLMs</span>
        </div>
        <h1 style={{ fontSize:"clamp(36px,6vw,68px)", fontWeight:900, lineHeight:1.1, marginBottom:"20px", letterSpacing:"-0.02em" }}>
          Elevate Learning with<br />
          <span style={{ background:"linear-gradient(135deg,#a78bfa,#818cf8,#e879f9)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>Intelligent AI</span>
        </h1>
        <p style={{ fontSize:"18px", color:V.muted, maxWidth:"600px", margin:"0 auto 40px", lineHeight:1.7 }}>
          Experience personalized learning with a locally-hosted AI tutor that actually knows your study material.
        </p>
        <div style={{ display:"flex", justifyContent:"center", gap:"16px", flexWrap:"wrap" }}>
          <Link href="/chat" style={{ display:"flex", alignItems:"center", gap:"8px", padding:"14px 28px", borderRadius:"12px", background:V.grad, color:"#fff", fontSize:"15px", fontWeight:600, textDecoration:"none", boxShadow:"0 0 30px rgba(124,58,237,0.4)" }}>
            Launch App <ArrowRight size={17} />
          </Link>
          <Link href="/auth/login" style={{ display:"flex", alignItems:"center", gap:"8px", padding:"14px 28px", borderRadius:"12px", border:`1px solid rgba(139,92,246,0.3)`, color:"#c4b5fd", fontSize:"15px", fontWeight:500, textDecoration:"none", background:"rgba(139,92,246,0.05)" }}>
            Sign In to Dashboard
          </Link>
        </div>

        {/* Stats */}
        <div style={{ display:"flex", justifyContent:"center", gap:"40px", marginTop:"56px", flexWrap:"wrap" }}>
          {[["10,000+","Active Students"],["95%","Success Rate"],["24/7","AI Support"],["50+","Subjects"]].map(([n,l]) => (
            <div key={l} style={{ textAlign:"center" }}>
              <div style={{ fontSize:"26px", fontWeight:800, background:"linear-gradient(135deg,#a78bfa,#818cf8)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>{n}</div>
              <div style={{ fontSize:"12px", color:V.dim, marginTop:"4px" }}>{l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section style={{ maxWidth:"1200px", margin:"0 auto", padding:"40px 24px 80px", position:"relative", zIndex:1 }}>
        <h2 style={{ fontSize:"32px", fontWeight:800, textAlign:"center", marginBottom:"40px", background:"linear-gradient(135deg,#a78bfa,#818cf8)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>
          Everything You Need to Succeed
        </h2>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))", gap:"16px" }}>
          {features.map(({ icon: Icon, title, desc }) => (
            <div key={title} style={{ background:V.cardBg, backdropFilter:"blur(16px)", border:`1px solid ${V.border}`, borderRadius:"16px", padding:"24px", transition:"all 0.2s", cursor:"default" }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = V.borderGlow; (e.currentTarget as HTMLElement).style.transform = "translateY(-3px)" }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = V.border; (e.currentTarget as HTMLElement).style.transform = "translateY(0)" }}>
              <div style={{ width:"44px", height:"44px", borderRadius:"11px", background:"rgba(139,92,246,0.1)", border:`1px solid rgba(139,92,246,0.2)`, display:"flex", alignItems:"center", justifyContent:"center", marginBottom:"14px" }}>
                <Icon size={20} color={V.violet} />
              </div>
              <h3 style={{ fontSize:"15px", fontWeight:700, color:V.text, marginBottom:"8px" }}>{title}</h3>
              <p style={{ fontSize:"13px", color:V.muted, lineHeight:1.6 }}>{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ padding:"60px 24px", background:"rgba(15,15,26,0.6)", borderTop:`1px solid ${V.border}`, borderBottom:`1px solid ${V.border}` }}>
        <div style={{ maxWidth:"700px", margin:"0 auto", textAlign:"center", position:"relative", zIndex:1 }}>
          <h2 style={{ fontSize:"28px", fontWeight:800, marginBottom:"36px", background:"linear-gradient(135deg,#a78bfa,#818cf8)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>Loved by Students Worldwide</h2>
          <div style={{ background:V.cardBg, backdropFilter:"blur(16px)", border:`1px solid ${V.border}`, borderRadius:"20px", padding:"36px" }}>
            <div style={{ display:"flex", gap:"4px", justifyContent:"center", marginBottom:"16px" }}>
              {Array(testimonials[testimonial].rating).fill(0).map((_, i) => <Star key={i} size={18} color="#fbbf24" fill="#fbbf24" />)}
            </div>
            <p style={{ fontSize:"16px", color:V.muted, lineHeight:1.7, fontStyle:"italic", marginBottom:"20px" }}>"{testimonials[testimonial].content}"</p>
            <div style={{ fontWeight:600, color:V.text, fontSize:"14px" }}>{testimonials[testimonial].name}</div>
            <div style={{ color:V.dim, fontSize:"12px" }}>{testimonials[testimonial].role}</div>
          </div>
          <div style={{ display:"flex", justifyContent:"center", gap:"8px", marginTop:"20px" }}>
            {testimonials.map((_, i) => (
              <button key={i} onClick={() => setTestimonial(i)}
                style={{ width:"8px", height:"8px", borderRadius:"50%", background: i===testimonial ? V.violet : V.dim, border:"none", cursor:"pointer", transition:"background 0.2s" }} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ maxWidth:"900px", margin:"0 auto", padding:"80px 24px", textAlign:"center", position:"relative", zIndex:1 }}>
        <div style={{ background:V.cardBg, backdropFilter:"blur(20px)", border:`1px solid ${V.border}`, borderRadius:"24px", padding:"60px 40px", position:"relative", overflow:"hidden" }}>
          <div style={{ position:"absolute", top:"-30%", right:"-10%", width:"300px", height:"300px", borderRadius:"50%", background:"rgba(217,70,239,0.1)", filter:"blur(80px)", pointerEvents:"none" }} />
          <div style={{ position:"absolute", bottom:"-30%", left:"-10%", width:"300px", height:"300px", borderRadius:"50%", background:"rgba(139,92,246,0.1)", filter:"blur(80px)", pointerEvents:"none" }} />
          <h2 style={{ fontSize:"32px", fontWeight:800, color:V.text, marginBottom:"12px", position:"relative" }}>Ready to Master Your Material?</h2>
          <p style={{ fontSize:"16px", color:V.muted, marginBottom:"32px", position:"relative" }}>Join thousands of learners already transforming their education with AI.</p>
          <Link href="/chat" style={{ display:"inline-flex", alignItems:"center", gap:"8px", padding:"15px 32px", borderRadius:"12px", background:"#fff", color:"#4c1d95", fontSize:"15px", fontWeight:700, textDecoration:"none", boxShadow:"0 0 30px rgba(255,255,255,0.2)", position:"relative" }}>
            Start Chatting Now <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ borderTop:`1px solid ${V.border}`, background:"rgba(8,8,18,0.8)", padding:"40px 24px", textAlign:"center", position:"relative", zIndex:1 }}>
        <div style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:"10px", marginBottom:"12px" }}>
          <div style={{ width:"28px", height:"28px", borderRadius:"8px", background:V.grad, display:"flex", alignItems:"center", justifyContent:"center" }}><Cpu size={13} color="#fff" /></div>
          <span style={{ fontSize:"14px", fontWeight:700, color:V.text }}>AI Study Platform</span>
        </div>
        <p style={{ fontSize:"12px", color:V.dim }}>© 2024 AI Study Platform. Empowering students worldwide.</p>
      </footer>
    </div>
  )
}

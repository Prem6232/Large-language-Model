"use client"

import { useState } from "react"
import Link from "next/link"
import { Eye, EyeOff, Mail, Lock, User, ArrowRight, Sparkles, Brain, GraduationCap, CheckCircle, AlertCircle } from "lucide-react"


const LEVELS = ["High School","Undergraduate","Graduate","Professional","Other"]

export default function SignUpPage() {
  const [form, setForm] = useState({ name:"", email:"", password:"", confirm:"", level:"", terms:false })
  const [showPw, setShowPw] = useState(false)
  const [showCpw, setShowCpw] = useState(false)
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState<Record<string,string>>({})

  const set = (k: string, v: string | boolean) => {
    setForm(p => ({ ...p, [k]: v }))
    setErrors(p => ({ ...p, [k]: "" }))
  }

  const validate = () => {
    const e: Record<string,string> = {}
    if (!form.name.trim())              e.name = "Name is required"
    
    // Strict email validation regex
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(form.email)) {
      e.email = "Please enter a valid email address (e.g. name@domain.com)"
    }
    
    if (form.password.length < 8)       e.password = "Min 8 characters"
    if (form.password !== form.confirm) e.confirm = "Passwords don't match"
    if (!form.level)                    e.level = "Select study level"
    if (!form.terms)                    e.terms = "You must agree to continue"
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setLoading(true)
    setTimeout(() => {
      localStorage.setItem("user", JSON.stringify({ name: form.name, email: form.email, level: form.level }))
      localStorage.setItem("isLoggedIn", "true")
      window.location.href = "/user"
    }, 1400)
  }

  const Field = ({ label, icon: Icon, id, type, placeholder, val, onChange, err, right }: any) => (
    <div>
      <label style={{ display:"block", fontSize:"12px", fontWeight:600, color:"var(--text-muted)", marginBottom:"7px" }}>{label}</label>
      <div style={{ position:"relative" }}>
        <Icon size={15} color="var(--text-muted)" style={{ position:"absolute", left:"13px", top:"50%", transform:"translateY(-50%)", pointerEvents:"none" }} />
        <input
          id={id} type={type} value={val} onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange(e.target.value)} placeholder={placeholder}
          style={{ width:"100%", padding:`11px ${right?44:12}px 11px 38px`, borderRadius:"10px", background:"var(--input-bg)", border:`1px solid ${err ? "var(--error-border)" : "var(--border-subtle)"}`, color:"var(--text-primary)", fontSize:"13px", outline:"none", boxSizing:"border-box" }}
          onFocus={(e: React.FocusEvent<HTMLInputElement>) => e.target.style.borderColor = "var(--border-glow)"}
          onBlur={(e: React.FocusEvent<HTMLInputElement>) => e.target.style.borderColor = err ? "var(--error-border)" : "var(--border-subtle)"}
        />
        {right}
      </div>
      {err && <p style={{ fontSize:"11px", color:"#f87171", marginTop:"4px" }}>{err}</p>}
    </div>
  )

  return (
    <div style={{ minHeight:"100vh", background:"var(--bg-base)", display:"flex", alignItems:"center", justifyContent:"center", padding:"24px", position:"relative", overflow:"hidden" }}>
      <div style={{ position:"absolute", top:"-10%", right:"-10%", width:"500px", height:"500px", borderRadius:"50%", background:"rgba(139,92,246,0.12)", filter:"blur(100px)", pointerEvents:"none" }} />
      <div style={{ position:"absolute", bottom:"-10%", left:"-10%", width:"400px", height:"400px", borderRadius:"50%", background:"rgba(79,70,229,0.12)", filter:"blur(100px)", pointerEvents:"none" }} />

      <div style={{ width:"100%", maxWidth:"920px", display:"grid", gridTemplateColumns:"1fr 1fr", gap:"48px", position:"relative", zIndex:1 }} className="auth-grid">

        {/* Left */}
        <div style={{ display:"flex", flexDirection:"column", justifyContent:"center", gap:"28px" }}>
          <div style={{ display:"flex", alignItems:"center", gap:"12px" }}>
            <div style={{ width:"44px", height:"44px", borderRadius:"12px", background:"var(--grad-primary)", display:"flex", alignItems:"center", justifyContent:"center", boxShadow:"0 0 24px rgba(124,58,237,0.4)" }}>
              <Sparkles size={22} color="#fff" />
            </div>
            <div>
              <div style={{ fontSize:"18px", fontWeight:700, color:"var(--text-primary)" }}>AI Study Platform</div>
              <div style={{ fontSize:"11px", color:"var(--violet-400)", fontWeight:600, textTransform:"uppercase", letterSpacing:"0.1em" }}>RAG · llama3</div>
            </div>
          </div>

          <div>
            <h1 style={{ fontSize:"34px", fontWeight:800, color:"var(--text-primary)", lineHeight:1.2, marginBottom:"10px" }}>Start Your Learning Journey</h1>
            <p style={{ fontSize:"14px", color:"var(--text-muted)", lineHeight:1.7 }}>Join thousands of students learning faster with our locally-hosted AI tutor.</p>
          </div>

          {[
            { icon: Brain, label: "AI-Powered Learning", desc: "Get instant answers from your own study material" },
            { icon: GraduationCap, label: "Personalized Study Plans", desc: "Learn at your own pace" },
            { icon: CheckCircle, label: "Track Progress", desc: "Monitor your improvement in real time" },
          ].map(({ icon: Icon, label, desc }) => (
            <div key={label} style={{ display:"flex", alignItems:"flex-start", gap:"12px" }}>
              <div style={{ width:"32px", height:"32px", borderRadius:"9px", background:"rgba(139,92,246,0.12)", border:"1px solid rgba(139,92,246,0.2)", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, marginTop:"2px" }}>
                <Icon size={15} color="var(--violet-500)" />
              </div>
              <div>
                <div style={{ fontSize:"13px", fontWeight:600, color:"var(--text-primary)" }}>{label}</div>
                <div style={{ fontSize:"12px", color:"var(--text-muted)" }}>{desc}</div>
              </div>
            </div>
          ))}

          <div style={{ display:"flex", gap:"24px" }}>
            {[["10,000+","Students"], ["95%","Success Rate"], ["24/7","AI Support"]].map(([n,l]) => (
              <div key={l} style={{ textAlign:"center" }}>
                <div style={{ fontSize:"22px", fontWeight:700, color:"var(--violet-500)" }}>{n}</div>
                <div style={{ fontSize:"11px", color:"var(--text-muted)" }}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right — form */}
        <div style={{ background:"var(--glass-bg-strong)", backdropFilter:"blur(24px)", borderRadius:"20px", border:"1px solid var(--border-subtle)", padding:"32px", boxShadow:"var(--shadow-card)" }}>
          <h2 style={{ fontSize:"21px", fontWeight:700, color:"var(--text-primary)", textAlign:"center", marginBottom:"4px" }}>Create Account</h2>
          <p style={{ fontSize:"12px", color:"var(--text-muted)", textAlign:"center", marginBottom:"24px" }}>Join for free and start learning today</p>

          <form onSubmit={handleSubmit} style={{ display:"flex", flexDirection:"column", gap:"14px" }}>
            <Field label="Full Name" icon={User} id="name" type="text" placeholder="Your full name" val={form.name} onChange={(v: string) => set("name",v)} err={errors.name} />
            <Field label="Email Address" icon={Mail} id="email" type="email" placeholder="your@email.com" val={form.email} onChange={(v: string) => set("email",v)} err={errors.email} />

            {/* Study Level */}
            <div>
              <label style={{ display:"block", fontSize:"12px", fontWeight:600, color:"var(--text-muted)", marginBottom:"7px" }}>Study Level</label>
              <select
                value={form.level} onChange={e => set("level", e.target.value)}
                style={{ width:"100%", padding:"11px 12px", borderRadius:"10px", background:"var(--input-bg)", border:`1px solid ${errors.level?"var(--error-border)":"var(--border-subtle)"}`, color: form.level ? "var(--text-primary)" : "var(--text-muted)", fontSize:"13px", outline:"none", boxSizing:"border-box" }}
                onFocus={e => (e.target.style.borderColor = "var(--border-glow)")}
                onBlur={e => (e.target.style.borderColor = errors.level ? "var(--error-border)" : "var(--border-subtle)")}
              >
                <option value="" disabled>Select your study level</option>
                {LEVELS.map(l => <option key={l} value={l} style={{ background:"#141425" }}>{l}</option>)}
              </select>
              {errors.level && <p style={{ fontSize:"11px", color:"#f87171", marginTop:"4px" }}>{errors.level}</p>}
            </div>

            <Field label="Password" icon={Lock} id="password" type={showPw?"text":"password"} placeholder="Min 8 characters" val={form.password} onChange={(v: string) => set("password",v)} err={errors.password}
              right={<button type="button" onClick={() => setShowPw(!showPw)} style={{ position:"absolute", right:"12px", top:"50%", transform:"translateY(-50%)", background:"none", border:"none", cursor:"pointer", padding:0 }}>{showPw ? <EyeOff size={15} color="var(--text-muted)" /> : <Eye size={15} color="var(--text-muted)" />}</button>}
            />
            <Field label="Confirm Password" icon={Lock} id="confirm" type={showCpw?"text":"password"} placeholder="Re-enter password" val={form.confirm} onChange={(v: string) => set("confirm",v)} err={errors.confirm}
              right={<button type="button" onClick={() => setShowCpw(!showCpw)} style={{ position:"absolute", right:"12px", top:"50%", transform:"translateY(-50%)", background:"none", border:"none", cursor:"pointer", padding:0 }}>{showCpw ? <EyeOff size={15} color="var(--text-muted)" /> : <Eye size={15} color="var(--text-muted)" />}</button>}
            />

            {/* Terms */}
            <div>
              <label style={{ display:"flex", alignItems:"flex-start", gap:"10px", cursor:"pointer" }}>
                <input type="checkbox" checked={form.terms} onChange={e => set("terms", e.target.checked)} style={{ marginTop:"2px", accentColor:"var(--violet-500)" }} />
                <span style={{ fontSize:"12px", color:"var(--text-muted)" }}>I agree to the Terms of Service and Privacy Policy</span>
              </label>
              {errors.terms && <p style={{ fontSize:"11px", color:"#f87171", marginTop:"4px" }}>{errors.terms}</p>}
            </div>

            <button type="submit" disabled={loading}
              style={{ width:"100%", padding:"13px", borderRadius:"12px", background:"var(--grad-primary)", border:"none", color:"#fff", fontSize:"14px", fontWeight:600, cursor:loading?"not-allowed":"pointer", boxShadow:"0 0 24px rgba(124,58,237,0.4)", transition:"all 0.2s", opacity:loading?0.7:1, marginTop:"4px" }}>
              {loading ? "Creating Account…" : <span style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:"8px" }}>Create Account <ArrowRight size={16} /></span>}
            </button>
          </form>

          <div style={{ textAlign:"center", marginTop:"18px", fontSize:"13px", color:"var(--text-muted)" }}>
            Already have an account?{" "}
            <Link href="/auth/login" style={{ color:"var(--violet-500)", fontWeight:600, textDecoration:"none" }}>Sign In</Link>
          </div>
        </div>
      </div>
      <style>{`@media(max-width:700px){.auth-grid{grid-template-columns:1fr!important;}} input::placeholder,select{color:#6b698f;}`}</style>
    </div>
  )
}

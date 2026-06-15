"use client"

import { useState, useRef, useEffect } from "react"
import { Send, RotateCcw } from "lucide-react"

type ChatComposerProps = {
  onSend: (text: string) => void
  disabled?: boolean
  onReset?: () => void
}

export default function ChatComposer({ onSend, disabled = false, onReset }: ChatComposerProps) {
  const [text, setText] = useState("")
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const canSend = text.trim().length > 0 && !disabled

  useEffect(() => {
    const el = textareaRef.current
    if (!el) return
    el.style.height = "auto"
    el.style.height = Math.min(el.scrollHeight, 120) + "px"
  }, [text])

  const handleSend = () => {
    if (!canSend) return
    onSend(text)
    setText("")
    if (textareaRef.current) textareaRef.current.style.height = "auto"
  }

  const handleKey = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleSend() }
  }

  return (
    <div
      className="flex items-end gap-2 rounded-2xl px-3 py-2 transition-all duration-200"
      style={{ background: "var(--composer-bg)", border: "1px solid var(--border-subtle)", boxShadow: "0 0 0 0 transparent" }}
      onFocusCapture={(e) => { const el = e.currentTarget; el.style.border = "1px solid var(--border-glow)"; el.style.boxShadow = "0 0 20px rgba(139,92,246,0.12)" }}
      onBlurCapture={(e) => { const el = e.currentTarget; el.style.border = "1px solid var(--border-subtle)"; el.style.boxShadow = "0 0 0 0 transparent" }}
    >
      {onReset && (
        <button onClick={onReset} title="Reset conversation"
          className="flex-shrink-0 flex items-center justify-center w-9 h-9 rounded-xl transition-all duration-200"
          style={{ background: "rgba(139,92,246,0.08)", color: "var(--text-muted)", cursor: "pointer" }}
          onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(239,68,68,0.12)"; e.currentTarget.style.color = "var(--error-text)" }}
          onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(139,92,246,0.08)"; e.currentTarget.style.color = "var(--text-muted)" }}
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      )}

      <textarea ref={textareaRef} value={text} onChange={(e) => setText(e.target.value)} onKeyDown={handleKey}
        disabled={disabled} rows={1} placeholder={disabled ? "AI is thinking…" : "Type your question here..."}
        className="flex-1 resize-none bg-transparent text-sm outline-none placeholder:text-sm leading-relaxed py-1"
        style={{ color: "var(--text-primary)", minHeight: "36px", maxHeight: "120px" }}
      />

      <button onClick={handleSend} disabled={!canSend}
        className="flex-shrink-0 flex items-center justify-center w-9 h-9 rounded-xl transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed"
        style={canSend ? { background: "var(--grad-primary)", boxShadow: "0 0 16px rgba(124,58,237,0.45)", transform: "scale(1)" } : { background: "rgba(139,92,246,0.15)" }}
        onMouseEnter={(e) => { if (!canSend) return; e.currentTarget.style.transform = "scale(1.08)"; e.currentTarget.style.boxShadow = "0 0 24px rgba(124,58,237,0.6)" }}
        onMouseLeave={(e) => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.boxShadow = canSend ? "0 0 16px rgba(124,58,237,0.45)" : "none" }}
      >
        <Send className="w-4 h-4 text-white" />
      </button>
    </div>
  )
}
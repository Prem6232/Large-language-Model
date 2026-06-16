"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"

export default function DashboardRedirect() {
  const router = useRouter()
  useEffect(() => {
    router.replace("/user")
  }, [router])

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "var(--bg-base)" }}>
      <div style={{ textAlign: "center" }}>
        <p style={{ color: "var(--text-muted)", fontSize: "16px", fontWeight: 600 }}>Loading Dashboard...</p>
      </div>
    </div>
  )
}

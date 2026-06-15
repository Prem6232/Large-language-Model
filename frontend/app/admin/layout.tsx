"use client"
import { ReactNode } from "react"
export default function AdminLayout({ children }: { children: ReactNode }) {
  return <div style={{ minHeight:"100vh", background:"var(--bg-base)" }}>{children}</div>
}

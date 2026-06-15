"use client"

import { useEffect } from "react"

export default function Dashboard() {
  useEffect(() => {
    // Redirect to the new user dashboard
    window.location.href = "/user"
  }, [])

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-cyan-500 mx-auto mb-4"></div>
        <p className="text-white">Redirecting to your dashboard...</p>
      </div>
    </div>
  )
}

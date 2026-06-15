"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { SidebarNav } from "@/components/sidebar/SidebarNav" // ✅ FIXED PATH
import { Button } from "@/components/ui/button"

export function SidebarContainer() {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <aside
      className={`h-screen border-r border-zinc-800 bg-zinc-900 transition-all duration-300 ${
        collapsed ? "w-20" : "w-64"
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-4 border-b border-zinc-800">
        {!collapsed && (
          <div>
            <h2 className="text-sm font-semibold">AI Study Platform</h2>
            <p className="text-xs text-muted-foreground">Strict RAG Mode</p>
          </div>
        )}

        <Button
          variant="ghost"
          size="icon"
          onClick={() => setCollapsed(!collapsed)}
        >
          {collapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <ChevronLeft className="h-4 w-4" />
          )}
        </Button>
      </div>

      {/* Navigation */}
      <div className="p-3">
        <SidebarNav />
      </div>
    </aside>
  )
}

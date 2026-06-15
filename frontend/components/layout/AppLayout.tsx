"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { SidebarNav } from "@/components/sidebar/SidebarNav"
import ChatPanel from "@/components/chat/ChatPanel"
import RightPanel from "@/components/layout/RightPanel"

interface AppLayoutProps {
  children: React.ReactNode
  showChat?: boolean
  showRightPanel?: boolean
}

export default function AppLayout({ 
  children, 
  showChat = true, 
  showRightPanel = true 
}: AppLayoutProps) {
  const [isRightPanelCollapsed, setIsRightPanelCollapsed] = useState(false)
  const [activeChatSession, setActiveChatSession] = useState<string | null>(null)

  return (
    <div style={{ display: "flex", height: "100vh", background: "var(--bg-base)", overflow: "hidden", position: "relative" }}>
      {/* Background ambient light */}
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none", background: "var(--grad-glow)", zIndex: 0 }} />

      {/* Left Sidebar */}
      <div style={{ zIndex: 20, height: "100%" }}>
        <SidebarNav 
          onSelectChat={(id) => setActiveChatSession(id)}
          onNewChat={() => setActiveChatSession(null)}
        />
      </div>

      {/* Main Content Area */}
      <div style={{ display: "flex", flex: 1, overflow: "hidden", zIndex: 10 }}>
        
        {/* Chat Panel */}
        {showChat && (
          <div style={{ 
            display: "flex", 
            flexDirection: "column", 
            borderRight: "1px solid var(--border-subtle)", 
            height: "100%", 
            transition: "all 0.3s ease",
            width: isRightPanelCollapsed ? "50%" : "450px"
          }}>
            <ChatPanel 
              sessionId={activeChatSession}
              onSessionChange={setActiveChatSession}
            />
          </div>
        )}

        {/* Page Content */}
        <main style={{ 
          flex: 1, 
          overflowY: "auto", 
          position: "relative", 
          background: "var(--glass-bg)", 
          backdropFilter: "blur(10px)" 
        }}>
          {children}
        </main>

        {/* Right Panel */}
        {showRightPanel && !isRightPanelCollapsed && (
          <div style={{ 
            width: "320px", 
            height: "100%", 
            flexShrink: 0, 
            borderLeft: "1px solid var(--border-subtle)" 
          }}>
            <RightPanel onCollapse={() => setIsRightPanelCollapsed(true)} />
          </div>
        )}
      </div>
    </div>
  )
}

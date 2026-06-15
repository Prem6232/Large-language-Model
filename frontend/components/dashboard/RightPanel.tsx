"use client"

import { BookOpen, Clock, StickyNote, Zap } from "lucide-react"

const stats = [
  {
    title: "Total Chats",
    value: "12",
    icon: Clock,
    desc: "AI conversations",
  },
  {
    title: "Notes Created",
    value: "5",
    icon: StickyNote,
    desc: "Saved study notes",
  },
  {
    title: "Topics Practiced",
    value: "8",
    icon: BookOpen,
    desc: "Learning progress",
  },
  {
    title: "Daily Streak",
    value: "3 days",
    icon: Zap,
    desc: "Keep it up 🔥",
  },
]

export default function RightPanel() {
  return (
    <div className="p-6 space-y-6 bg-muted/30 min-h-full">

      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <p className="text-sm text-muted-foreground">
          Your study activity overview
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((item) => {
          const Icon = item.icon
          return (
            <div
              key={item.title}
              className="rounded-xl border bg-background p-4 flex gap-4 items-center"
            >
              <div className="p-3 rounded-lg bg-primary/10 text-primary">
                <Icon size={20} />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">
                  {item.title}
                </p>
                <p className="text-xl font-semibold">{item.value}</p>
                <p className="text-xs text-muted-foreground">
                  {item.desc}
                </p>
              </div>
            </div>
          )
        })}
      </div>

      {/* Placeholder Section */}
      <div className="rounded-xl border bg-background p-6">
        <h2 className="text-lg font-medium mb-2">Quick Tips</h2>
        <ul className="text-sm text-muted-foreground space-y-2">
          <li>• Ask clear questions to get better AI answers</li>
          <li>• Save important replies as notes</li>
          <li>• Use history to revise later</li>
        </ul>
      </div>

    </div>
  )
}
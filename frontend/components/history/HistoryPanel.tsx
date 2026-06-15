"use client"

import HistoryItem from "./HistoryItem"

export default function HistoryPanel() {
  return (
    <div className="p-6 space-y-4">

      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold">Chat History</h1>
        <p className="text-sm text-muted-foreground">
          Resume previous AI conversations
        </p>
      </div>

      {/* Search */}
      <input
        placeholder="Search past conversations..."
        className="w-full rounded-md border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary"
      />

      {/* History List */}
      <div className="space-y-3">
        <HistoryItem
          title="Normalization in DBMS"
          preview="Explain first normal form with examples..."
          time="2 min ago"
        />
        <HistoryItem
          title="Java OOPS Concepts"
          preview="Difference between abstraction and encapsulation..."
          time="Yesterday"
        />
        <HistoryItem
          title="SQL Indexes"
          preview="Explain clustered vs non-clustered indexes..."
          time="3 days ago"
        />
      </div>

    </div>
  )
}
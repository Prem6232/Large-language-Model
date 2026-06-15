"use client"

import { Note } from "./NotesPanel"

export default function NotesViewer({ note }: { note: Note | null }) {
  if (!note) {
    return (
      <div className="h-full flex items-center justify-center text-muted-foreground">
        Select a note to view
      </div>
    )
  }

  return (
    <div className="h-full p-6 overflow-y-auto">
      <h1 className="text-2xl font-semibold mb-1">{note.title}</h1>
      <p className="text-sm text-muted-foreground mb-4">
        {note.topic} • {note.createdAt}
      </p>

      <div className="prose dark:prose-invert max-w-none whitespace-pre-wrap">
        {note.content}
      </div>
    </div>
  )
}
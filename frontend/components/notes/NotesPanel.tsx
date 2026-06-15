"use client"

import NotesList from "./NotesList"
import NotesViewer from "./NotesViewer"
import { useState } from "react"

export type Note = {
  id: string
  title: string
  content: string
  createdAt: string
  topic: string
}

const mockNotes: Note[] = [
  {
    id: "1",
    title: "Normalization in SQL",
    topic: "SQL",
    createdAt: "Today",
    content:
      "Normalization is the process of organizing data to reduce redundancy.\n\n1NF, 2NF, 3NF are common forms.",
  },
  {
    id: "2",
    title: "OOP Principles",
    topic: "Java",
    createdAt: "Yesterday",
    content:
      "Encapsulation, Inheritance, Polymorphism, Abstraction are core OOP concepts.",
  },
]

export default function NotesPanel() {
  const [selected, setSelected] = useState<Note | null>(mockNotes[0])

  return (
    <div className="flex h-full">

      {/* Left - Notes List */}
      <div className="w-[35%] border-r">
        <NotesList
          notes={mockNotes}
          selected={selected}
          onSelect={setSelected}
        />
      </div>

      {/* Right - Notes Viewer */}
      <div className="flex-1">
        <NotesViewer note={selected} />
      </div>

    </div>
  )
}
"use client"

import { Note } from "./NotesPanel"

type Props = {
  notes: Note[]
  selected: Note | null
  onSelect: (note: Note) => void
}

export default function NotesList({ notes, selected, onSelect }: Props) {
  return (
    <div className="h-full p-4 space-y-3 bg-muted/30">
      <h2 className="font-semibold text-lg">Smart Notes</h2>

      {notes.map((note) => (
        <button
          key={note.id}
          onClick={() => onSelect(note)}
          className={`w-full text-left p-3 rounded-lg border transition ${
            selected?.id === note.id
              ? "bg-background border-primary"
              : "bg-background hover:bg-muted"
          }`}
        >
          <p className="font-medium text-sm">{note.title}</p>
          <p className="text-xs text-muted-foreground">
            {note.topic} • {note.createdAt}
          </p>
        </button>
      ))}
    </div>
  )
}
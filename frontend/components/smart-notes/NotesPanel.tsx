"use client"

import { Button } from "@/components/ui/button"
import NotesCard from "./NotesCard"

export default function NotesPanel() {
  return (
    <div className="p-6 space-y-6">

      <div>
        <h1 className="text-2xl font-semibold">Smart Notes</h1>
        <p className="text-sm text-muted-foreground">
          AI-generated notes from your study material
        </p>
      </div>

      <div className="flex gap-2">
        <Button>Generate Notes</Button>
        <Button variant="outline">Download PDF</Button>
        <Button variant="outline">Download TXT</Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <NotesCard
          title="Key Concepts"
          content={[
            "Normalization reduces data redundancy",
            "Primary key uniquely identifies records",
            "Foreign key creates table relationships",
          ]}
        />

        <NotesCard
          title="Definitions"
          content={[
            "Normalization: Process of structuring a database efficiently",
            "Primary Key: Unique identifier for a row",
            "Foreign Key: Reference to another table",
          ]}
        />
      </div>

    </div>
  )
}
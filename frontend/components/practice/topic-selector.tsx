"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface TopicSelectorProps {
  onStart: (topic: string) => void
}

const TOPICS = [
  "Neural Networks",
  "Databases",
  "Operating Systems",
  "Computer Networks",
]

export function TopicSelector({ onStart }: TopicSelectorProps) {
  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>Select a Topic</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-wrap gap-3">
        {TOPICS.map((topic) => (
          <Button
            key={topic}
            variant="secondary"
            onClick={() => onStart(topic)}
            className="transition-all hover:scale-105"
          >
            {topic}
          </Button>
        ))}
      </CardContent>
    </Card>
  )
}
"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Bookmark } from "./types"

interface BookmarkCardProps {
  bookmark: Bookmark
  onRemove: (id: string) => void
}

export function BookmarkCard({ bookmark, onRemove }: BookmarkCardProps) {
  return (
    <Card className="animate-in fade-in-50">
      <CardContent className="p-4 space-y-3">
        <p className="text-sm whitespace-pre-wrap">
          {bookmark.content}
        </p>

        <div className="flex justify-between items-center">
          <span className="text-xs text-muted-foreground">
            {bookmark.createdAt.toLocaleString()}
          </span>

          <Button
            size="sm"
            variant="ghost"
            onClick={() => onRemove(bookmark.id)}
          >
            Remove
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
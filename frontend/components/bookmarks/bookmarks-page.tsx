"use client"

import { BookmarkCard } from "./bookmark-card"
import { useBookmarks } from "./bookmarks-context"
import { Card, CardContent } from "@/components/ui/card"

export function BookmarksPage() {
  const { bookmarks, removeBookmark } = useBookmarks()

  return (
    <div className="p-6 space-y-6">
      {bookmarks.length === 0 ? (
        <Card>
          <CardContent className="p-6 text-center text-muted-foreground">
            No saved responses yet.
          </CardContent>
        </Card>
      ) : (
        bookmarks.map((bookmark) => (
          <BookmarkCard
            key={bookmark.id}
            bookmark={bookmark}
            onRemove={removeBookmark}
          />
        ))
      )}
    </div>
  )
}
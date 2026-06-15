"use client"

import { createContext, useContext, useState, ReactNode } from "react"
import { Bookmark } from "./types"

type BookmarksContextType = {
  bookmarks: Bookmark[]
  addBookmark: (content: string) => void
  removeBookmark: (id: string) => void
}

const BookmarksContext = createContext<BookmarksContextType | undefined>(
  undefined
)

export function BookmarksProvider({ children }: { children: ReactNode }) {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([])

  const addBookmark = (content: string) => {
    setBookmarks((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        content,
        createdAt: new Date(),
      },
    ])
  }

  const removeBookmark = (id: string) => {
    setBookmarks((prev) => prev.filter((b) => b.id !== id))
  }

  return (
    <BookmarksContext.Provider
      value={{ bookmarks, addBookmark, removeBookmark }}
    >
      {children}
    </BookmarksContext.Provider>
  )
}

export function useBookmarks() {
  const context = useContext(BookmarksContext)
  if (!context) {
    throw new Error("useBookmarks must be used within BookmarksProvider")
  }
  return context
}
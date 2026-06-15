"use client"

type Props = {
  title: string
  preview: string
  time: string
}

export default function HistoryItem({ title, preview, time }: Props) {
  return (
    <div className="rounded-lg border p-3 hover:bg-muted transition cursor-pointer">
      <div className="flex justify-between items-center mb-1">
        <h4 className="font-medium text-sm">{title}</h4>
        <span className="text-xs text-muted-foreground">{time}</span>
      </div>
      <p className="text-xs text-muted-foreground line-clamp-2">
        {preview}
      </p>
    </div>
  )
}
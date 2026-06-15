import Link from "next/link"

export default function QuickActions() {
  return (
    <div className="p-5 rounded-xl border bg-background">
      <h3 className="text-lg font-semibold mb-4">
        Quick Actions
      </h3>

      <div className="space-y-3">
        <Link
          href="/chat"
          className="block text-center px-4 py-2 rounded-lg bg-primary text-primary-foreground font-medium hover:opacity-90"
        >
          Open AI Chat
        </Link>

        <Link
          href="/notes"
          className="block text-center px-4 py-2 rounded-lg border hover:bg-muted"
        >
          Generate Smart Notes
        </Link>

        <Link
          href="/practice"
          className="block text-center px-4 py-2 rounded-lg border hover:bg-muted"
        >
          Practice MCQs
        </Link>
      </div>
    </div>
  )
}
export default function RecentActivity() {
  const activities = [
    {
      title: "Explain Normalization in DBMS",
      time: "2 minutes ago",
    },
    {
      title: "Generate MCQs from Java Notes",
      time: "Yesterday",
    },
    {
      title: "Summarize SQL Indexes",
      time: "2 days ago",
    },
  ]

  return (
    <div className="p-5 rounded-xl border bg-background">
      <h3 className="text-lg font-semibold mb-4">
        Recent AI Interactions
      </h3>

      <div className="space-y-3">
        {activities.map((item, i) => (
          <div
            key={i}
            className="flex justify-between items-center border-b last:border-none pb-2 last:pb-0"
          >
            <div>
              <p className="text-sm font-medium">{item.title}</p>
              <p className="text-xs text-muted-foreground">
                {item.time}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
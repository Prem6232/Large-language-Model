export default function DashboardCards() {
  const stats = [
    { label: "Questions Asked", value: "124" },
    { label: "Saved Answers", value: "18" },
    { label: "Study Progress", value: "62%" },
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {stats.map((item) => (
        <div
          key={item.label}
          className="p-5 rounded-xl border bg-background"
        >
          <p className="text-sm text-muted-foreground">{item.label}</p>
          <h2 className="text-2xl font-bold mt-1">{item.value}</h2>
        </div>
      ))}
    </div>
  )
}
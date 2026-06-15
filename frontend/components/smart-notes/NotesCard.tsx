type Props = {
  title: string
  content: string[]
}

export default function NotesCard({ title, content }: Props) {
  return (
    <div className="rounded-xl border bg-background p-4">
      <h3 className="font-semibold mb-3">{title}</h3>
      <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
        {content.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  )
}
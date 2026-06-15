"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"

type ScorePanelProps = {
  score: number
  total: number
  onRetry: () => void
}

export function ScorePanel({
  score,
  total,
  onRetry,
}: ScorePanelProps) {
  const percentage = total > 0 ? (score / total) * 100 : 0

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="text-xl text-center">
          Practice Completed 🎉
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-6 text-center">
        <div className="space-y-2">
          <p className="text-3xl font-bold">
            {score} / {total}
          </p>
          <p className="text-sm text-muted-foreground">
            Your Score
          </p>
        </div>

        <Progress value={percentage} />

        <Button onClick={onRetry} className="w-full">
          Retry Practice
        </Button>
      </CardContent>
    </Card>
  )
}
"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MCQ } from "./practice-page"

type McqCardProps = {
  question: MCQ
  selectedOption?: string
  onSelect: (questionId: string, optionId: string) => void
  onNext: () => void
}

export function McqCard({
  question,
  selectedOption,
  onSelect,
  onNext,
}: McqCardProps) {
  const [showExplanation, setShowExplanation] = useState(false)

  const isAnswered = Boolean(selectedOption)
  const isCorrect = selectedOption === question.correctOptionId

  return (
    <Card className="w-full max-w-3xl mx-auto">
      <CardHeader>
        <CardTitle className="text-lg">{question.question}</CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="space-y-2">
          {question.options.map((option) => {
            const isSelected = selectedOption === option.id
            const isRightAnswer = option.id === question.correctOptionId

            return (
              <button
                key={option.id}
                onClick={() =>
                  !isAnswered && onSelect(question.id, option.id)
                }
                disabled={isAnswered}
                className={`w-full text-left p-3 rounded-lg border transition-all
                  ${
                    isAnswered
                      ? isRightAnswer
                        ? "border-green-500 bg-green-50 dark:bg-green-900/20"
                        : isSelected
                        ? "border-red-500 bg-red-50 dark:bg-red-900/20"
                        : "border-muted"
                      : "hover:bg-muted"
                  }
                `}
              >
                {option.text}
              </button>
            )
          })}
        </div>

        {isAnswered && (
          <div className="space-y-3 pt-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowExplanation((prev) => !prev)}
            >
              {showExplanation ? "Hide Explanation" : "Show Explanation"}
            </Button>

            {showExplanation && (
              <div className="text-sm text-muted-foreground border rounded-md p-3">
                {question.explanation}
              </div>
            )}

            <Button onClick={onNext} className="w-full">
              Next Question
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
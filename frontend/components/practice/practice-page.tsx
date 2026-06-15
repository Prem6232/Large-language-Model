"use client"

import { useState } from "react"
import { TopicSelector } from "./topic-selector"
import { McqCard } from "./mcq-card"
import { ScorePanel } from "./score-panel"
import { Progress } from "@/components/ui/progress"

export type MCQ = {
  id: string
  question: string
  options: { id: string; text: string }[]
  correctOptionId: string
  explanation: string
}

type PracticeStatus = "idle" | "active" | "completed"

function generateMockMCQs(topic: string): MCQ[] {
  return [
    {
      id: "1",
      question: `What is the core concept of ${topic}?`,
      options: [
        { id: "a", text: "Concept A" },
        { id: "b", text: "Concept B" },
        { id: "c", text: "Concept C" },
        { id: "d", text: "Concept D" },
      ],
      correctOptionId: "b",
      explanation:
        "This is a placeholder explanation. Real AI output will come via strict RAG later.",
    },
    {
      id: "2",
      question: `Which statement about ${topic} is correct?`,
      options: [
        { id: "a", text: "Statement A" },
        { id: "b", text: "Statement B" },
        { id: "c", text: "Statement C" },
        { id: "d", text: "Statement D" },
      ],
      correctOptionId: "c",
      explanation:
        "This is a placeholder explanation. Real AI output will come via strict RAG later.",
    },
  ]
}

export function PracticePage() {
  const [status, setStatus] = useState<PracticeStatus>("idle")
  const [topic, setTopic] = useState<string>("")
  const [questions, setQuestions] = useState<MCQ[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})

  const currentQuestion = questions[currentIndex]

  const startPractice = (selectedTopic: string) => {
    const generated = generateMockMCQs(selectedTopic)
    setTopic(selectedTopic)
    setQuestions(generated)
    setCurrentIndex(0)
    setAnswers({})
    setStatus("active")
  }

  const handleAnswer = (questionId: string, optionId: string) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: optionId,
    }))
  }

  const nextQuestion = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1)
    } else {
      setStatus("completed")
    }
  }

  const resetPractice = () => {
    setStatus("idle")
    setQuestions([])
    setAnswers({})
    setCurrentIndex(0)
  }

  const score = questions.filter(
    (q) => answers[q.id] === q.correctOptionId
  ).length

  const progress =
    status === "active"
      ? ((currentIndex + 1) / questions.length) * 100
      : 0

  return (
    <div className="h-full w-full flex flex-col p-6 space-y-6">
      {status === "idle" && <TopicSelector onStart={startPractice} />}

      {status === "active" && currentQuestion && (
        <>
          <div>
            <p className="text-sm text-muted-foreground mb-2">
              Topic: {topic}
            </p>
            <Progress value={progress} />
          </div>

          <McqCard
            question={currentQuestion}
            selectedOption={answers[currentQuestion.id]}
            onSelect={handleAnswer}
            onNext={nextQuestion}
          />
        </>
      )}

      {status === "completed" && (
        <ScorePanel
          score={score}
          total={questions.length}
          onRetry={resetPractice}
        />
      )}
    </div>
  )
}
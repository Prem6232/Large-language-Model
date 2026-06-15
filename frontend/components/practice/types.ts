export interface MCQOption {
  id: string
  text: string
}

export interface MCQ {
  id: string
  question: string
  options: MCQOption[]
  correctOptionId: string
  explanation: string
}

export type PracticeStatus = "idle" | "active" | "completed"
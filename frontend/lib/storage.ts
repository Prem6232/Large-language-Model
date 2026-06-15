export function getStats() {
  if (typeof window === "undefined") return null

  return {
    questions: Number(localStorage.getItem("questions") || 0),
    saved: Number(localStorage.getItem("saved") || 0),
    progress: Number(localStorage.getItem("progress") || 0),
  }
}

export function incrementQuestions() {
  const current = Number(localStorage.getItem("questions") || 0)
  localStorage.setItem("questions", String(current + 1))
}

export function incrementSaved() {
  const current = Number(localStorage.getItem("saved") || 0)
  localStorage.setItem("saved", String(current + 1))
}

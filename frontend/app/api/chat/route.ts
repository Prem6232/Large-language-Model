// app/api/chat/route.ts
// Next.js proxy → forwards requests to the Python FastAPI RAG backend (SSE streaming)

import { NextRequest, NextResponse } from "next/server"

const PYTHON_API = process.env.RAG_API_URL ?? "http://localhost:8000"

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const question: string | undefined = body.question ?? body.message

    if (!question || typeof question !== "string" || !question.trim()) {
      return NextResponse.json({ error: "Question is required" }, { status: 400 })
    }

    const wantStream = body.stream !== false

    if (wantStream) {
      // SSE streaming proxy
      const controller = new AbortController()
      const timeoutId = setTimeout(() => controller.abort(), 180_000) // 3 min timeout

      try {
        const response = await fetch(`${PYTHON_API}/chat/stream`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ question: question.trim() }),
          signal: controller.signal,
        })

        clearTimeout(timeoutId)

        if (!response.ok || !response.body) {
          const errText = await response.text().catch(() => "Unknown error")
          console.error("RAG backend error:", response.status, errText)
          return NextResponse.json(
            { error: "AI server is not responding. Please check if the RAG backend is running on port 8000.", code: "BACKEND_ERROR" },
            { status: 502 }
          )
        }

        return new Response(response.body, {
          headers: {
            "Content-Type": "text/event-stream",
            "Cache-Control": "no-cache",
            Connection: "keep-alive",
            "X-Accel-Buffering": "no",
            "X-Content-Type-Options": "nosniff",
          },
        })
      } catch (streamErr) {
        clearTimeout(timeoutId)
        throw streamErr
      }
    } else {
      // Non-streaming fallback
      const response = await fetch(`${PYTHON_API}/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: question.trim() }),
        signal: AbortSignal.timeout(180_000),
      })

      if (!response.ok) {
        const errText = await response.text().catch(() => "Unknown error")
        console.error("RAG backend error:", response.status, errText)
        return NextResponse.json({ error: "AI server returned an error" }, { status: 502 })
      }

      const data = await response.json()
      return NextResponse.json({
        answer: data.answer ?? "No answer received.",
        sources: data.sources ?? [],
      })
    }
  } catch (error: unknown) {
    const isTimeout = error instanceof Error && (error.name === "TimeoutError" || error.name === "AbortError")
    const isConnRefused =
      error instanceof Error &&
      (error.message.includes("ECONNREFUSED") || error.message.includes("fetch failed"))

    let message: string
    let code: string

    if (isTimeout) {
      message = "The AI model is taking too long to respond. It might still be loading — please try again in a few seconds."
      code = "TIMEOUT"
    } else if (isConnRefused) {
      message = "Cannot connect to the AI server. Please make sure the RAG backend is running:\nuvicorn api:app --reload --port 8000"
      code = "CONNECTION_REFUSED"
    } else {
      message = "Something went wrong while contacting the AI server. Please try again."
      code = "UNKNOWN"
    }

    console.error("Chat proxy error:", error)
    return NextResponse.json({ error: message, code }, { status: 503 })
  }
}
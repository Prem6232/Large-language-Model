import express from "express"
import fetch from "node-fetch"
import { search } from "../rag/query.js"

const router = express.Router()

router.post("/", async (req, res) => {
  try {
    const { message } = req.body
    if (!message) {
      return res.status(400).json({ error: "Message is required" })
    }

    // 🔍 RAG search
    const contextChunks = await search(message)
    const contextText = contextChunks.join("\n\n")

    // 🧠 LLaMA via Ollama
    const ollamaRes = await fetch("http://localhost:11434/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "llama3",
        stream: false,
        prompt: `
You are a strict study assistant.
Answer ONLY from the context below.
If answer is not present, say: "Not in notes."

Context:
${contextText}

Question:
${message}

Answer:
        `,
      }),
    })

    const data = await ollamaRes.json()

    res.json({
      reply: data.response.trim(),
      sources: contextChunks.map((_, i) => `chunk-${i + 1}`),
    })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: "LLaMA server error" })
  }
})

export default router
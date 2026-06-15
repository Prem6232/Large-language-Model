import { embedText } from "./embed.js"
import fs from "fs"
import path from "path"

const VECTOR_PATH = path.join(process.cwd(), "rag", "vectors.json")

export async function search(query, topK = 5) {
  const queryEmbedding = await embedText(query)

  const vectors = JSON.parse(fs.readFileSync(VECTOR_PATH, "utf-8"))

  const scored = vectors.map((v) => ({
    text: v.text,
    score: cosineSimilarity(queryEmbedding, v.embedding),
  }))

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, topK)
    .map((v) => v.text)
}

function cosineSimilarity(a, b) {
  const dot = a.reduce((sum, v, i) => sum + v * b[i], 0)
  const magA = Math.sqrt(a.reduce((sum, v) => sum + v * v, 0))
  const magB = Math.sqrt(b.reduce((sum, v) => sum + v * v, 0))
  return dot / (magA * magB)
}
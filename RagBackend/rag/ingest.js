import fs from "fs"
import { embedText } from "./embed.js"

export async function ingestNotes(text) {
  const chunks = text.match(/(.|[\r\n]){1,500}/g)

  let vectors = []

  for (const chunk of chunks) {
    const embedding = await embedText(chunk)
    vectors.push({ embedding, text: chunk })
  }

  fs.writeFileSync("./data/vectors.json", JSON.stringify(vectors))
  console.log("✅ Notes ingested")
}
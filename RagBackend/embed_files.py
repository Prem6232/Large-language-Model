import os
import json
import ollama
from pathlib import Path

# ==============================
# CONFIG
# ==============================
CHUNK_SIZE = 500      # characters per chunk
CHUNK_OVERLAP = 50    # overlap between chunks
BATCH_SIZE = 10
MODEL_NAME = "nomic-embed-text"

INPUT_FILES = [
    "java_clean.txt",
    "sql_clean.txt"
]

OUTPUT_JSON = "embeddings.json"


# ==============================
# TEXT CHUNKER
# ==============================
def chunk_text(text, chunk_size=500, overlap=50):
    chunks = []
    start = 0
    text_length = len(text)

    while start < text_length:
        end = start + chunk_size
        chunk = text[start:end]
        chunks.append(chunk.strip())
        start += chunk_size - overlap

    return chunks


# ==============================
# READ FILES + CHUNK
# ==============================
def load_and_chunk(files):
    all_chunks = []

    for file in files:
        if not os.path.exists(file):
            print(f"⚠️ File not found: {file}")
            continue

        with open(file, "r", encoding="utf-8") as f:
            text = f.read()

        chunks = chunk_text(text, CHUNK_SIZE, CHUNK_OVERLAP)

        for i, chunk in enumerate(chunks):
            all_chunks.append({
                "source": file,
                "chunk_id": i,
                "text": chunk
            })

    return all_chunks


# ==============================
# BATCH EMBEDDING
# ==============================
def embed_chunks(chunks):
    results = []

    for i in range(0, len(chunks), BATCH_SIZE):
        batch = chunks[i:i + BATCH_SIZE]
        texts = [item["text"] for item in batch]

        response = ollama.embed(
            model=MODEL_NAME,
            input=texts
        )

        embeddings = response["embeddings"]

        for item, emb in zip(batch, embeddings):
            results.append({
                "source": item["source"],
                "chunk_id": item["chunk_id"],
                "text": item["text"],
                "embedding": emb
            })

        print(f"✅ Processed batch {i//BATCH_SIZE + 1}")

    return results


# ==============================
# SAVE JSON
# ==============================
def save_json(data, output_file):
    with open(output_file, "w", encoding="utf-8") as f:
        json.dump(data, f, indent=2)

    print(f"\n🎉 Embeddings saved to {output_file}")


# ==============================
# MAIN
# ==============================
def main():
    print("📂 Loading and chunking files...")
    chunks = load_and_chunk(INPUT_FILES)

    print(f"🔹 Total chunks: {len(chunks)}")

    print("🧠 Creating embeddings...")
    embedded_data = embed_chunks(chunks)

    save_json(embedded_data, OUTPUT_JSON)


if __name__ == "__main__":
    main()
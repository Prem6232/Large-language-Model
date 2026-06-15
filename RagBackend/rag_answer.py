import json
import numpy as np
import ollama

MODEL_EMBED = "nomic-embed-text"
MODEL_LLM = "llama3"
TOP_K = 5


# -----------------------------
# Load embeddings
# -----------------------------
def load_embeddings(path="embeddings.json"):
    with open(path, "r", encoding="utf-8") as f:
        return json.load(f)


# -----------------------------
# Cosine similarity
# -----------------------------
def cosine_similarity(a, b):
    a = np.array(a)
    b = np.array(b)
    return np.dot(a, b) / (np.linalg.norm(a) * np.linalg.norm(b))


# -----------------------------
# Embed query
# -----------------------------
def embed_query(query):
    response = ollama.embed(
        model=MODEL_EMBED,
        input=query
    )
    return response["embeddings"][0]


# -----------------------------
# Retrieve top chunks
# -----------------------------
def retrieve_chunks(query, data, top_k=5):
    query_emb = embed_query(query)

    scored = []
    for item in data:
        score = cosine_similarity(query_emb, item["embedding"])
        scored.append((score, item))

    scored.sort(key=lambda x: x[0], reverse=True)
    return [item for _, item in scored[:top_k]]


# -----------------------------
# Build prompt
# -----------------------------
def build_prompt(query, chunks):
    context = "\n\n".join([c["text"] for c in chunks])

    prompt = f"""
You are an expert AI teaching assistant.

Use ONLY the provided context to answer the question.
If the answer is not in the context, say you don't know.

Context:
{context}

Question:
{query}

Give a clear, detailed, student-friendly answer.
"""
    return prompt


# -----------------------------
# Generate answer from LLM
# -----------------------------
def generate_answer(prompt):
    response = ollama.chat(
        model=MODEL_LLM,
        messages=[{"role": "user", "content": prompt}],
        options={
            "temperature": 0.2,
            "num_predict": 500
        }
    )
    return response["message"]["content"]


# -----------------------------
# Main
# -----------------------------
if __name__ == "__main__":
    data = load_embeddings()

    while True:
        query = input("\nAsk question (or 'exit'): ")
        if query.lower() == "exit":
            break

        top_chunks = retrieve_chunks(query, data, TOP_K)
        prompt = build_prompt(query, top_chunks)
        answer = generate_answer(prompt)

        print("\n🔥 AI Answer:\n")
        print(answer)
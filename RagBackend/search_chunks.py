import json
import numpy as np
import ollama
import re
import nltk
from nltk.corpus import stopwords
from nltk.tokenize import word_tokenize

# ==============================
# SETTINGS
# ==============================
MODEL_NAME = "nomic-embed-text"
TOP_K = 5

# ==============================
# Download NLTK data (first run only)
# ==============================
nltk.download("punkt")
nltk.download("stopwords")

stop_words = set(stopwords.words("english"))

# ==============================
# NLP PREPROCESSING
# ==============================
def preprocess_text(text: str) -> str:
    text = text.lower()
    text = re.sub(r"[^a-z0-9\s]", " ", text)

    tokens = word_tokenize(text)
    tokens = [t for t in tokens if t not in stop_words]

    return " ".join(tokens)

# ==============================
# COSINE SIMILARITY
# ==============================
def cosine_similarity(a, b):
    a = np.array(a)
    b = np.array(b)
    return np.dot(a, b) / (np.linalg.norm(a) * np.linalg.norm(b))

# ==============================
# LOAD EMBEDDINGS
# ==============================
def load_embeddings(path="embeddings.json"):
    with open(path, "r", encoding="utf-8") as f:
        return json.load(f)

# ==============================
# EMBED QUERY
# ==============================
def embed_query(query: str):
    clean_query = preprocess_text(query)

    response = ollama.embed(
        model=MODEL_NAME,
        input=clean_query
    )

    return response["embeddings"][0]

# ==============================
# SEARCH TOP MATCHES
# ==============================
def search(query, data, top_k=5):
    query_emb = embed_query(query)

    scored = []
    for item in data:
        score = cosine_similarity(query_emb, item["embedding"])
        scored.append((score, item))

    # sort descending
    scored.sort(key=lambda x: x[0], reverse=True)

    return scored[:top_k]

# ==============================
# MAIN
# ==============================
if __name__ == "__main__":
    data = load_embeddings()

    user_query = input("🔍 Ask your question: ")

    results = search(user_query, data, TOP_K)

    print("\n🔥 Top Matching Chunks:\n")
    for i, (score, item) in enumerate(results, 1):
        print(f"Rank {i} | Score: {score:.4f}")
        print(f"Source: {item['source']}")
        print(f"Text: {item['text'][:300]}...")
        print("-" * 80)
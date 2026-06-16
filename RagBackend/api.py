from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse, JSONResponse
from pydantic import BaseModel
import json
import time
import numpy as np
import ollama
import nltk
import re
import traceback
from nltk.corpus import stopwords
from nltk.tokenize import word_tokenize

# ─────────────────────────────────────────────
# CONFIG
# ─────────────────────────────────────────────
MODEL_EMBED = "nomic-embed-text"
MODEL_LLM   = "llama3.2:1b"
TOP_K       = 5
EMBED_FILE  = "embeddings.json"

# ─────────────────────────────────────────────
# METRICS (in-memory, reset on restart)
# ─────────────────────────────────────────────
metrics = {
    "total_requests": 0,
    "total_tokens": 0,
    "total_errors": 0,
    "avg_latency_ms": 0,
    "last_latencies": [],       # rolling window of last 50
    "active_streams": 0,
}

startup_ready = True  # Set to True after embeddings are loaded

# ─────────────────────────────────────────────
# NLTK setup
# ─────────────────────────────────────────────
try:
    nltk.data.find("tokenizers/punkt_tab")
except LookupError:
    nltk.download("punkt_tab", quiet=True)
try:
    nltk.data.find("corpora/stopwords")
except LookupError:
    nltk.download("stopwords", quiet=True)

stop_words = set(stopwords.words("english"))

# ─────────────────────────────────────────────
# LOAD EMBEDDINGS (once at startup)
# ─────────────────────────────────────────────
print("Loading embeddings...")
with open(EMBED_FILE, "r", encoding="utf-8") as f:
    DATA = json.load(f)
print(f"Loaded {len(DATA)} chunks from {EMBED_FILE}")

# ─────────────────────────────────────────────
# HELPERS
# ─────────────────────────────────────────────
def preprocess_text(text: str) -> str:
    text = text.lower()
    text = re.sub(r"[^a-z0-9\s]", " ", text)
    tokens = word_tokenize(text)
    tokens = [t for t in tokens if t not in stop_words]
    return " ".join(tokens)


def cosine_similarity(a, b):
    a = np.array(a, dtype=np.float32)
    b = np.array(b, dtype=np.float32)
    return float(np.dot(a, b) / (np.linalg.norm(a) * np.linalg.norm(b) + 1e-9))


def embed_query(query: str):
    clean = preprocess_text(query)
    resp  = ollama.embeddings(model=MODEL_EMBED, prompt=clean)
    return resp["embedding"]


def retrieve_chunks(query: str):
    query_emb = embed_query(query)
    scored = [(cosine_similarity(query_emb, item["embedding"]), item) for item in DATA]
    scored.sort(key=lambda x: x[0], reverse=True)
    return [item for _, item in scored[:TOP_K]]


def build_prompt(query: str, chunks: list) -> str:
    context = "\n\n".join(c["text"] for c in chunks)
    return f"""You are an expert technical teacher and AI assistant.

Task: Answer the user's question clearly and accurately.

If the user asks for MCQs (Multiple Choice Questions):
- You MUST generate exactly the number of questions they ask for (e.g., if they ask for 25, generate 25).
- DO NOT just summarize the context. You MUST generate real MCQs.
- You CAN and SHOULD use your own internal knowledge to generate these questions (for SQL, Java, React, etc.).
- ALWAYS provide new, unique questions.

**Formatting Instructions for MCQs:**
For EVERY single question, you MUST use this EXACT format without exception:

**Q[Number]: [Question Text]**
A) [Option 1]
B) [Option 2]
C) [Option 3]
D) [Option 4]
**Answer:** [Correct Option]

CRITICAL: You MUST include the "**Answer:**" line for EVERY question. NEVER skip it!

Context from Knowledge Base (Use this if helpful, but DO NOT restrict yourself to it if generating MCQs):
{context}

User's Prompt:
{query}

Answer:"""


def generate_answer(prompt: str) -> str:
    try:
        resp = ollama.chat(
            model=MODEL_LLM,
            messages=[{"role": "user", "content": prompt}],
            options={"temperature": 0.7, "num_predict": 3000, "num_ctx": 4096},
            keep_alive="1h",
        )
        return resp["message"]["content"]
    except Exception as e:
        if "model" in str(e).lower() and "not found" in str(e).lower():
            raise RuntimeError(f"Model '{MODEL_LLM}' is not installed. Run: ollama pull {MODEL_LLM}")
        raise


def generate_answer_stream(prompt: str):
    """Generator that yields tokens one by one from Ollama."""
    stream = ollama.chat(
        model=MODEL_LLM,
        messages=[{"role": "user", "content": prompt}],
        options={"temperature": 0.7, "num_predict": 3000, "num_ctx": 4096},
        keep_alive="1h",
        stream=True,
    )
    for chunk in stream:
        token = chunk["message"]["content"]
        if token:
            yield token


def record_latency(ms: float):
    metrics["last_latencies"].append(ms)
    if len(metrics["last_latencies"]) > 50:
        metrics["last_latencies"] = metrics["last_latencies"][-50:]
    metrics["avg_latency_ms"] = round(
        sum(metrics["last_latencies"]) / len(metrics["last_latencies"]), 1
    )


# ─────────────────────────────────────────────
# FASTAPI APP
# ─────────────────────────────────────────────
app = FastAPI(title="RAG Study API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class ChatRequest(BaseModel):
    question: str


class ChatResponse(BaseModel):
    answer: str
    sources: list[str] = []


# ─────────────────────────────────────────────
# HEALTH CHECK (pings Ollama)
# ─────────────────────────────────────────────
@app.get("/health")
def health():
    ollama_ok = False
    ollama_models = []
    try:
        tags = ollama.list()
        ollama_ok = True
        ollama_models = [m.model for m in tags.models]
    except Exception:
        pass

    return {
        "status": "ok" if ollama_ok else "degraded",
        "chunks_loaded": len(DATA),
        "ollama_connected": ollama_ok,
        "ollama_models": ollama_models,
        "model_embed": MODEL_EMBED,
        "model_llm": MODEL_LLM,
    }


# ─────────────────────────────────────────────
# METRICS ENDPOINT (for admin panel)
# ─────────────────────────────────────────────
@app.get("/metrics")
def get_metrics():
    return {
        "total_requests": metrics["total_requests"],
        "total_tokens": metrics["total_tokens"],
        "total_errors": metrics["total_errors"],
        "avg_latency_ms": metrics["avg_latency_ms"],
        "active_streams": metrics["active_streams"],
    }


# ─────────────────────────────────────────────
# BLOCKING CHAT (backward compat)
# ─────────────────────────────────────────────
@app.post("/chat", response_model=ChatResponse)
def chat(req: ChatRequest):
    if not startup_ready:
        return JSONResponse(status_code=503, content={"error": "Server is still loading. Please try again in a moment.", "code": "NOT_READY"})

    metrics["total_requests"] += 1
    t0 = time.time()
    try:
        chunks  = retrieve_chunks(req.question)
        prompt  = build_prompt(req.question, chunks)
        answer  = generate_answer(prompt)
        sources = [c.get("source", f"chunk-{i+1}") for i, c in enumerate(chunks)]

        latency = (time.time() - t0) * 1000
        record_latency(latency)
        metrics["total_tokens"] += len(answer.split())

        return ChatResponse(answer=answer, sources=sources)
    except RuntimeError as e:
        metrics["total_errors"] += 1
        print(f"[ERROR] /chat: {traceback.format_exc()}")
        return JSONResponse(status_code=503, content={"error": str(e), "code": "MODEL_ERROR", "message": str(e)})
    except Exception as e:
        metrics["total_errors"] += 1
        print(f"[ERROR] /chat: {traceback.format_exc()}")
        is_ollama = "ollama" in str(type(e).__module__).lower() if hasattr(type(e), '__module__') else False
        user_msg = "The AI model is not responding. Please ensure Ollama is running and the model is loaded." if is_ollama else "Something went wrong. Please try again."
        return JSONResponse(status_code=500, content={"error": user_msg, "code": "OLLAMA_ERROR" if is_ollama else "INTERNAL_ERROR", "message": user_msg})


# ─────────────────────────────────────────────
# STREAMING CHAT (SSE)
# ─────────────────────────────────────────────
@app.post("/chat/stream")
def chat_stream(req: ChatRequest):
    if not startup_ready:
        def not_ready():
            yield f"data: {json.dumps({'error': 'Server is still loading. Please try again in a moment.', 'code': 'NOT_READY'})}\n\n"
        return StreamingResponse(not_ready(), media_type="text/event-stream")

    metrics["total_requests"] += 1

    def event_generator():
        metrics["active_streams"] += 1
        t0 = time.time()
        token_count = 0
        try:
            # 0) Acknowledge connection
            yield f"data: {json.dumps({'status': 'connected', 'model': MODEL_LLM})}\n\n"

            # 1) Retrieve context
            chunks  = retrieve_chunks(req.question)
            sources = [c.get("source", f"chunk-{i+1}") for i, c in enumerate(chunks)]

            # Send sources upfront
            yield f"data: {json.dumps({'sources': sources})}\n\n"

            # 2) Build prompt & stream tokens
            prompt = build_prompt(req.question, chunks)
            for token in generate_answer_stream(prompt):
                token_count += 1
                yield f"data: {json.dumps({'token': token})}\n\n"

            # 3) Done
            latency = (time.time() - t0) * 1000
            record_latency(latency)
            metrics["total_tokens"] += token_count

            yield f"data: {json.dumps({'done': True, 'total_tokens': token_count, 'latency_ms': round(latency, 1)})}\n\n"

        except Exception as e:
            metrics["total_errors"] += 1
            is_ollama = "ollama" in str(type(e).__module__).lower() if hasattr(type(e), '__module__') else False
            error_type = "OLLAMA_ERROR" if is_ollama else "INTERNAL_ERROR"
            user_msg = "The AI model is not responding. Please ensure Ollama is running." if is_ollama else f"An error occurred: {str(e)}"
            print(f"[ERROR] /chat/stream: {traceback.format_exc()}")
            yield f"data: {json.dumps({'error': user_msg, 'code': error_type})}\n\n"
        finally:
            metrics["active_streams"] -= 1

    return StreamingResponse(
        event_generator(),
        media_type="text/event-stream",
        headers={
            "Cache-Control": "no-cache",
            "Connection": "keep-alive",
            "X-Accel-Buffering": "no",
        },
    )

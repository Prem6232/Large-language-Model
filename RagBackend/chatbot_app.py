import streamlit as st
import json
import numpy as np
import ollama
import os
from datetime import datetime

# ---------------- CONFIG ----------------
TOP_K = 5
EMBED_FILE = "embeddings.json"
HISTORY_FILE = "chat_history.json"
MODEL_EMBED = "nomic-embed-text"
MODEL_LLM = "llama3.2:1b"

# ---------------- UI CONFIG ----------------
st.set_page_config(page_title="AI Chatbot Pro", page_icon="🤖", layout="wide")

# Custom CSS for Premium Look
st.markdown("""
    <style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=Outfit:wght@300;500;700&display=swap');

    :root {
        --primary: #8A2BE2;
        --secondary: #4B0082;
        --background: #0E1117;
        --text: #E0E0E0;
    }

    .stApp {
        background: radial-gradient(circle at top right, #1a0b2e, #0e1117);
        font-family: 'Inter', sans-serif;
    }

    /* Glassmorphism Sidebar */
    [data-testid="stSidebar"] {
        background: rgba(255, 255, 255, 0.03);
        backdrop-filter: blur(10px);
        border-right: 1px solid rgba(255, 255, 255, 0.05);
    }

    /* Chat Message Styling */
    .stChatMessage {
        background: rgba(255, 255, 255, 0.05);
        border-radius: 15px;
        padding: 15px;
        margin-bottom: 10px;
        border: 1px solid rgba(255, 255, 255, 0.03);
        animation: fadeIn 0.5s ease-in-out;
    }

    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(10px); }
        to { opacity: 1; transform: translateY(0); }
    }

    h1, h2, h3 {
        font-family: 'Outfit', sans-serif;
        background: linear-gradient(90deg, #FFFFFF, #8A2BE2);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        font-weight: 700;
    }

    /* Custom Scrollbar */
    ::-webkit-scrollbar {
        width: 8px;
    }
    ::-webkit-scrollbar-track {
        background: rgba(0,0,0,0.1);
    }
    ::-webkit-scrollbar-thumb {
        background: rgba(138, 43, 226, 0.3);
        border-radius: 10px;
    }
    ::-webkit-scrollbar-thumb:hover {
        background: rgba(138, 43, 226, 0.5);
    }
    </style>
""", unsafe_allow_html=True)

# ---------------- DATA LOADING (OPTIMIZED) ----------------
@st.cache_resource
def load_and_prepare_data():
    if not os.path.exists(EMBED_FILE):
        return None, None
    with open(EMBED_FILE, "r", encoding="utf-8") as f:
        data = json.load(f)
    
    # Pre-compute numpy matrix for fast similarity search
    embeddings = np.array([item["embedding"] for item in data], dtype=np.float32)
    # Normalize for cosine similarity (so we can just use dot product)
    norms = np.linalg.norm(embeddings, axis=1, keepdims=True)
    normalized_embeddings = embeddings / (norms + 1e-9)
    
    return data, normalized_embeddings

raw_data, embedding_matrix = load_and_prepare_data()

# ---------------- HISTORY MANAGEMENT ----------------
def load_history():
    if os.path.exists(HISTORY_FILE):
        try:
            with open(HISTORY_FILE, "r") as f:
                return json.load(f)
        except:
            return {}
    return {}

def save_history(history):
    with open(HISTORY_FILE, "w") as f:
        json.dump(history, f, indent=4)

if "history" not in st.session_state:
    st.session_state.history = load_history()

if "current_chat_id" not in st.session_state:
    st.session_state.current_chat_id = None# ---------------- SEARCH (OPTIMIZED) ----------------
def search_optimized(query, top_k=5):
    if raw_data is None or embedding_matrix is None:
        return []
    
    try:
        # Using ollama.embed for consistency with newer API
        response = ollama.embed(model=MODEL_EMBED, input=query)
        query_emb = np.array(response["embeddings"][0], dtype=np.float32)
        
        # Normalize query embedding
        query_emb = query_emb / (np.linalg.norm(query_emb) + 1e-9)
        
        # Calculate cosine similarity using dot product on normalized vectors
        similarities = np.dot(embedding_matrix, query_emb)
        
        # Get top indices
        top_indices = np.argsort(similarities)[-top_k:][::-1]
        
        results = []
        for idx in top_indices:
            # Only include if similarity is reasonable (e.g. > 0.3)
            if similarities[idx] > 0.1:
                results.append(raw_data[idx]["text"])
        return results
    except Exception as e:
        st.error(f"Search Error: {e}")
        return []

# ---------------- SIDEBAR ----------------
with st.sidebar:
    st.title("📂 Chat History")
    
    if st.button("➕ New Chat", use_container_width=True):
        st.session_state.current_chat_id = datetime.now().strftime("%Y%m%d_%H%M%S")
        st.session_state.history[st.session_state.current_chat_id] = {
            "title": "New Conversation",
            "messages": []
        }
        save_history(st.session_state.history)
        st.rerun()

    st.divider()
    
    # List previous chats
    if st.session_state.history:
        for chat_id in sorted(st.session_state.history.keys(), reverse=True):
            chat_data = st.session_state.history[chat_id]
            title = chat_data.get("title", "Untitled")
            if st.button(f"💬 {title[:25]}...", key=chat_id, use_container_width=True):
                st.session_state.current_chat_id = chat_id
                st.rerun()
    else:
        st.info("No chat history yet.")

# ---------------- MAIN CHAT ----------------
st.title("🤖 AI Teaching Assistant")

if st.session_state.current_chat_id is None:
    # Initialize first chat if none exists
    st.session_state.current_chat_id = datetime.now().strftime("%Y%m%d_%H%M%S")
    st.session_state.history[st.session_state.current_chat_id] = {
        "title": "New Conversation",
        "messages": []
    }

current_chat = st.session_state.history[st.session_state.current_chat_id]

# Display messages
for msg in current_chat["messages"]:
    with st.chat_message(msg["role"]):
        st.markdown(msg["content"])

# User Input
user_input = st.chat_input("Ask something about your data...")

if user_input:
    # Set title if it's the first message
    if not current_chat["messages"]:
        current_chat["title"] = user_input[:30]
    
    # Show user message
    current_chat["messages"].append({"role": "user", "content": user_input})
    with st.chat_message("user"):
        st.markdown(user_input)
    
    # Search
    with st.spinner("Searching knowledge base..."):
        context_chunks = search_optimized(user_input, TOP_K)
        context = "\n\n".join(context_chunks)
    
    # Generate Answer
    with st.chat_message("assistant"):
        if not context_chunks:
            answer = "I'm sorry, I couldn't find any relevant information in my knowledge base to answer that."
            st.markdown(answer)
        else:
            prompt = f"""
            You are an expert technical teacher and AI assistant.

            Task: Answer the user's question clearly and accurately.

            If the user asks for MCQs (Multiple Choice Questions):
            - You MUST generate exactly the number of questions they ask for (e.g., if they ask for 25, generate 25).
            - DO NOT just summarize the context. You MUST generate real MCQs.
            - You CAN and SHOULD use your own internal knowledge to generate these questions (for SQL, Java, React, etc.).
            - ALWAYS provide new, unique questions.

            **Formatting Instructions for MCQs:**
            **Q[Number]: [Question Text]**
            A) [Option 1]
            B) [Option 2]
            C) [Option 3]
            D) [Option 4]
            **Answer:** [Correct Option]

            Context from Knowledge Base (Use this if helpful, but DO NOT restrict yourself to it if generating MCQs):
            {context}

            User's Prompt:
            {user_input}

            Answer:
            """
            
            try:
                def stream_generator():
                    # keep_alive keeps the model in memory to prevent cold starts
                    # Increased temperature for more variety, increased num_predict for longer outputs (like 25 MCQs)
                    stream = ollama.chat(
                        model=MODEL_LLM, 
                        messages=[{"role": "user", "content": prompt}], 
                        stream=True,
                        keep_alive="1h",
                        options={"num_predict": 3000, "temperature": 0.7, "num_ctx": 4096}
                    )
                    for chunk in stream:
                        yield chunk["message"]["content"]
                
                # st.write_stream is significantly faster for UI rendering than placeholder.markdown
                full_response = st.write_stream(stream_generator())
                answer = full_response
            except Exception as e:
                st.error(f"Generation Error: {e}")
                answer = "I encountered an error while generating the response."
                st.markdown(answer)
    
    # Save to history
    current_chat["messages"].append({"role": "assistant", "content": answer})
    save_history(st.session_state.history)
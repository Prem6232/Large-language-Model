from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from pydantic import BaseModel
from typing import List, Optional
import json
import asyncio
from datetime import datetime, timedelta
import random
from contextlib import asynccontextmanager

# Background task and lifespan
manager = None

async def update_stats_periodically():
    while True:
        await asyncio.sleep(5)  # Update every 5 seconds
        
        # Update stats (simulate real-time data)
        global dashboard_stats
        dashboard_stats.studyTime += 0.1
        dashboard_stats.weeklyProgress = min(100, dashboard_stats.weeklyProgress + 0.5)
        
        # Broadcast updates to all connected clients
        if manager:
            await manager.broadcast(json.dumps({
                "type": "stats_update",
                "data": dashboard_stats.dict()
            }))

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup
    global manager
    manager = ConnectionManager()
    asyncio.create_task(update_stats_periodically())
    yield
    # Shutdown (cleanup if needed)

# FastAPI app with lifespan
app = FastAPI(
    title="AI Learning Platform API", 
    version="1.0.0",
    lifespan=lifespan
)

# CORS Middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:3001", "http://localhost:3002", "http://localhost:3003"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Data Models
class DashboardStats(BaseModel):
    studySessions: int
    topicsStudied: int
    studyTime: float
    accuracy: float
    weeklyProgress: float
    streak: int

class RecentActivity(BaseModel):
    id: str
    title: str
    time: str
    type: str
    subject: str

class ChatMessage(BaseModel):
    question: str
    session_id: Optional[str] = None

# In-memory storage (in production, use database)
dashboard_stats = DashboardStats(
    studySessions=24,
    topicsStudied=12,
    studyTime=8.5,
    accuracy=78.0,
    weeklyProgress=85.0,
    streak=5
)

recent_activities = [
    {
        "id": "1",
        "title": "Database Normalization Explained",
        "time": "2 hours ago",
        "type": "chat",
        "subject": "Database"
    },
    {
        "id": "2",
        "title": "Java Inheritance Concepts",
        "time": "Yesterday",
        "type": "chat",
        "subject": "Java"
    },
    {
        "id": "3",
        "title": "SQL Join Types Practice",
        "time": "2 days ago",
        "type": "practice",
        "subject": "SQL"
    }
]

# WebSocket connections
class ConnectionManager:
    def __init__(self):
        self.active_connections: List[WebSocket] = []

    async def connect(self, websocket: WebSocket):
        await websocket.accept()
        self.active_connections.append(websocket)

    def disconnect(self, websocket: WebSocket):
        self.active_connections.remove(websocket)

    async def send_personal_message(self, message: str, websocket: WebSocket):
        await websocket.send_text(message)

    async def broadcast(self, message: str):
        for connection in self.active_connections:
            try:
                await connection.send_text(message)
            except WebSocketDisconnect:
                self.disconnect(connection)

manager = ConnectionManager()

# Background task to update stats
async def update_stats_periodically():
    while True:
        await asyncio.sleep(5)  # Update every 5 seconds
        
        # Update stats (simulate real-time data)
        global dashboard_stats
        dashboard_stats.studyTime += 0.1
        dashboard_stats.weeklyProgress = min(100, dashboard_stats.weeklyProgress + 0.5)
        
        # Broadcast updates to all connected clients
        await manager.broadcast(json.dumps({
            "type": "stats_update",
            "data": dashboard_stats.dict()
        }))

# API Routes
@app.get("/")
async def root():
    return {"message": "AI Learning Platform API is running"}

@app.get("/api/dashboard/stats")
async def get_dashboard_stats():
    return dashboard_stats

@app.get("/api/dashboard/activities")
async def get_recent_activities():
    return recent_activities

@app.post("/api/dashboard/activity")
async def add_activity(activity: RecentActivity):
    recent_activities.insert(0, activity.dict())
    
    # Broadcast new activity
    await manager.broadcast(json.dumps({
        "type": "new_activity",
        "data": activity.dict()
    }))
    
    return {"message": "Activity added successfully"}

@app.post("/api/chat")
async def chat_with_ai(message: ChatMessage):
    # Simulate AI response (in production, connect to actual AI)
    responses = [
        "That's a great question! Let me help you understand this concept better.",
        "Based on your learning history, I recommend focusing on the fundamentals first.",
        "I can see you've been studying databases. Would you like to practice some SQL queries?",
        "Great progress! Let's dive deeper into this topic with some practical examples.",
        "I remember you asked about this before. Let's build on your previous knowledge."
    ]
    
    # Simulate processing delay
    await asyncio.sleep(1)
    
    return {
        "answer": random.choice(responses),
        "sources": ["Study Notes", "Practice Questions", "Previous Sessions"],
        "timestamp": datetime.now().isoformat()
    }

@app.websocket("/ws")
async def websocket_endpoint(websocket: WebSocket):
    await manager.connect(websocket)
    try:
        while True:
            data = await websocket.receive_text()
            # Handle incoming WebSocket messages if needed
            await manager.send_personal_message(f"Received: {data}", websocket)
    except WebSocketDisconnect:
        manager.disconnect(websocket)

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000, reload=True)

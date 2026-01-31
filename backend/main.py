import sys
import os

# Hack to remove system python path that contains a conflicting numpy.py
system_python_path = r"C:\Users\subbi\AppData\Local\Programs\Python\Python313"
if system_python_path in sys.path:
    sys.path.remove(system_python_path)

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers import placement, chatbot, mental_health, career, print_system, exam_planner

app = FastAPI(
    title="Smart Campus AI System",
    description="API for Integrated AI-powered Smart Campus System",
    version="1.0.0"
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # For development, allow all. In production, specify frontend URL.
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(placement.router)
app.include_router(chatbot.router)
app.include_router(mental_health.router)
app.include_router(career.router)
app.include_router(print_system.router)
app.include_router(exam_planner.router)

@app.get("/")
async def root():
    return {"message": "Welcome to Smart Campus AI API"}

@app.get("/health")
async def health_check():
    return {"status": "healthy"}

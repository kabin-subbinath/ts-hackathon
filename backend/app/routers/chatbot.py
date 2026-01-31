from fastapi import APIRouter
from pydantic import BaseModel
from typing import List
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
import numpy as np

router = APIRouter(
    prefix="/chatbot",
    tags=["chatbot"],
)

# --- Knowledge Base ---
FAQ_DATA = [
    {
        "question": "When are the semester exams?",
        "answer": "Semester exams are scheduled to start from May 15th. Check the official timetable on the portal."
    },
    {
        "question": "How can I pay my tuition fees?",
        "answer": "You can pay fees online via the Student Portal > Finance section using Credit Card or Net Banking."
    },
    {
        "question": "Where is the library located?",
        "answer": "The central library is located in Block B, near the main auditorium."
    },
    {
        "question": "What are the library timings?",
        "answer": "The library is open from 8:00 AM to 8:00 PM on weekdays and 9:00 AM to 5:00 PM on weekends."
    },
    {
        "question": "How to register for the hackathon?",
        "answer": "Visit the Events page on the campus app and click on 'Annual Hackathon' to register."
    },
    {
        "question": "Who is the HOD of Computer Science?",
        "answer": "Dr. Alan Turing is the current Head of the Computer Science Department."
    },
    {
        "question": "Where can I find the bus schedule?",
        "answer": "Bus schedules are posted at the main gate and available in the Transport section of the app."
    },
    {
        "question": "I feel stressed, who can I talk to?",
        "answer": "We have a dedicated counseling center in Block C. You can also use the Mental Health module in this app for immediate tips."
    }
]

# Prepare the vectorizer
questions = [item["question"] for item in FAQ_DATA]
vectorizer = TfidfVectorizer(stop_words='english')
tfidf_matrix = vectorizer.fit_transform(questions)

class ChatRequest(BaseModel):
    message: str

class ChatResponse(BaseModel):
    response: str
    confidence: float

@router.post("/ask", response_model=ChatResponse)
async def ask_chatbot(request: ChatRequest):
    user_query = request.message
    query_vec = vectorizer.transform([user_query])
    
    similarities = cosine_similarity(query_vec, tfidf_matrix).flatten()
    best_match_index = np.argmax(similarities)
    best_score = similarities[best_match_index]
    
    if best_score > 0.2:  # Threshold
        return ChatResponse(
            response=FAQ_DATA[best_match_index]["answer"],
            confidence=round(float(best_score), 2)
        )
    else:
        return ChatResponse(
            response="I'm sorry, I don't have information about that yet. Please contact the admin office.",
            confidence=round(float(best_score), 2)
        )

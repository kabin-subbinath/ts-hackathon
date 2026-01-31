from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List, Optional
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
import pandas as pd
import numpy as np

router = APIRouter(
    prefix="/placement",
    tags=["placement"],
    responses={404: {"description": "Not found"}},
)

# --- Mock Data ---
# In a real app, this would come from a database
JOBS_DB = [
    {
        "id": 1,
        "title": "Software Engineer Intern",
        "company": "Tech Corp",
        "skills": ["python", "fastapi", "react", "sql"],
        "description": "Build scalable web applications using Python and React.",
        "type": "internship"
    },
    {
        "id": 2,
        "title": "Data Science Intern",
        "company": "DataAI",
        "skills": ["python", "pandas", "scikit-learn", "machine learning"],
        "description": "Analyze large datasets and build predictive models.",
        "type": "internship"
    },
    {
        "id": 3,
        "title": "Frontend Developer",
        "company": "Creative Web",
        "skills": ["javascript", "react", "css", "html"],
        "description": "Create beautiful and responsive user interfaces.",
        "type": "full-time"
    },
    {
        "id": 4,
        "title": "Backend Developer",
        "company": "Server Solutions",
        "skills": ["java", "spring boot", "sql", "aws"],
        "description": "Design and implement robust backend services.",
        "type": "full-time"
    },
    {
        "id": 5,
        "title": "AI Researcher",
        "company": "Future AI",
        "skills": ["python", "pytorch", "tensorflow", "deep learning"],
        "description": "Research and develop state-of-the-art AI models.",
        "type": "full-time"
    }
]

# --- Models ---

class StudentProfile(BaseModel):
    name: str
    skills: List[str]
    interests: List[str]
    gpa: float

class JobRecommendation(BaseModel):
    id: int
    title: str
    company: str
    match_score: float
    missing_skills: List[str]
    type: str

class PlacementResponse(BaseModel):
    recommendations: List[JobRecommendation]
    readiness_score: float
    feedback: str

# --- Logic ---

def calculate_similarity(student_skills: List[str], job_skills: List[str]) -> float:
    # Simple set-based Jaccard similarity for now, or TF-IDF if we had descriptions
    # Let's use a simple overlap ratio for better control in this mock
    if not job_skills:
        return 0.0
    
    intersection = len(set(student_skills) & set(job_skills))
    union = len(set(student_skills) | set(job_skills))
    return intersection / union if union > 0 else 0.0

def get_skill_gap(student_skills: List[str], job_skills: List[str]) -> List[str]:
    return list(set(job_skills) - set(student_skills))

# --- Endpoints ---

@router.post("/recommend", response_model=PlacementResponse)
async def recommend_jobs(student: StudentProfile):
    recommendations = []
    
    # Normalize student skills
    student_skills_lower = [s.lower() for s in student.skills]
    
    for job in JOBS_DB:
        job_skills_lower = [s.lower() for s in job['skills']]
        
        # Calculate match score (0 to 1)
        # Using simple overlap for this prototype
        match_score = calculate_similarity(student_skills_lower, job_skills_lower)
        
        # If using TF-IDF on descriptions, it would be more complex but this is cleaner for structured skills
        
        missing = get_skill_gap(student_skills_lower, job_skills_lower)
        
        if match_score > 0.1: # Filter very low matches
            recommendations.append(JobRecommendation(
                id=job['id'],
                title=job['title'],
                company=job['company'],
                match_score=round(match_score * 100, 2),
                missing_skills=missing,
                type=job['type']
            ))
    
    # Sort by match score
    recommendations.sort(key=lambda x: x.match_score, reverse=True)
    
    # Calculate overall readiness
    avg_score = sum([r.match_score for r in recommendations]) / len(recommendations) if recommendations else 0
    readiness_score = min(100, avg_score * 1.2) # Boost slightly
    
    feedback = "Good start! Focus on acquiring more relevant skills."
    if readiness_score > 80:
        feedback = "You are well-prepared for the market!"
    elif readiness_score > 50:
        feedback = "You have a solid foundation, but consider learning specific technologies for your target roles."
    
    return PlacementResponse(
        recommendations=recommendations,
        readiness_score=round(readiness_score, 2),
        feedback=feedback
    )

@router.get("/jobs")
async def get_all_jobs():
    return JOBS_DB

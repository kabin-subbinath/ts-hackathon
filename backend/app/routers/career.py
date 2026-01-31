from fastapi import APIRouter
from pydantic import BaseModel
from typing import List

router = APIRouter(
    prefix="/career",
    tags=["career"],
)

# --- Mock Data ---
# In a real system, this would be based on alumni data analysis
CAREER_PATHS = {
    "Web Development": {
        "description": "Focus on building web applications using modern frameworks.",
        "growth_rate": "15% (High)",
        "avg_salary": "$80,000 - $120,000",
        "next_steps": ["Learn React/Next.js", "Master Node.js", "Build a Portfolio"],
        "top_companies": ["Google", "Meta", "Amazon", "Startups"]
    },
    "Data Science": {
        "description": "Analyze data to extract insights and build predictive models.",
        "growth_rate": "22% (Very High)",
        "avg_salary": "$90,000 - $140,000",
        "next_steps": ["Master Python/Pandas", "Learn SQL", "Study Machine Learning"],
        "top_companies": ["Netflix", "Uber", "Financial Firms", "Healthcare"]
    },
    "Cybersecurity": {
        "description": "Protect systems and networks from digital attacks.",
        "growth_rate": "30% (Explosive)",
        "avg_salary": "$85,000 - $130,000",
        "next_steps": ["Learn Network Security", "Get CompTIA Security+", "Practice CTFs"],
        "top_companies": ["CrowdStrike", "Palo Alto Networks", "Government Agencies"]
    },
    "Product Management": {
        "description": "Lead product development and strategy.",
        "growth_rate": "10% (Stable)",
        "avg_salary": "$100,000 - $150,000",
        "next_steps": ["Develop Leadership Skills", "Understand UX/UI", "Learn Agile"],
        "top_companies": ["Tech Giants", "SaaS Companies"]
    }
}

class CareerProfileRequest(BaseModel):
    current_skills: List[str]
    interests: List[str]
    dream_role: str

class CareerPathResponse(BaseModel):
    recommended_path: str
    match_percentage: int
    details: dict
    missing_skills: List[str]

# --- Logic ---

@router.post("/analyze", response_model=CareerPathResponse)
async def analyze_career_path(profile: CareerProfileRequest):
    # Simple keyword matching for prototype
    best_path = "Web Development" # Default
    best_score = 0
    
    profile_keywords = set([s.lower() for s in profile.current_skills] + [i.lower() for i in profile.interests] + [profile.dream_role.lower()])
    
    path_keywords = {
        "Web Development": ["html", "css", "javascript", "react", "node", "web", "frontend", "backend", "fullstack"],
        "Data Science": ["python", "pandas", "sql", "data", "statistics", "machine learning", "ai", "analysis"],
        "Cybersecurity": ["security", "network", "linux", "hacking", "encryption", "firewall", "defense"],
        "Product Management": ["leadership", "management", "business", "communication", "product", "strategy"]
    }
    
    for path, keywords in path_keywords.items():
        match_count = sum(1 for k in keywords if k in profile_keywords)
        if match_count > best_score:
            best_score = match_count
            best_path = path
    
    # Calculate match percentage (arbitrary for mock)
    match_percentage = min(95, 40 + (best_score * 10))
    
    # Determine missing skills (mock)
    required_skills = path_keywords[best_path][:3] # Take top 3 as required
    missing = [s for s in required_skills if s not in profile_keywords]
    
    return CareerPathResponse(
        recommended_path=best_path,
        match_percentage=match_percentage,
        details=CAREER_PATHS[best_path],
        missing_skills=missing
    )

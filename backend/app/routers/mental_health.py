from fastapi import APIRouter
from pydantic import BaseModel
from typing import List, Optional
import random

router = APIRouter(
    prefix="/mental-health",
    tags=["mental-health"],
)

# --- Models ---
class StressAssessmentRequest(BaseModel):
    sleep_hours: float
    study_hours: float
    stress_level: int # 1-10
    anxiety_level: int # 1-10
    mood: str # Happy, Neutral, Sad, Stressed, Anxious

class TipResponse(BaseModel):
    category: str
    message: str
    resources: List[str]

# --- Logic ---
# Simple rule-based "AI" for now. In real system, this would be a trained model.
def analyze_wellbeing(data: StressAssessmentRequest) -> TipResponse:
    if data.stress_level >= 8 or data.anxiety_level >= 8:
        return TipResponse(
            category="High Alert",
            message="It seems you are going through a tough time. Please consider talking to a counselor. Remember, your health comes first.",
            resources=["Campus Counselor: Block C, Room 102", "Helpline: 1800-123-4567"]
        )
    elif data.sleep_hours < 6:
        return TipResponse(
            category="Sleep Hygiene",
            message="You might be sleep deprived. Lack of sleep significantly affects mental health and academic performance. Try to get at least 7-8 hours.",
            resources=["Sleep Foundation Tips", "Campus Nap Pods (Library 2nd Floor)"]
        )
    elif data.stress_level >= 5:
        return TipResponse(
            category="Stress Management",
            message="You are experiencing moderate stress. Try taking short breaks using the Pomodoro technique.",
            resources=["Breathing Exercises App", "Campus Yoga Club (Tue/Thu 5PM)"]
        )
    else:
        return TipResponse(
            category="Maintenance",
            message="You are doing great! Keep maintaining a healthy balance between study and life.",
            resources=["Student Activity Center Events"]
        )

TIPS_DB = [
    "Take a 5-minute walk outside to reset your mind.",
    "Practice 4-7-8 breathing: Inhale for 4s, hold for 7s, exhale for 8s.",
    "Drink a glass of water. Dehydration often mimics anxiety.",
    "Write down 3 things you are grateful for today.",
    "Listen to Lo-Fi beats to help you focus without stress."
]

# --- Endpoints ---

@router.post("/assess", response_model=TipResponse)
async def assess_mental_health(data: StressAssessmentRequest):
    return analyze_wellbeing(data)

@router.get("/daily-tip")
async def get_daily_tip():
    return {"tip": random.choice(TIPS_DB)}

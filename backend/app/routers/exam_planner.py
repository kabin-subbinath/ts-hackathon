from fastapi import APIRouter
from pydantic import BaseModel
from typing import List, Dict
from datetime import datetime, timedelta

router = APIRouter(
    prefix="/exam",
    tags=["exam"],
)

# --- Mock Data ---
class ExamSubject(BaseModel):
    name: str
    difficulty: str # Easy, Medium, Hard
    days_until_exam: int

class StudyPlanRequest(BaseModel):
    student_id: str
    subjects: List[ExamSubject]
    available_hours_per_day: int

class StudySession(BaseModel):
    day: str
    subject: str
    duration: str
    focus_topic: str

class ExamStrategyResponse(BaseModel):
    strategy_summary: str
    study_plan: List[StudySession]
    tips: List[str]

# --- Logic ---

@router.post("/generate-plan", response_model=ExamStrategyResponse)
async def generate_study_plan(data: StudyPlanRequest):
    plan = []
    total_days = max([s.days_until_exam for s in data.subjects]) if data.subjects else 7
    
    # Simple Heuristic: Allocate more time to Hard subjects and subjects with upcoming exams
    sorted_subjects = sorted(data.subjects, key=lambda x: (x.days_until_exam, 0 if x.difficulty == 'Hard' else 1))
    
    current_date = datetime.now()
    
    for i in range(total_days):
        day_date = current_date + timedelta(days=i)
        day_name = day_date.strftime("%A, %b %d")
        
        # Determine subject for the day (Round Robin with weighting)
        # For simplicity, pick one subject per day based on urgency
        subject_idx = i % len(sorted_subjects)
        subject = sorted_subjects[subject_idx]
        
        # Determine duration based on difficulty
        hours = data.available_hours_per_day
        if subject.difficulty == "Hard":
            focus = "Deep Dive & Practice Problems"
        elif subject.difficulty == "Medium":
            focus = "Concept Review & Notes"
        else:
            focus = "Quick Revision & Quiz"
            hours = max(1, hours - 1) # Spend less time on easy subjects

        plan.append(StudySession(
            day=day_name,
            subject=subject.name,
            duration=f"{hours} hours",
            focus_topic=focus
        ))

    return ExamStrategyResponse(
        strategy_summary=f"Focus on {sorted_subjects[0].name} first due to proximity and difficulty.",
        study_plan=plan,
        tips=[
            "Use the Pomodoro technique (25 min study, 5 min break).",
            "Review your hardest subjects when your energy is highest.",
            "Sleep at least 7 hours before exam days."
        ]
    )

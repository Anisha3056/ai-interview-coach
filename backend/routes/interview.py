from fastapi import APIRouter, Depends
from sqlalchemy import desc
from models.interview import (
    QuestionRequest,
    EvaluationRequest
)

from services.question_generator import (
    generate_question
)

from services.evaluator import (
    evaluate_answer
)

from database.db import SessionLocal, get_db

from models.interview_sessions import (
    InterviewSession
)

from models.interview_sessions_schema import (
    InterviewSessionRequest
)

from sqlalchemy.orm import Session
from services.auth_service import get_current_user
from models.user import User

router = APIRouter()

@router.post("/question")
async def create_question(
    request: QuestionRequest
):

    result = generate_question(
        request.analysis,
        request.role,
        request.interview_type,
        request.previous_questions
    )

    return result

@router.post("/evaluate")
async def evaluate(
    request: EvaluationRequest
):

    result = evaluate_answer(
        request.question_data,
        request.user_answer
    )

    return result

@router.post("/save")
def save_interview_session(

    request: InterviewSessionRequest,

    current_user: User = Depends(get_current_user),

    db: Session = Depends(get_db)

):

    session = InterviewSession(

        user_id=current_user.id,

        role=request.role,

        interview_type=request.interview_type,

        score=request.score

    )

    db.add(session)
    db.commit()
    db.refresh(session)

    return {
        "message": "Interview saved successfully",
        "session_id": session.id
    }
    
@router.get("/history")
def get_interview_history(

    current_user: User = Depends(get_current_user),

    db: Session = Depends(get_db)

):

    interviews = (
    db.query(InterviewSession)
    .filter(
        InterviewSession.user_id == current_user.id
    )
    .order_by(InterviewSession.created_at.asc())
    .all()
)

    return interviews

@router.get("/progress")
def get_progress(

    current_user: User = Depends(get_current_user),

    db: Session = Depends(get_db)

):

    interviews = (

        db.query(InterviewSession)

        .filter(

            InterviewSession.user_id == current_user.id

        )

        .all()

    )

    if not interviews:

        return {

            "total_interviews": 0,

            "average_score": 0,

            "best_score": 0,

            "latest_score": 0

        }

    scores = [

        interview.score

        for interview in interviews

    ]

    return {

        "total_interviews":

            len(interviews),

        "average_score":

            round(

                sum(scores)

                /

                len(scores),

                2

            ),

        "best_score":

            max(scores),

        "latest_score":

            interviews[-1].score

    }
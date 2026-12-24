from pydantic import BaseModel, Field


class InterviewSessionRequest(BaseModel):

    role: str

    interview_type: str

    score: float = Field(ge=0, le=10)
# 🚀 AI Interview Coach

AI Interview Coach is a full-stack Generative AI-powered application designed to help candidates prepare for technical and behavioral interviews through personalized resume analysis, role recommendations, AI-generated questions, answer evaluation, and performance tracking.

The platform analyzes candidate resumes, identifies suitable career paths, generates context-aware interview questions, evaluates responses, and provides actionable feedback to help users continuously improve their interview readiness.

🔗 **Live Demo:** https://ai-interview-coach-self.vercel.app/

---

## 🎯 Problem Statement

Traditional interview preparation often relies on generic questions and lacks personalization based on an individual's skills, projects, experience, and career goals.

AI Interview Coach addresses this problem by providing:

- Automated resume analysis.
- Personalized job role recommendations.
- Resume-based interview question generation.
- AI-powered answer evaluation and feedback.
- Learning notes highlighting missing concepts.
- Interview history and performance analytics.
- Secure user authentication and individual progress tracking.

---

## ✨ Features

### 📄 1. Resume Analysis

- Upload resumes in PDF format.
- Extract candidate information from uploaded resumes.
- Identify skills, projects, technologies, experience, and education.
- Generate candidate summaries.
- Recommend suitable job roles based on resume content.

### 🎤 2. Personalized Interview Generation

Supports multiple interview formats:

- Project-Based Interviews
- Technical Interviews
- Behavioral Interviews
- System Design Interviews
- DSA Interviews

Questions are dynamically generated based on:

- Resume content and candidate background.
- Selected job role.
- Selected interview type.
- Previously generated questions.

### 🚫 3. Intelligent Question Diversity

The question generation workflow considers previously generated questions to reduce repetition and improve interview coverage.

It aims to avoid:

- Repeated questions.
- Repeated interview topics.
- Repeated interview styles.

This encourages broader assessment of a candidate's skills, projects, and technical understanding.

### 🧠 4. AI-Powered Answer Evaluation

Evaluates candidate responses based on:

- Technical correctness.
- Completeness.
- Communication clarity.
- Conceptual understanding.

Provides:

- Numerical score out of 10.
- Identified strengths.
- Missing concepts and important points.
- Detailed AI-generated feedback.

### 📝 5. Learning Notes

Helps candidates retain and revise important interview concepts.

Users can:

- Save interview learnings.
- Add missing concepts to their notes.
- Download notes as text files.
- Build personalized interview revision material.

### 🔐 6. User Authentication

- User registration and login.
- JWT-based authentication.
- Password hashing for secure credential storage.
- Protected application routes.
- Authenticated API requests.
- Automatic handling of invalid or expired authentication tokens.

### 📊 7. Analytics Dashboard

Provides an overview of interview preparation progress.

Includes:

- Total interviews completed.
- Average interview score.
- Best performance score.
- Latest interview score.
- Visual performance trend using interactive charts.
- Historical interview records.

### 📚 8. Interview History

- Stores completed interview sessions.
- Associates interview records with authenticated users.
- Tracks interview roles, types, and scores.
- Retrieves individual interview history from PostgreSQL.

### 🎨 9. User Interface

- Modern dark and light themes.
- Responsive interface.
- Interactive role selection cards.
- Structured interview preparation workflow.
- Dedicated dashboard and practice experience.

---

## 🏗️ System Architecture

### Core Interview Workflow

```text
             Resume Upload
                   |
                   v
              Resume Parser
                   |
                   v
             Resume Analyzer
                   |
                   v
          Role Recommendation
                   |
                   v
       Personalized Question Generator
                   |
                   v
           Candidate Answer
                   |
                   v
             Answer Evaluator
                   |
                   v
        Strengths + Missing Points
                   |
                   v
              Learning Notes
```

### Application Architecture

```text
                React Frontend
                      |
                      v
                Axios API Client
                      |
                      v
               FastAPI Backend
                      |
          +-----------+-----------+
          |           |           |
          v           v           v
      Auth APIs   Resume APIs  Interview APIs
          |           |           |
          v           v           v
       JWT Auth   Gemini API   Gemini API
                      |
                      v
                PostgreSQL
                      |
                      v
                 SQLAlchemy
                      |
                      v
           User & Interview Records
```

---

## ⚙️ Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Vite, JavaScript, CSS |
| API Communication | Axios, REST APIs |
| Backend | Python, FastAPI |
| Generative AI | Google Gemini API |
| Database | PostgreSQL |
| ORM | SQLAlchemy |
| Authentication | JWT, python-jose |
| Password Security | Passlib, PBKDF2-SHA256 |
| Deployment | Vercel, Render |
| Version Control | Git, GitHub |

---

## 📂 Project Structure

```text
AI-INTERVIEW-COACH/
│
├── backend/
│   ├── database/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── testing/
│   ├── main.py
│   └── requirements.txt
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   └── services/
│   ├── package.json
│   └── vite.config.js
│
├── docs/
├── prototype/
└── README.md
```

---

## 🧠 AI Components

### Resume Analyzer

Extracts and analyzes:

- Skills and technologies.
- Projects.
- Experience.
- Education.

Generates:

- Candidate summary.
- Recommended job roles.

### Question Generator

Generates personalized interview questions using:

- Resume analysis.
- Selected role.
- Interview type.
- Previous question context.

### Answer Evaluator

Evaluates candidate responses and identifies:

- Technical strengths.
- Missing concepts.
- Answer completeness.
- Conceptual understanding.
- Communication quality.

Example evaluation response:

```json
{
  "score": 7,
  "strengths": [],
  "missing_points": [],
  "feedback": ""
}
```

---

## 🔐 Authentication & Database Design

The application uses JWT-based authentication to secure user-specific operations.

**Authentication workflow:**

1. Users register with their credentials.
2. Passwords are hashed before database storage.
3. Users log in using their registered credentials.
4. The backend generates a JWT access token.
5. The frontend stores the token and attaches it to authenticated API requests.
6. Protected backend endpoints validate the token before processing user-specific requests.

**Database integration:**

PostgreSQL is integrated using SQLAlchemy ORM to manage:

- User records.
- Interview session records.
- User-specific interview history.
- Performance scores.

---

## 📊 Analytics & Performance Tracking

The dashboard retrieves interview records associated with the authenticated user and calculates:

- Total completed interviews.
- Average score.
- Best score.
- Latest score.

A performance trend chart visualizes interview scores across completed sessions, helping users monitor their preparation progress.

---

## 🚀 Deployment

The application is deployed using separate frontend and backend hosting services.

| Component | Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| Database | PostgreSQL |

**Production URLs:**

- Frontend: https://ai-interview-coach-self.vercel.app/
- Backend: https://ai-interview-coach-ccn5.onrender.com/

The frontend communicates with the deployed FastAPI backend through environment-based API configuration.

CORS middleware is configured to allow requests from the production frontend domain.

---

## 💻 Local Installation

### 1. Clone Repository

```bash
git clone https://github.com/Anisha3056/ai-interview-coach.git

cd ai-interview-coach
```

### 2. Backend Setup

```bash
cd backend

python -m venv venv

venv\Scripts\activate

pip install -r requirements.txt
```

Create a `.env` file inside the backend directory:

```env
GEMINI_API_KEY=YOUR_GEMINI_API_KEY
DATABASE_URL=YOUR_POSTGRESQL_CONNECTION_STRING
```

Start the FastAPI server:

```bash
uvicorn main:app --reload
```

Backend runs at:

```text
http://localhost:8000
```

API documentation:

```text
http://localhost:8000/docs
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend

npm install
```

Create a `.env` file inside the frontend directory:

```env
VITE_API_BASE_URL=http://127.0.0.1:8000
```

Start the development server:

```bash
npm run dev
```

Frontend runs at:

```text
http://localhost:5173
```

**Note:** Configure your PostgreSQL database and ensure the backend environment variables are set before starting the application. Never commit actual API keys, database credentials, or secret tokens to GitHub.

---

## 🔮 Future Improvements

- Job Description-based skill gap analysis.
- Personalized AI learning roadmaps.
- Voice-based mock interviews.
- Video interview simulation.
- Adaptive interview difficulty.
- Semantic question retrieval and deduplication.
- Company-specific interview preparation.
- Detailed interview reports and PDF exports.
- Advanced evaluation benchmarking and analytics.

---

## 🎓 Learning Outcomes

This project provided practical experience in:

- Full-Stack Application Development.
- RESTful API Design using FastAPI.
- React Development and State Management.
- Generative AI Integration.
- Prompt Engineering.
- Resume Parsing and Information Extraction.
- AI-Based Answer Evaluation.
- JWT Authentication and Password Security.
- PostgreSQL Database Integration.
- SQLAlchemy ORM.
- Frontend-Backend Integration.
- Environment Configuration and CORS.
- Cloud Deployment using Vercel and Render.

---

## 👩‍💻 Author

**Anisha Tenali**

B.Tech – Computer Science and Engineering

Interested in Machine Learning, Data Science, NLP, Generative AI, Recommendation Systems, and AI-powered applications.

**GitHub:** https://github.com/Anisha3056

**Project Repository:** https://github.com/Anisha3056/ai-interview-coach

**Live Application:** https://ai-interview-coach-self.vercel.app/
# 🤖 AI Counsellor — Study Abroad Decision Platform 


AI Counsellor is a guided, stage-based platform designed to help students make confident and informed study-abroad decisions.


Unlike generic university listing platforms or simple chatbots, AI Counsellor works as a structured decision and execution system.  
It deeply understands a student’s academic profile, goals, budget, and readiness, and then guides them step-by-step from onboarding to university locking and application preparation.


This project is a functional prototype built to demonstrate an end-to-end guided flow.


---


## 🎯 Key Features


### ✅ Stage-Based Guided Journey
The platform follows a strict flow where each step unlocks the next:


1. Landing Page  
2. Signup / Login  
3. Mandatory Onboarding  
4. Dashboard with Stage Indicators  
5. AI Counsellor Interaction  
6. University Discovery & Shortlisting  
7. University Locking (Commitment Stage)  
8. Application Guidance + To-Do Tracker  


---


### 🧠 Structured Onboarding (Mandatory)
Students must complete onboarding before accessing AI features.


Collected information includes:


- Academic background  
- Intended degree & field  
- Target intake year  
- Country preferences  
- Budget range & funding plan  
- Exam readiness (IELTS/GRE/GMAT)  
- SOP preparation status  


---


### 🤖 AI Counsellor (Core Feature)
The AI Counsellor acts as a persistent agent that:


- Understands the student profile and current stage  
- Explains strengths and gaps  
- Recommends universities as:
  - Dream
  - Target
  - Safe
- Explains why a university fits or is risky  
- Takes actions such as:
  - Shortlisting universities  
  - Locking universities  
  - Creating and updating tasks  
└── README.md
⚙️ Setup Instructions


1️⃣ Clone the Repository

git clone 
cd ai-counsellor


2️⃣ Frontend Setup

cd frontend

npm install

npm run dev

Frontend will run at:

http://localhost:5173

3️⃣ Backend Setup

cd backend

npm install

npm start

Backend will run at:

http://localhost:5000

4️⃣ PostgreSQL Database Setup

Create a database:

CREATE DATABASE ai_counsellor

Update .env file in backend:

DB_HOST=localhost

DB_USER=postgres

DB_PASSWORD=yourpassword

DB_NAME=ai_counsellor

AI_API_KEY=your_api_key

👨‍💻 Built as a Functional Assignment Prototype

This is not a production system, but a working end-to-end prototype focused on clarity, logic, and decision guidance.

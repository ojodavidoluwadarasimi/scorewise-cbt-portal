
<div align="center">

# SCOREWISE

### Prepare Smarter. Practise Better. Perform With Confidence.

**A CBT Practice Platform for JAMB UTME and Post UTME Candidates**

<p>
  <a href="https://scorewise-cbt-portal.vercel.app/">
    <img src="https://img.shields.io/badge/LIVE%20PLATFORM-Visit%20ScoreWise-16A34A?style=for-the-badge&logo=vercel&logoColor=white" alt="Visit ScoreWise">
  </a>
  
  <img src="https://img.shields.io/badge/STATUS-Active-16A34A?style=for-the-badge" alt="Project Status">
  
  <img src="https://img.shields.io/badge/EXAM-JAMB%20%7C%20Post%20UTME-2563EB?style=for-the-badge" alt="Exam Preparation">
</p>

</div>

---

## About ScoreWise

**ScoreWise** is an interactive Computer-Based Test (CBT) practice platform designed to help students prepare effectively for JAMB UTME and POST UTME examinations.

It combines structured lessons, challenging examination-style questions, detailed answer explanations, generated question variations and realistic mock examinations in one learning environment.

The platform is designed to go beyond ordinary question practice. It helps students understand why an answer is correct, recognise common examination traps, identify weak areas and improve their performance through consistent practice.

**Live Platform:** https://scorewise-cbt-portal.vercel.app/

> ScoreWise is an independent educational platform. It is not affiliated with, operated by or endorsed by JAMB or any university. Its questions are original practice materials, not official past examination questions. Always confirm examination information through official sources.

---

## Core Features

### 1. Realistic CBT Examination Experience

- Examination interface inspired by the JAMB CBT experience.
- Candidate information and examination timer.
- Interactive question navigation palette.
- Subject tabs and question navigation.
- Question flagging for later review.
- On-screen calculator.
- Examination submission and scoring.
- Keyboard shortcuts for faster navigation.

### 2. Intelligent Question System

- Questions with multiple wording variations.
- Dynamically generated calculation questions with fresh values.
- Challenging statement-based questions involving I, II and III.
- Negative questions such as "Which of the following is NOT?"
- Distractors based on common student mistakes.
- Detailed explanations and step-by-step solutions.
- Explanations of common examination traps.

### 3. Structured Learning

- Subject-based learning resources.
- Topic-specific lessons and explanations.
- Worked examples.
- Quick examination tips.
- Short revision materials.

### 4. Study Assistance

- Upload or paste study notes.
- Extract important terms and definitions.
- Generate draft practice questions from study materials.
- Request explanations of specific topics.
- Access ScoreWise lesson content and supplementary research resources.

### 5. Performance Tracking

- Examination scores and performance summaries.
- Results displayed using the examination scoring format.
- Subject-based performance breakdown.
- Topic progress tracking.
- Mistakes notebook for reviewing incorrect answers.
- Persistent student progress where supported by browser storage.

### 6. User Experience

- Responsive design for mobile phones, tablets and computers.
- Light and dark themes.
- Smooth theme transitions.
- Mobile navigation menu.
- Clean examination interface.
- Proper mathematical formatting and superscripts.

---

## Supported Subjects

ScoreWise currently provides practice materials across 13 subjects.

| No. | Subject |
|---|---|
| 01 | English Language |
| 02 | Mathematics |
| 03 | Physics |
| 04 | Chemistry |
| 05 | Biology |
| 06 | Economics |
| 07 | Government |
| 08 | Geography |
| 09 | History |
| 10 | Literature in English |
| 11 | Commerce |
| 12 | Agricultural Science |
| 13 | Accounting |

---

## Technology Stack

ScoreWise combines frontend development, backend engineering, database services and cloud deployment.

### Programming Languages

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)
![SQL](https://img.shields.io/badge/SQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)

### Frontend Development

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

- Responsive interface development.
- Client-side application logic.
- Hash-based navigation.
- Browser storage and state management.

### Backend Development

![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white)
![REST API](https://img.shields.io/badge/REST_API-005571?style=for-the-badge&logo=fastapi&logoColor=white)

- Python backend services.
- FastAPI application.
- REST API integration.

### Database & Authentication

![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)

- Supabase authentication.
- PostgreSQL database services.
- Persistent user account management.

### Deployment & Infrastructure

![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)
![Render](https://img.shields.io/badge/Render-46E3B7?style=for-the-badge&logo=render&logoColor=black)
![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)
![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white)

| Service | Responsibility |
|---|---|
| Vercel | Frontend hosting and deployment |
| Render | Python backend hosting |
| Supabase | Authentication and database services |
| GitHub | Source code management and version control |

---

## Application Architecture

ScoreWise uses a frontend and backend architecture.

```text
                  SCOREWISE PLATFORM
                          |
             +------------+------------+
             |                         |
       FRONTEND                    BACKEND
             |                         |
      HTML / CSS / JS              Python
             |                         |
      CBT Interface                 FastAPI
             |                         |
      Application Logic            REST APIs
             |                         |
             +------------+------------+
                          |
                    SUPABASE
                          |
                +---------+---------+
                |                   |
           Authentication       PostgreSQL
                |                   |
                +---------+---------+
                          |
                   CLOUD SERVICES
                          |
                  +-------+-------+
                  |               |
                Vercel          Render
               Frontend         Backend
```

---

## Project Structure

The frontend repository is organised around the following structure:

```text
ScoreWise/
│
├── index.html
│
├── css/
│   └── style.css
│
├── js/
│   ├── util.js
│   ├── engine.js
│   ├── app.js
│   ├── study.js
│   ├── auth.js
│   ├── track.js
│   ├── profile.js
│   └── enhance.js
│
├── data/
│   ├── courses.js
│   ├── subjects.js
│   │
│   ├── subjects/
│   │   └── [subject lesson files]
│   │
│   └── questions/
│       └── [subject question banks]
│
├── assets/
│   └── images/
│
├── validate.js
│
└── README.md
```

**Note:** The structure above describes the frontend application files. The Python/FastAPI backend is deployed separately on Render.

### Key Components

| File | Responsibility |
|---|---|
| `index.html` | Main application shell and page structure |
| `css/style.css` | Styling, themes, responsive layout and CBT interface |
| `js/util.js` | Utility functions, text formatting and storage helpers |
| `js/engine.js` | Examination engine, question generation and scoring |
| `js/app.js` | Application pages and hash-based routing |
| `js/study.js` | Study assistance and learning resources |
| `js/auth.js` | Supabase authentication and sessions |
| `data/courses.js` | Course and subject configuration |
| `data/subjects.js` | Subject metadata and examination settings |
| `data/subjects/` | Subject lessons and topic explanations |
| `data/questions/` | Subject-specific question banks |
| `validate.js` | Question bank validation |

---

## Getting Started

### Prerequisites

- A modern web browser.
- Node.js and npm (for local development and validation).
- Git for version control.

### Run Locally

Clone the repository:

```bash
git clone https://github.com/ojodavidoluwadarasimi/scorewise-cbt-portal.git
```

Navigate into the project:

```bash
cd scorewise-cbt-portal
```

Start a local development server:

```bash
npx serve .
```

Open the local URL displayed in your terminal.

You can also open `index.html` directly in a browser for basic frontend testing.

---

## Working With Question Banks

ScoreWise question banks are stored in:

```text
data/questions/<subject>.js
```

Questions are organised by topic ID and support multiple question formats.

### 1. Static Questions

```javascript
{
  q: "Evaluate 27^(−2/3).",
  options: ["1/9", "9", "−9", "1/6"],
  answer: 0,
  explanation: "Detailed explanation goes here.",
  steps: ["First step", "Second step"],
  trap: "Explain the common mistake."
}
```

### 2. Questions With Variations

```javascript
{
  q: "Original question...",
  options: ["Option A", "Option B", "Option C", "Option D"],
  answer: 0,
  explanation: "Explanation...",

  variants: [
    {
      q: "Alternative wording...",
      options: ["Option A", "Option B", "Option C", "Option D"],
      answer: 0,
      explanation: "Explanation..."
    }
  ]
}
```

### 3. Dynamically Generated Questions

```javascript
{
  gen: function (R, S) {
    /*
      Return an object containing:

      {
        q,
        correct,
        wrong: [option1, option2, option3],
        explanation,
        steps,
        trap
      }
    */
  }
}
```

### Additional Question Configuration

For questions intended for a particular level, use the supported level metadata.

```javascript
level: "uni"
```

Write mathematical powers using a caret:

```javascript
2^(x + 1)
```

The application formats supported powers as superscripts.

To replace existing questions within a subject bank, use:

```javascript
Q._replace = true;
```

Follow the existing question-bank architecture when making changes.

---

## Content Validation

Always validate question banks after editing or expanding questions.

Run validation for all subjects:

```bash
node validate.js
```

Run a sampled validation for Mathematics:

```bash
node validate.js mathematics --sample
```

The validation process checks:

- Question structure.
- Option counts.
- Duplicate options.
- Answer keys.
- Question formatting rules.
- Generated question samples.

Every new question should be checked for correctness, clarity, syllabus alignment and explanation quality before publishing.

---

## Deployment

ScoreWise uses separate deployment services for its frontend and backend.

### Frontend — Vercel

The frontend is deployed on Vercel.

Live platform:

https://scorewise-cbt-portal.vercel.app/

The frontend is served as static files. No frontend build command is required.

### Backend — Render

The Python/FastAPI backend is hosted on Render.

Backend environment variables and deployment configuration should be maintained securely.

### Database & Authentication — Supabase

Supabase provides authentication and PostgreSQL database services.

Never expose private service-role keys or backend secrets in frontend code or public repositories.

---

## Roadmap

ScoreWise is an evolving educational technology project. Planned improvements include:

- Expanding question banks across all supported subjects.
- Improving syllabus coverage and question quality.
- More detailed examination performance analytics.
- Enhanced explanations and worked solutions.
- Additional study and revision tools.
- Improved student progress tracking.
- Further development of the AI Tutor.
- Better accessibility and mobile experience.
- Additional examination preparation resources.

---

## Project Goals

ScoreWise aims to make examination preparation more structured, interactive and accessible.

The long-term goal is to develop a learning platform where students can practise, understand their mistakes, measure their progress and prepare more effectively for important examinations.

---

## Author

**Ojo David Oluwadarasimi**

Aspiring AI Software Engineer | Aspiring System Engineer | Aspiring Quant Developer

<p>
  <a href="https://github.com/ojodavidoluwadarasimi">
    <img src="https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub">
  </a>
  <a href="https://www.linkedin.com/in/ojodavidoluwadarasimi">
    <img src="https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn">
  </a>
  <a href="https://ojodavidoluwadarasimi.netlify.app/">
    <img src="https://img.shields.io/badge/Portfolio-000000?style=for-the-badge&logo=netlify&logoColor=white" alt="Portfolio">
  </a>
</p>

---

<div align="center">

**Built with curiosity, engineering and a commitment to better learning.**

[Visit ScoreWise](https://scorewise-cbt-portal.vercel.app/)

</div>

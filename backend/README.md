
# ScoreWise Backend

FastAPI backend for the ScoreWise CBT Portal.

## Technologies

- Python
- FastAPI
- Supabase Authentication
- Supabase PostgreSQL
- Supabase Row Level Security
- Render

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | / | API information |
| GET | /health | Health check |
| GET | /api/exams/active | Retrieve unfinished exam |
| PUT | /api/exams/{attempt_id} | Save or update an exam |
| GET | /api/exams/history | Retrieve completed exams |

## Environment Variables

- SUPABASE_URL
- SUPABASE_ANON_KEY
- FRONTEND_ORIGINS

Never put a database password or Supabase service-role key in frontend code.

## Deployment

Deploy the backend using Render.

Build command:

pip install -r requirements.txt

Start command:

uvicorn app.main:app --host 0.0.0.0 --port $PORT

# Expense Ledger — AI-Powered Expense Tracker

A full-stack, multi-user expense tracking application with a natural-language
Q&A assistant built on Retrieval-Augmented Generation (RAG). Users can log
expenses, view spending analytics, and ask plain-English questions about
their own spending — answered by an LLM grounded strictly in their own
transaction data.

## Features

- **Multi-user auth** — token-based registration/login; every user's expenses,
  analytics, and RAG answers are fully isolated from other users.
- **Expense tracking** — add, view, and categorize expenses through a React UI
  (no admin panel required).
- **RAG-based Q&A** — ask questions like *"how much did I spend on food?"* and
  get answers grounded in your actual expense records, powered by LangChain +
  ChromaDB + Groq (Llama 3.1).
- **Analytics dashboard** — spend by category, monthly trend, and top
  merchants, visualized with Recharts.
- **Auto-embedding** — new expenses are embedded into the vector store
  immediately on creation, no manual re-indexing needed.

## Tech stack

**Backend:** Django, Django REST Framework, SQLite, LangChain, ChromaDB,
HuggingFace Embeddings (`all-MiniLM-L6-v2`), Groq API (Llama 3.1)
**Frontend:** React (Vite), Recharts, lucide-react

## Project structure

```
├── etrack/          # Django project settings
├── accounts/        # registration & token login
├── expenses/         # expense model, CRUD API
├── rag/               # embedding pipeline + RAG Q&A endpoint
├── insights/           # aggregation-based analytics endpoint
└── frontend/            # React app
```

## Setup

### Backend

```bash
python -m venv venv
venv\Scripts\activate        # Windows
# source venv/bin/activate   # macOS/Linux

pip install -r requirements.txt
```

Create a `.env` file in the project root (see `.env.example`):

```
GROQ_API_KEY=your_key_here
```

Get a free key at [console.groq.com](https://console.groq.com).

```bash
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`.

### Seeding data for RAG

RAG needs at least one expense to answer questions meaningfully. Add expenses
through the app UI (they auto-embed), or backfill existing data with:

```bash
python manage.py ingest_expenses
```

## API endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/register/` | Create an account |
| POST | `/api/login/` | Get an auth token |
| GET/POST | `/api/expenses/` | List / create expenses |
| GET | `/api/insights/` | Category, monthly, and merchant aggregates |
| POST | `/api/ask-expenses/` | Ask a natural-language question about your expenses |

## Known limitations

- Retrieval uses `k=10` — very large expense histories (100+ entries) may need
  a higher `k` for fully accurate aggregate answers.
- No income tracking or budgets yet — expense-only.
- SQLite is used for simplicity; not intended for production deployment as-is.
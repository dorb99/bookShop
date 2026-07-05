# Book Shop — Full-Stack Student Template

A minimal monorepo for learning **React + Axios** on the frontend and **FastAPI** on the backend. Students build a small book shop catalog: the template runs out of the box, then they implement create, update, and delete.

---

## What is this project?

| Part | Tech | Port | Role |
|------|------|------|------|
| `backend/` | FastAPI + Pydantic | 8000 | REST API, book data, Swagger docs |
| `frontend/` | Vite + React + Axios | 5173 | UI that calls the API |

**Already working:** health check, `GET /api/books`, 3 seeded sample books, **Bring Books** button.

**Student TODOs:** `POST` / `PUT` / `DELETE` routes, `BookForm` submit, edit/delete in `BookCard`, optional SQLite upgrade.

---

## Get the code

If this repo is on GitHub:

```bash
git clone <your-repo-url>
cd book-shop-template
```

Or download/unzip the folder. Then follow **First-time setup** below.

---

## Project structure

```
book-shop-template/
├── .env.example          # All env vars (backend + frontend) — copy to .env if needed
├── .gitignore
├── README.md
├── backend/
│   ├── main.py           # FastAPI app, CORS, health route
│   ├── requirements.txt
│   ├── routers/
│   │   └── books.py      # Book API routes (GET done; rest are stubs)
│   ├── models/
│   │   └── book.py       # Pydantic: BookCreate, BookUpdate, BookResponse
│   └── store/
│       ├── memory.py     # In-memory store (default, 3 sample books)
│       └── sqlite.py     # Optional upgrade (stubs for students)
└── frontend/
    ├── package.json
    ├── vite.config.js    # Dev server; reads root .env for VITE_* vars
    └── src/
        ├── api/
        │   └── client.js # Axios instance + teaching examples (read this!)
        ├── components/
        │   ├── BookList.jsx
        │   ├── BookCard.jsx
        │   └── BookForm.jsx
        ├── pages/
        │   └── Home.jsx
        ├── App.jsx
        └── main.jsx
```

---

## Environment variables (one file)

Both apps read from a **single `.env` in the project root** (next to this README).

| Variable | Used by | Default | Purpose |
|----------|---------|---------|---------|
| `PORT` | Backend (docs) | `8000` | Backend port when running uvicorn |
| `CORS_ORIGIN` | Backend | `http://localhost:5173` | Allowed frontend origin |
| `VITE_API_URL` | Frontend | `http://localhost:8000/api` | Axios base URL |

**Defaults work without any `.env` file.** To customize:

```bash
# macOS / Linux
cp .env.example .env

# Windows (PowerShell)
copy .env.example .env
```

Edit `.env` only if you change ports or URLs. Never commit `.env` (it is in `.gitignore`).

---

## First-time setup

### Backend

```bash
cd backend
python -m venv .venv
```

**Windows (PowerShell):**

```powershell
pip install -r requirements.txt
```

Either activate the venv, or call uvicorn directly:

```powershell
# Option A — one line (no activation)
.\.venv\Scripts\uvicorn main:app --reload --port 8000

# Option B — two lines
.\.venv\Scripts\Activate.ps1
uvicorn main:app --reload --port 8000
```

**macOS / Linux:**

```bash
source .venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

- Swagger UI: http://localhost:8000/docs
- Health: http://localhost:8000/api/health

### Frontend

Open a **second terminal**:

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173

1. You should see **“API is running (status: ok)”**
2. Click **Bring Books** — 3 sample books appear

---

## How frontend talks to backend

```mermaid
flowchart LR
  subgraph frontend [Frontend]
    UI[ReactComponents]
    Axios[client.js]
  end
  subgraph backend [Backend]
    Routes[booksRouter]
    Store[memoryStore]
  end
  UI --> Axios
  Axios -->|"HTTP /api/*"| Routes
  Routes --> Store
```

1. React components import `api` from `frontend/src/api/client.js`
2. Axios sends HTTP requests to the FastAPI backend
3. Routes in `backend/routers/books.py` call functions in `backend/store/memory.py`
4. JSON responses come back; use `response.data` in React

**Axios cheat sheet:** open [`frontend/src/api/client.js`](frontend/src/api/client.js). It contains commented examples for GET, POST, PUT, DELETE, and error handling. Copy those patterns into your components.

The API base URL comes from `VITE_API_URL` in the root `.env` (or the default in `client.js`). CORS is handled by the backend.

---

## API contract

| Method | Path | Body | Response | Status |
|--------|------|------|----------|--------|
| GET | `/api/health` | — | `{ "status": "ok" }` | 200 |
| GET | `/api/books` | — | `BookResponse[]` | 200 |
| GET | `/api/books/{id}` | — | `BookResponse` | 200 / 404 |
| POST | `/api/books` | `BookCreate` | `BookResponse` | 201 |
| PUT | `/api/books/{id}` | `BookUpdate` | `BookResponse` | 200 / 404 |
| DELETE | `/api/books/{id}` | — | (empty) | 204 / 404 |

### Book models (Pydantic)

| Model | When | Fields |
|-------|------|--------|
| `BookCreate` | POST body | `title`, `author`, `price`, `in_stock` |
| `BookUpdate` | PUT body | same fields, all optional |
| `BookResponse` | API response | `id` + all book fields |

Example response:

```json
{
  "id": 1,
  "title": "The Great Gatsby",
  "author": "F. Scott Fitzgerald",
  "price": 12.99,
  "in_stock": true
}
```

Errors: `{ "detail": "..." }` (FastAPI default).

---

## Student assignments

### Step 1 — Run both apps

Start backend and frontend. Confirm health check, then click **Bring Books**.

**Checkpoint:** 3 seeded books display.

### Step 2 — Backend: create a book

1. Open `backend/routers/books.py`
2. Implement `POST /api/books` using `store.create_book()`
3. Test in Swagger at http://localhost:8000/docs

**Checkpoint:** `POST /api/books` returns `201` with the new book.

### Step 3 — Frontend: add a book

1. Open `frontend/src/components/BookForm.jsx`
2. Import `api` from `../api/client.js`
3. On submit: `await api.post('/books', payload)` then call `onCreated()`

See patterns in `client.js`.

**Checkpoint:** New book appears after **Bring Books** (or auto-refresh via `onCreated`).

### Step 4 — Update and delete

1. Implement `PUT` and `DELETE` in `backend/routers/books.py`
2. Add Edit / Delete in `BookCard.jsx` using `api.put` and `api.delete`

**Checkpoint:** Full CRUD works end-to-end.

### Step 5 — Stretch goals

- Search / filter by title or author
- Shopping cart (client state or new API routes)
- React Router for a book detail page
- Implement `backend/store/sqlite.py` and swap the store import
- Better loading and error UI

---

## Optional: SQLite persistence

By default, books live in **memory** (`backend/store/memory.py`) with 3 sample books. Data resets when the server restarts.

To upgrade:

1. Implement the `# TODO` functions in `backend/store/sqlite.py`
2. In `backend/routers/books.py`, swap the import:

   ```python
   # from store import memory as store
   from store import sqlite as store
   ```

3. In `backend/main.py`, call `init_db()` on startup:

   ```python
   from store.sqlite import init_db

   @app.on_event("startup")
   def on_startup():
       init_db()
   ```

4. Restart the server. Data persists in `backend/books.db`.

---

## Troubleshooting

| Problem | Fix |
|---------|-----|
| CORS error | Backend `CORS_ORIGIN` must match frontend URL (default `http://localhost:5173`) |
| “Could not reach the API” | Start backend before frontend; check port 8000 |
| `501 Not Implemented` on POST/PUT/DELETE | Expected until you implement those routes |
| `Module not found` (Python) | Run `uvicorn` from the `backend/` folder |
| Env changes not applied | Restart both servers after editing root `.env` |

---

## Tech stack

- **Backend:** FastAPI, Pydantic v2, uvicorn, python-dotenv
- **Frontend:** Vite 6, React 18, Axios

**Not included (by design):** auth, React Router, Redux/React Query, Docker, tests, TypeScript, production deployment.

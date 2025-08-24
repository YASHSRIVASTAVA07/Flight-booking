
# Flight Booking System (FastAPI + React)

## Run Backend
```
cd backend
python -m venv .venv && source .venv/bin/activate  # Windows: .venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```
Backend runs at http://127.0.0.1:8000

Admin seed user: admin@example.com / admin123 (created on first start).

## Run Frontend
```
cd frontend
npm i
npm run dev
```
Frontend runs at http://127.0.0.1:5173

## Flow
1) Register or login.
2) Search flights (DEL->BOM seeded examples for tomorrow).
3) Open a result, choose passengers, Book.
4) See My Bookings and open Ticket (HTML).
5) Admin can create/update flights via /admin page (use admin account).


from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .database import Base, engine, SessionLocal
from . import models
from .routers import auth as auth_router, flights as flights_router, bookings as bookings_router, admin as admin_router
from datetime import datetime, timedelta

app = FastAPI(title="Flight Booking API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

Base.metadata.create_all(bind=engine)

@app.on_event("startup")
def seed():
    db = SessionLocal()
    # Seed an admin and some flights if empty
    if not db.query(models.User).first():
        from .auth import get_password_hash
        admin = models.User(name="Admin", email="admin@example.com", password_hash=get_password_hash("admin123"), is_admin=True)
        db.add(admin)
    if not db.query(models.Flight).first():
        now = datetime.utcnow()
        samples = [
            models.Flight(flight_no="AI101", origin="DEL", destination="BOM", depart_at=now + timedelta(days=1, hours=3), arrive_at=now + timedelta(days=1, hours=5), price=5999.0, seats_total=150, seats_available=150),
            models.Flight(flight_no="6E202", origin="DEL", destination="BLR", depart_at=now + timedelta(days=1, hours=2), arrive_at=now + timedelta(days=1, hours=4), price=4999.0, seats_total=180, seats_available=180),
            models.Flight(flight_no="UK303", origin="BOM", destination="DEL", depart_at=now + timedelta(days=1, hours=1), arrive_at=now + timedelta(days=1, hours=3), price=5599.0, seats_total=160, seats_available=160),
        ]
        db.add_all(samples)
    db.commit(); db.close()

app.include_router(auth_router.router)
app.include_router(flights_router.router)
app.include_router(bookings_router.router)
app.include_router(admin_router.router)

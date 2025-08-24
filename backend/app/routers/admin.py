
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from fastapi.security import OAuth2PasswordBearer
from ..database import get_db
from .. import models, schemas
from ..auth import decode_token

router = APIRouter(prefix="/admin", tags=["admin"])
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/auth/login")

def get_current_admin(token: str = Depends(oauth2_scheme), db: Session = Depends(get_db)):
    payload = decode_token(token)
    if not payload or not payload.get("is_admin"):
        raise HTTPException(status_code=403, detail="Admin only")
    user = db.get(models.User, int(payload.get("sub")))
    if not user:
        raise HTTPException(status_code=401, detail="User not found")
    return user

@router.post("/flights", response_model=schemas.FlightOut)
def create_flight(f: schemas.FlightCreate, admin=Depends(get_current_admin), db: Session = Depends(get_db)):
    flight = models.Flight(
        flight_no=f.flight_no,
        origin=f.origin,
        destination=f.destination,
        depart_at=f.depart_at,
        arrive_at=f.arrive_at,
        price=f.price,
        seats_total=f.seats_total,
        seats_available=f.seats_total,
    )
    db.add(flight); db.commit(); db.refresh(flight)
    return flight

@router.put("/flights/{flight_id}", response_model=schemas.FlightOut)
def update_flight(flight_id: int, f: schemas.FlightCreate, admin=Depends(get_current_admin), db: Session = Depends(get_db)):
    flight = db.get(models.Flight, flight_id)
    if not flight:
        raise HTTPException(status_code=404, detail="Not found")
    for k, v in f.dict().items():
        setattr(flight, k, v)
    flight.seats_available = min(flight.seats_available, flight.seats_total)
    db.add(flight); db.commit(); db.refresh(flight)
    return flight

@router.delete("/flights/{flight_id}")
def delete_flight(flight_id: int, admin=Depends(get_current_admin), db: Session = Depends(get_db)):
    flight = db.get(models.Flight, flight_id)
    if not flight:
        raise HTTPException(status_code=404, detail="Not found")
    db.delete(flight); db.commit()
    return {"ok": True}

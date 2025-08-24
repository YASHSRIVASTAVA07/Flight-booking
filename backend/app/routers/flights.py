
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from datetime import datetime, timedelta
from ..database import get_db
from .. import models, schemas

router = APIRouter(prefix="/flights", tags=["flights"])

@router.get("/search", response_model=list[schemas.FlightOut])
def search(origin: str, destination: str, date: datetime, db: Session = Depends(get_db)):
    next_day = date + timedelta(days=1)
    q = db.query(models.Flight).filter(
        models.Flight.origin.ilike(origin),
        models.Flight.destination.ilike(destination),
        models.Flight.depart_at >= date,
        models.Flight.depart_at < next_day,
    ).all()
    return q

@router.get("/{flight_id}", response_model=schemas.FlightOut)
def get_flight(flight_id: int, db: Session = Depends(get_db)):
    return db.get(models.Flight, flight_id)

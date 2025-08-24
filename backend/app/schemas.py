
from pydantic import BaseModel, EmailStr
from datetime import datetime

class UserCreate(BaseModel):
    name: str
    email: EmailStr
    password: str

class UserOut(BaseModel):
    id: int
    name: str
    email: EmailStr
    is_admin: bool
    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"

class FlightCreate(BaseModel):
    flight_no: str
    origin: str
    destination: str
    depart_at: datetime
    arrive_at: datetime
    price: float
    seats_total: int = 100

class FlightOut(BaseModel):
    id: int
    flight_no: str
    origin: str
    destination: str
    depart_at: datetime
    arrive_at: datetime
    price: float
    seats_total: int
    seats_available: int
    class Config:
        from_attributes = True

class BookingCreate(BaseModel):
    flight_id: int
    passengers: int = 1

class BookingOut(BaseModel):
    id: int
    pnr: str
    status: str
    passengers: int
    created_at: datetime
    flight: FlightOut
    class Config:
        from_attributes = True

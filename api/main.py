import json
import os
import secrets
import sqlite3
from contextlib import asynccontextmanager
from datetime import date
from pathlib import Path
from typing import Annotated

from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, ConfigDict, Field, field_validator

from api.database import database_connection, database_path_from_environment, initialize_database


class Hotel(BaseModel):
    id: str
    name: str
    city: str
    region: str
    description: str
    image: str
    rating: float
    rating_count: int
    amenities: list[str]
    starting_price: int
    available_rooms: int | None


class RoomOption(BaseModel):
    id: str
    name: str
    description: str
    max_guests: int
    nightly_rate: int
    available_rooms: int


class ReservationCreate(BaseModel):
    hotel_id: str = Field(min_length=1, max_length=80)
    room_type_id: str = Field(min_length=1, max_length=80)
    guest_name: str = Field(min_length=2, max_length=80)
    guest_email: str = Field(
        min_length=6,
        max_length=254,
        pattern=r"^[^@\s]+@[^@\s]+\.[^@\s]+$",
    )
    check_in: date
    check_out: date
    guests: int = Field(ge=1, le=10)

    @field_validator("guest_name")
    @classmethod
    def normalize_guest_name(cls, value: str) -> str:
        normalized = " ".join(value.split())
        if len(normalized) < 2:
            raise ValueError("Enter your name.")
        return normalized


class ReservationConfirmation(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    reference: str
    status: str
    hotel_name: str
    room_name: str
    guest_name: str
    check_in: date
    check_out: date
    guests: int
    nights: int
    total_price: int


def validate_stay_dates(check_in: date | None, check_out: date | None) -> None:
    if (check_in is None) != (check_out is None):
        raise HTTPException(
            status_code=422,
            detail="Provide both check_in and check_out dates.",
        )
    if check_in is None or check_out is None:
        return
    if check_in < date.today():
        raise HTTPException(status_code=422, detail="Check-in cannot be in the past.")
    if check_out <= check_in:
        raise HTTPException(
            status_code=422,
            detail="Check-out must be later than check-in.",
        )


def available_room_count(
    connection: sqlite3.Connection,
    room_type_id: str,
    inventory: int,
    check_in: date,
    check_out: date,
) -> int:
    booked = connection.execute(
        """
        SELECT COUNT(*) AS booked
        FROM reservations
        WHERE room_type_id = ?
          AND status = 'confirmed'
          AND check_in < ?
          AND check_out > ?
        """,
        (room_type_id, check_out.isoformat(), check_in.isoformat()),
    ).fetchone()["booked"]
    return inventory - booked


def create_app(database_path: Path | None = None) -> FastAPI:
    app_database_path = database_path or database_path_from_environment()

    @asynccontextmanager
    async def lifespan(_: FastAPI):
        initialize_database(app_database_path)
        yield

    app = FastAPI(
        title="FoodieHub API",
        description="Restaurant discovery and sample hotel reservation API.",
        version="1.0.0",
        lifespan=lifespan,
    )

    configured_origins = [
        origin.strip()
        for origin in os.environ.get(
            "FOODIEHUB_CORS_ORIGINS",
            "http://localhost:3000,http://127.0.0.1:3000",
        ).split(",")
        if origin.strip()
    ]
    app.add_middleware(
        CORSMiddleware,
        allow_origins=configured_origins,
        allow_credentials=False,
        allow_methods=["GET", "POST", "OPTIONS"],
        allow_headers=["Content-Type"],
    )

    @app.get("/healthz", tags=["health"])
    def health_check():
        return {"status": "ok"}

    @app.get("/api/v1/hotels", response_model=list[Hotel], tags=["hotels"])
    def list_hotels(
        city: Annotated[str | None, Query(max_length=80)] = None,
        check_in: date | None = None,
        check_out: date | None = None,
        guests: Annotated[int, Query(ge=1, le=10)] = 1,
    ):
        validate_stay_dates(check_in, check_out)
        with database_connection(app_database_path) as connection:
            hotel_rows = connection.execute(
                """
                SELECT h.*,
                       MIN(r.nightly_rate) AS starting_price
                FROM hotels h
                JOIN room_types r ON r.hotel_id = h.id
                GROUP BY h.id
                ORDER BY h.city, h.name
                """
            ).fetchall()
            results = []
            for hotel in hotel_rows:
                if city and city.casefold() not in hotel["city"].casefold():
                    continue
                rooms = connection.execute(
                    """
                    SELECT id, max_guests, inventory
                    FROM room_types
                    WHERE hotel_id = ? AND max_guests >= ?
                    """,
                    (hotel["id"], guests),
                ).fetchall()
                available_units = None
                if check_in and check_out:
                    available_units = sum(
                        max(
                            0,
                            available_room_count(
                                connection,
                                room["id"],
                                room["inventory"],
                                check_in,
                                check_out,
                            ),
                        )
                        for room in rooms
                    )
                    if available_units == 0:
                        continue

                results.append(
                    Hotel(
                        id=hotel["id"],
                        name=hotel["name"],
                        city=hotel["city"],
                        region=hotel["region"],
                        description=hotel["description"],
                        image=hotel["image"],
                        rating=hotel["rating"],
                        rating_count=hotel["rating_count"],
                        amenities=json.loads(hotel["amenities_json"]),
                        starting_price=hotel["starting_price"],
                        available_rooms=available_units,
                    )
                )
            return results

    @app.get(
        "/api/v1/hotels/{hotel_id}/rooms",
        response_model=list[RoomOption],
        tags=["hotels"],
    )
    def list_available_rooms(
        hotel_id: str,
        check_in: date,
        check_out: date,
        guests: Annotated[int, Query(ge=1, le=10)] = 1,
    ):
        validate_stay_dates(check_in, check_out)
        with database_connection(app_database_path) as connection:
            hotel = connection.execute(
                "SELECT id FROM hotels WHERE id = ?", (hotel_id,)
            ).fetchone()
            if not hotel:
                raise HTTPException(status_code=404, detail="Hotel not found.")

            room_rows = connection.execute(
                """
                SELECT id, name, description, max_guests, nightly_rate, inventory
                FROM room_types
                WHERE hotel_id = ? AND max_guests >= ?
                ORDER BY nightly_rate
                """,
                (hotel_id, guests),
            ).fetchall()
            return [
                RoomOption(
                    id=room["id"],
                    name=room["name"],
                    description=room["description"],
                    max_guests=room["max_guests"],
                    nightly_rate=room["nightly_rate"],
                    available_rooms=available,
                )
                for room in room_rows
                if (
                    available := available_room_count(
                        connection,
                        room["id"],
                        room["inventory"],
                        check_in,
                        check_out,
                    )
                )
                > 0
            ]

    @app.post(
        "/api/v1/reservations",
        response_model=ReservationConfirmation,
        status_code=201,
        tags=["reservations"],
    )
    def create_reservation(booking: ReservationCreate):
        validate_stay_dates(booking.check_in, booking.check_out)
        nights = (booking.check_out - booking.check_in).days
        reference = secrets.token_hex(5).upper()

        with database_connection(app_database_path) as connection:
            connection.execute("BEGIN IMMEDIATE")
            room = connection.execute(
                """
                SELECT r.*, h.name AS hotel_name
                FROM room_types r
                JOIN hotels h ON h.id = r.hotel_id
                WHERE r.id = ? AND r.hotel_id = ?
                """,
                (booking.room_type_id, booking.hotel_id),
            ).fetchone()
            if not room:
                connection.rollback()
                raise HTTPException(status_code=404, detail="Room type not found.")
            if booking.guests > room["max_guests"]:
                connection.rollback()
                raise HTTPException(
                    status_code=422,
                    detail=f"This room accommodates up to {room['max_guests']} guests.",
                )
            available = available_room_count(
                connection,
                room["id"],
                room["inventory"],
                booking.check_in,
                booking.check_out,
            )
            if available <= 0:
                connection.rollback()
                raise HTTPException(
                    status_code=409,
                    detail="That room is no longer available for these dates. Search again.",
                )

            total_price = nights * room["nightly_rate"]
            connection.execute(
                """
                INSERT INTO reservations (
                    reference, room_type_id, guest_name, guest_email,
                    check_in, check_out, guests, total_price
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    reference,
                    room["id"],
                    booking.guest_name,
                    booking.guest_email,
                    booking.check_in.isoformat(),
                    booking.check_out.isoformat(),
                    booking.guests,
                    total_price,
                ),
            )
            connection.commit()

        return ReservationConfirmation(
            reference=reference,
            status="confirmed",
            hotel_name=room["hotel_name"],
            room_name=room["name"],
            guest_name=booking.guest_name,
            check_in=booking.check_in,
            check_out=booking.check_out,
            guests=booking.guests,
            nights=nights,
            total_price=total_price,
        )

    return app


app = create_app()

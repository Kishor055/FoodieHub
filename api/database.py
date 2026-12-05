import json
import os
import sqlite3
from contextlib import contextmanager
from pathlib import Path
from typing import Iterator


HOTELS = [
    {
        "id": "garden-house-bengaluru",
        "name": "The Garden House",
        "city": "Bengaluru",
        "region": "Indiranagar",
        "description": "A calm city stay with leafy courtyards and an all-day cafe.",
        "image": "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=85",
        "rating": 4.8,
        "rating_count": 326,
        "amenities": ["Breakfast cafe", "Garden", "Free Wi-Fi", "Pet friendly"],
        "rooms": [
            ("garden-queen", "Garden Queen", "Queen bed, courtyard view, and breakfast for two.", 2, 4200, 3),
            ("garden-suite", "Courtyard Suite", "A separate sitting room with a private garden patio.", 3, 6800, 1),
        ],
    },
    {
        "id": "blue-tide-goa",
        "name": "Blue Tide Retreat",
        "city": "Goa",
        "region": "Candolim",
        "description": "A relaxed coastal base, a short walk from the beach.",
        "image": "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=85",
        "rating": 4.7,
        "rating_count": 218,
        "amenities": ["Pool", "Beach shuttle", "Seafood kitchen", "Free Wi-Fi"],
        "rooms": [
            ("tide-deluxe", "Poolside Deluxe", "King bed with a balcony overlooking the pool.", 2, 5900, 3),
            ("tide-family", "Family Bungalow", "Two bedrooms and a shaded private terrace.", 4, 9400, 1),
        ],
    },
    {
        "id": "misty-pines-munnar",
        "name": "Misty Pines Lodge",
        "city": "Munnar",
        "region": "Tea Valley",
        "description": "A small hillside lodge surrounded by tea gardens and walking trails.",
        "image": "https://images.unsplash.com/photo-1518732714860-b62714ce0c59?auto=format&fit=crop&w=1200&q=85",
        "rating": 4.9,
        "rating_count": 184,
        "amenities": ["Mountain views", "Trail access", "Tea room", "Breakfast"],
        "rooms": [
            ("pines-view", "Valley View Room", "A king bed with a private balcony facing the valley.", 2, 5200, 2),
            ("pines-cabin", "Pine Cabin", "A stand-alone cabin with a fireplace and lounge.", 4, 8800, 1),
        ],
    },
    {
        "id": "pink-city-jaipur",
        "name": "Pink City Haveli",
        "city": "Jaipur",
        "region": "Old City",
        "description": "A restored haveli stay close to Jaipur's historic markets.",
        "image": "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=85",
        "rating": 4.6,
        "rating_count": 271,
        "amenities": ["Heritage courtyard", "Rooftop dining", "Local tours", "Free Wi-Fi"],
        "rooms": [
            ("haveli-classic", "Classic Haveli Room", "A bright double room around the central courtyard.", 2, 3600, 3),
            ("haveli-family", "Family Courtyard Suite", "Two connected rooms with a shared sitting area.", 4, 7400, 1),
        ],
    },
]


def database_path_from_environment() -> Path:
    configured_path = os.environ.get("FOODIEHUB_DB_PATH")
    if configured_path:
        return Path(configured_path)
    return Path(__file__).with_name("foodiehub.sqlite3")


def connect_database(database_path: Path) -> sqlite3.Connection:
    connection = sqlite3.connect(database_path, timeout=10)
    connection.row_factory = sqlite3.Row
    connection.execute("PRAGMA foreign_keys = ON")
    connection.execute("PRAGMA busy_timeout = 10000")
    return connection


@contextmanager
def database_connection(database_path: Path) -> Iterator[sqlite3.Connection]:
    connection = connect_database(database_path)
    try:
        yield connection
    finally:
        connection.close()


def initialize_database(database_path: Path) -> None:
    database_path.parent.mkdir(parents=True, exist_ok=True)
    with database_connection(database_path) as connection:
        connection.executescript(
            """
            CREATE TABLE IF NOT EXISTS hotels (
                id TEXT PRIMARY KEY,
                name TEXT NOT NULL,
                city TEXT NOT NULL,
                region TEXT NOT NULL,
                description TEXT NOT NULL,
                image TEXT NOT NULL,
                rating REAL NOT NULL CHECK (rating BETWEEN 0 AND 5),
                rating_count INTEGER NOT NULL CHECK (rating_count >= 0),
                amenities_json TEXT NOT NULL
            );
            CREATE TABLE IF NOT EXISTS room_types (
                id TEXT PRIMARY KEY,
                hotel_id TEXT NOT NULL REFERENCES hotels(id),
                name TEXT NOT NULL,
                description TEXT NOT NULL,
                max_guests INTEGER NOT NULL CHECK (max_guests > 0),
                nightly_rate INTEGER NOT NULL CHECK (nightly_rate > 0),
                inventory INTEGER NOT NULL CHECK (inventory > 0)
            );
            CREATE TABLE IF NOT EXISTS reservations (
                reference TEXT PRIMARY KEY,
                room_type_id TEXT NOT NULL REFERENCES room_types(id),
                guest_name TEXT NOT NULL,
                guest_email TEXT NOT NULL,
                check_in TEXT NOT NULL,
                check_out TEXT NOT NULL,
                guests INTEGER NOT NULL CHECK (guests > 0),
                total_price INTEGER NOT NULL CHECK (total_price > 0),
                status TEXT NOT NULL DEFAULT 'confirmed'
                    CHECK (status IN ('confirmed', 'cancelled')),
                created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
            );
            CREATE INDEX IF NOT EXISTS idx_reservations_room_dates
                ON reservations(room_type_id, status, check_in, check_out);
            """
        )

        for hotel in HOTELS:
            connection.execute(
                """
                INSERT OR IGNORE INTO hotels (
                    id, name, city, region, description, image, rating,
                    rating_count, amenities_json
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    hotel["id"],
                    hotel["name"],
                    hotel["city"],
                    hotel["region"],
                    hotel["description"],
                    hotel["image"],
                    hotel["rating"],
                    hotel["rating_count"],
                    json.dumps(hotel["amenities"]),
                ),
            )
            connection.executemany(
                """
                INSERT OR IGNORE INTO room_types (
                    id, hotel_id, name, description, max_guests,
                    nightly_rate, inventory
                ) VALUES (?, ?, ?, ?, ?, ?, ?)
                """,
                [
                    (room_id, hotel["id"], name, description, capacity, rate, inventory)
                    for room_id, name, description, capacity, rate, inventory in hotel["rooms"]
                ],
            )
        connection.commit()

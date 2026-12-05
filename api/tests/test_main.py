from datetime import date, timedelta

import pytest
from fastapi.testclient import TestClient

from api.main import create_app


@pytest.fixture
def client(tmp_path):
    app = create_app(tmp_path / "foodiehub-test.sqlite3")
    with TestClient(app) as test_client:
        yield test_client


def stay_dates(start_offset=1, nights=1):
    check_in = date.today() + timedelta(days=start_offset)
    check_out = check_in + timedelta(days=nights)
    return check_in.isoformat(), check_out.isoformat()


def reservation_payload(check_in, check_out, room_type_id="garden-queen"):
    return {
        "hotel_id": "garden-house-bengaluru",
        "room_type_id": room_type_id,
        "guest_name": "  Alex   Rivera  ",
        "guest_email": "alex@example.com",
        "check_in": check_in,
        "check_out": check_out,
        "guests": 2,
    }


def test_health_and_hotel_search_return_seeded_stays(client):
    assert client.get("/healthz").json() == {"status": "ok"}

    response = client.get("/api/v1/hotels", params={"city": "beng"})

    assert response.status_code == 200
    hotels = response.json()
    assert len(hotels) == 1
    assert hotels[0]["id"] == "garden-house-bengaluru"
    assert hotels[0]["starting_price"] == 4200


def test_reservation_persists_and_calculates_total(client):
    check_in, check_out = stay_dates(nights=2)
    response = client.post(
        "/api/v1/reservations",
        json=reservation_payload(check_in, check_out),
    )

    assert response.status_code == 201
    booking = response.json()
    assert booking["guest_name"] == "Alex Rivera"
    assert booking["nights"] == 2
    assert booking["total_price"] == 8400
    assert booking["status"] == "confirmed"
    assert len(booking["reference"]) == 10

    rooms = client.get(
        "/api/v1/hotels/garden-house-bengaluru/rooms",
        params={"check_in": check_in, "check_out": check_out, "guests": 2},
    ).json()
    queen_room = next(room for room in rooms if room["id"] == "garden-queen")
    assert queen_room["available_rooms"] == 2


def test_overlapping_last_room_cannot_be_booked_twice(client):
    check_in, check_out = stay_dates()
    first = client.post(
        "/api/v1/reservations",
        json=reservation_payload(check_in, check_out, "garden-suite"),
    )
    second = client.post(
        "/api/v1/reservations",
        json=reservation_payload(check_in, check_out, "garden-suite"),
    )

    assert first.status_code == 201
    assert second.status_code == 409


def test_back_to_back_reservations_do_not_overlap(client):
    check_in, check_out = stay_dates()
    next_check_out = (
        date.fromisoformat(check_out) + timedelta(days=1)
    ).isoformat()
    first = client.post(
        "/api/v1/reservations",
        json=reservation_payload(check_in, check_out, "garden-suite"),
    )
    next_booking = client.post(
        "/api/v1/reservations",
        json=reservation_payload(check_out, next_check_out, "garden-suite"),
    )

    assert first.status_code == 201
    assert next_booking.status_code == 201


def test_invalid_dates_and_room_capacity_are_rejected(client):
    check_in, _ = stay_dates()
    same_day = client.post(
        "/api/v1/reservations",
        json=reservation_payload(check_in, check_in),
    )
    too_many_guests = reservation_payload(check_in, stay_dates()[1], "garden-queen")
    too_many_guests["guests"] = 3
    capacity_error = client.post("/api/v1/reservations", json=too_many_guests)

    assert same_day.status_code == 422
    assert capacity_error.status_code == 422


def test_frontend_origin_can_call_reservation_api(client):
    response = client.options(
        "/api/v1/reservations",
        headers={
            "Origin": "http://localhost:3000",
            "Access-Control-Request-Method": "POST",
            "Access-Control-Request-Headers": "content-type",
        },
    )

    assert response.status_code == 200
    assert response.headers["access-control-allow-origin"] == "http://localhost:3000"

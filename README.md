# FoodieHub

FoodieHub is a responsive food discovery storefront with Firebase Authentication and a Python/FastAPI REST API for sample hotel search and reservations. The frontend is served by Node.js; the API stores demo hotel inventory and reservations in SQLite. Restaurant listings, hotels, prices, and reservations are illustrative only; the app does not take payments or book real travel.

## Current implementation

- Responsive homepage with food categories and sample menu cards.
- Menu search and category filters.
- A sample restaurant directory with cuisine, rating, price-tier, estimated delivery-time, and sample open-status filters; sorting and progressive listing.
- Restaurant detail views with sample location and rating information, listed menu items, and links to the matching menu section.
- Search results connect dishes with their sample restaurant and cuisine.
- Menu sorting by rating or price, plus dish favorites saved locally in the current browser.
- Add/remove items, quantity controls, and a cart saved in browser local storage.
- Printable demo receipt; it does not create an order or process payment.
- Firebase Authentication with Google and email/password sign-in, persistent sessions, account creation, email verification, password reset, and sign-out.
- Hotel discovery by destination, date range, and party size, with amenity and rating summaries.
- Room-type availability and sample reservation creation, backed by SQLite with atomic inventory checks to prevent double booking.
- Versioned FastAPI endpoints with request validation, CORS allow-listing, and interactive OpenAPI documentation.
- Node.js static server with `/healthz`, basic security headers, and restricted static file types.
- Automated Node.js and Python API tests.

Food photographs are loaded from Unsplash and the page font is loaded from Google Fonts, so those assets require an internet connection. If an image cannot load, the menu card remains usable.

Firebase's modular web SDK is loaded from Google's CDN, so sign-in also requires an internet connection. Firebase web app configuration is public client configuration, not a secret; never put service-account credentials or private keys in this project.

Restaurant names, menus, review counts, ratings, location labels, delivery estimates, and open status are illustrative sample data. The application does not use a live restaurant feed, user location, maps, or real delivery availability.

Favorites and cart contents are stored only in this browser's local storage. They are not associated with a Firebase account and do not sync across devices.

Hotel inventory is seeded sample data. Reservation records are stored in the local SQLite database and are not connected to Firebase accounts, real hotels, payments, or a customer booking-management workflow.

## Requirements

- Node.js 18 or newer
- npm
- Python 3.11 or newer
- pip

## Run locally

```powershell
npm start
```

Open [http://localhost:3000](http://localhost:3000). Set `PORT` to use a different port.

Start the FastAPI service in a second terminal:

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
npm run api
```

The REST API documentation is available at [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs). The frontend's API base URL is set in `firebase-config.js`; update it for a deployed API and configure `FOODIEHUB_CORS_ORIGINS` to the exact frontend origins.

## Connect Firebase Authentication

1. Create a Firebase project in the [Firebase Console](https://console.firebase.google.com/) or select an existing one.
2. In **Project settings > General > Your apps**, register a Web app and copy its Firebase configuration.
3. Replace the placeholder values in [`firebase-config.js`](./firebase-config.js) with the app's `apiKey`, `authDomain`, `projectId`, and `appId`.
4. In **Authentication > Sign-in method**, enable **Email/Password** and **Google**. Configure the Google support email when prompted.
5. In **Authentication > Settings > Authorized domains**, ensure `localhost` and the hostname where you deploy FoodieHub are listed.
6. In **Authentication > Templates**, review the email verification and password reset messages, then run `npm start` and try signing in.

The app shows a setup status in the sign-in dialog if Firebase is not configured. Firebase Authentication stores the signed-in session in the browser; this static demo does not have a trusted backend, Firestore, account roles, or server-side authorization. Do not treat the client sign-in state as authorization to access protected server data.

## API endpoints

- `GET /healthz` — API readiness check.
- `GET /api/v1/hotels?city=Bengaluru&check_in=YYYY-MM-DD&check_out=YYYY-MM-DD&guests=2` — search hotel inventory and availability.
- `GET /api/v1/hotels/{hotel_id}/rooms?check_in=YYYY-MM-DD&check_out=YYYY-MM-DD&guests=2` — list room types available for the requested dates.
- `POST /api/v1/reservations` — create a demo reservation; overlapping requests for the last room return `409 Conflict`.

The API uses FastAPI/Pydantic validation and explicitly configured CORS origins, following the [FastAPI request-body](https://fastapi.tiangolo.com/tutorial/body/), [CORS](https://fastapi.tiangolo.com/tutorial/cors/), and [testing](https://fastapi.tiangolo.com/tutorial/testing/) guidance. This is a local development/demo booking flow, not a production travel system: there is no payment handling, cancellation, authenticated reservation ownership, rate limiting, or real inventory provider.

Run the automated tests with:

```powershell
npm test
npm run test:api
```

Install the Python dependencies once with `python -m pip install -r requirements.txt`.

## Roadmap

| Phase | Scope | Status |
| --- | --- | --- |
| 1. Repository analysis and UI modernization | Responsive storefront, reusable menu cards, basic discovery interactions, runnable local server | Complete |
| 2. Food discovery | Sample restaurant listings and details, cuisine/rating/price/delivery filters, sorting, and restaurant-linked menus | Complete |
| 3. Authentication and database | Firebase Authentication; FastAPI API and SQLite-backed sample hotel reservations; secure user-owned data and profiles | Authentication and demo hotel flow complete; production data/auth integration planned |
| 4. Shopping and checkout | Server-backed cart, coupons, checkout, order creation and history | Planned |
| 5. Payments and order tracking | Verified payment integration, order lifecycle, notifications | Planned |
| 6. Admin and restaurant dashboards | Restaurant operations, menu/order management, platform administration | Planned |
| 7. Advanced experiences | Reviews, favorites, recommendations, loyalty, scheduled orders | Planned |
| 8. Production readiness | Expanded tests, accessibility/security/performance work, deployment configuration | Planned |

The API seeds fictional hotel and room data on its first start and stores reservations in `api/foodiehub.sqlite3`. This file is ignored by Git. The local reservation API is not suitable for real customer bookings without authentication/authorization, monitoring, rate limits, privacy controls, and payment/operations integrations.

## Project structure

```text
FoodieHub/
├── index.html
├── style.css
├── script.js
├── auth.js
├── firebase-config.js
├── server.js
├── package.json
├── requirements.txt
├── api/
│   ├── database.py
│   ├── main.py
│   └── tests/
│       └── test_main.py
├── test/
│   ├── auth.test.js
│   └── server.test.js
└── README.md
```

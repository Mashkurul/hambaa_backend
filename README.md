# HAMBAA Backend

REST API for the HAMBAA application, built with Express and MongoDB.

## Requirements

- Node.js and npm
- A MongoDB database

## Setup

Install dependencies:

```sh
npm install
```

Create a `.env` file in the project root:

```env
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-url>/<database>?retryWrites=true&w=majority
JWT_SECRET=replace_with_a_long_random_secret
PORT=5000
```

Replace the MongoDB URI and JWT secret placeholders with your own values. Keep `.env` private; it is ignored by Git.

## Run

Start in development mode:

```sh
npm run dev
```

Start the server:

```sh
npm start
```

The server listens on port `5000` by default, or on the port specified by `PORT`.

## API routes

| Prefix | Area |
| --- | --- |
| `/api/auth` | Authentication |
| `/api/cows` | Cows |
| `/api/milk` | Milk |
| `/api/feeds` | Feed |
| `/api/feeding` | Feeding |
| `/api/health` | Health records and health check |
| `/api/cleaning` | Cleaning |
| `/api/watchman` | Watchman |
| `/api/sales` | Sales |
| `/api/employees` | Employees |
| `/api/dashboard` | Dashboard |

Authentication endpoints include `POST /api/auth/login` and the protected `GET /api/auth/me`.

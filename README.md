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

## Project structure

```text
.
├── config/
│   └── database.js
├── controllers/
│   ├── authController.js
│   ├── cleaningController.js
│   ├── cowController.js
│   ├── dashboardController.js
│   ├── employeeController.js
│   ├── feedController.js
│   ├── feedingController.js
│   ├── healthController.js
│   ├── milkController.js
│   ├── salesController.js
│   └── watchmanController.js
├── middleware/
│   └── authMiddleware.js
├── models/
│   ├── CleaningTask.js
│   ├── Cow.js
│   ├── Customer.js
│   ├── DeliveryLog.js
│   ├── Feed.js
│   ├── FeedingRecord.js
│   ├── HealthIssue.js
│   ├── HealthRecord.js
│   ├── MilkRecord.js
│   ├── Product.js
│   ├── Sale.js
│   ├── SanitationReport.js
│   ├── SecurityIncident.js
│   ├── User.js
│   ├── VehicleLog.js
│   ├── VisitorLog.js
│   └── WatchmanAttendance.js
├── routes/
│   ├── authRoutes.js
│   ├── cleaningRoutes.js
│   ├── cowRoutes.js
│   ├── dashboardRoutes.js
│   ├── employeeRoutes.js
│   ├── feedingRoutes.js
│   ├── feedRoutes.js
│   ├── healthRoutes.js
│   ├── milkRoutes.js
│   ├── salesRoutes.js
│   └── watchmanRoutes.js
├── .gitignore
├── package-lock.json
├── package.json
├── seed.js
└── server.js
```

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


# InternshipHub

InternshipHub is a MERN internship discovery and application-management platform. Students can browse and search internship opportunities, review role details, and submit applications. A recruiter demo workspace provides application review, status management, and dashboard statistics.

## Problem and solution

Students often have to search across disconnected sources and may not get clear information about responsibilities, work arrangements, or stipends. InternshipHub brings sample opportunities and their details together in one searchable experience, with a direct application flow. Recruiters can review submissions and update their status from a dedicated demo interface.

## Features

- Browse, search, and filter internships by keyword, location, category, internship type, work mode, and stipend.
- View internship descriptions, responsibilities, requirements, skills, location, stipend, and duration.
- Submit an application with student details, a resume URL, and an optional cover letter.
- Review applications in the recruiter dashboard, search by student or internship, and filter by status.
- Open resume links, read cover letters, and update applications to Pending, Reviewed, Shortlisted, or Rejected.
- View total internships, total applications, and counts by application status.
- Seed eight sample internships; repeated seed runs update existing records instead of creating duplicates.

## Technology

| Area | Technologies |
| --- | --- |
| Frontend | React 19, Vite 8, Tailwind CSS 4, React Router DOM, Axios |
| Backend | Node.js, Express 5 |
| Database | MongoDB, Mongoose |
| Validation and utilities | Zod, dotenv, CORS |

Lucide React supplies interface icons, and React Hot Toast displays action feedback.

## Architecture

```text
InternshipHub/
|-- client/
|   |-- .env.example
|   |-- public/
|   `-- src/
|       |-- assets/
|       |-- components/       # Application, internship, navigation, and request UI
|       |-- context/          # Recruiter dashboard statistics state
|       |-- data/             # Shared sample internships used by the seed script
|       |-- layouts/          # Shared application and recruiter layouts
|       |-- pages/            # Home, listing, detail, and recruiter pages
|       |-- routes/           # React Router route tree
|       |-- services/         # Axios API client
|       `-- utils/            # Internship presentation helpers
|-- server/
|   |-- .env.example
|   |-- src/
|   |   |-- config/           # MongoDB connection
|   |   |-- controllers/      # Internship, application, and dashboard handlers
|   |   |-- middleware/       # Validation, async handling, and error responses
|   |   |-- models/           # Mongoose Internship and Application models
|   |   |-- routes/           # Health, internship, application, and dashboard APIs
|   |   |-- seed/             # Repeatable sample-data seed
|   |   `-- validation/       # Zod request schemas
|   `-- test/                 # API integration tests
|-- .gitignore
`-- README.md
```

## Requirements

- Node.js and npm.
- MongoDB running locally (or a MongoDB URI available to the server).
- Windows PowerShell for the commands below.

## Local setup (Windows PowerShell)

Open a PowerShell terminal at the project root:

```powershell
Set-Location D:\InternshipHub
Copy-Item .\server\.env.example .\server\.env
```

Start MongoDB using your local installation or service. In a backend terminal:

```powershell
Set-Location D:\InternshipHub\server
npm install
npm run seed
npm run dev
```

The API listens on `http://localhost:5000` by default. `npm start` starts the server without Nodemon. The health endpoint is `GET http://localhost:5000/api/health`.

In a separate frontend terminal:

```powershell
Set-Location D:\InternshipHub\client
npm install
npm run dev
```

Vite prints the local frontend URL (normally `http://localhost:5173`). The existing Axios client uses `http://localhost:5000/api` by default. To override it, copy `client/.env.example` to `client/.env.local` and set `VITE_API_BASE_URL`.

### Environment variables

`server/.env.example` documents:

| Variable | Example value | Purpose |
| --- | --- | --- |
| `PORT` | `5000` | Express listening port |
| `MONGODB_URI` | `mongodb://127.0.0.1:27017/internshiphub` | MongoDB connection string |
| `CLIENT_URL` | `http://localhost:5173` | Allowed frontend origin for CORS |

`client/.env.example` documents `VITE_API_BASE_URL=http://localhost:5000/api`.

Use your own local values in `.env` files. Do not put credentials in source code or commit actual secrets.

## API reference

Unless stated otherwise, successful JSON responses use a `data` property. Errors return a JSON `message`; request validation errors also include an `errors` array.

### Health

| Method and path | Behavior |
| --- | --- |
| `GET /api/health` | Returns `200` with `{ "status": "ok", "database": "connected" }` when MongoDB is connected; otherwise returns `503` and an unavailable status. |

### Internships

| Method and path | Behavior |
| --- | --- |
| `GET /api/internships` | Lists internships and returns `{ "data": [...], "pagination": { "page", "limit", "total", "pages" } }`. |
| `GET /api/internships/:id` | Returns `{ "data": internship }`, or `404` when not found. |
| `POST /api/internships` | Creates a validated internship and returns `201` with `{ "data": internship }`. The server generates its slug. |
| `PUT /api/internships/:id` | Updates one or more validated fields and returns `{ "data": internship }`. |
| `DELETE /api/internships/:id` | Deletes an internship and returns `204`; returns `409` if applications reference it. |

List filters: `keyword`, `location`, `category`, `internshipType` (`Full-time` or `Part-time`), `workMode` (`Remote`, `Hybrid`, or `On-site`), `minStipend`, and `maxStipend`. Pagination accepts `page` and `limit` (maximum 100).

Internship create/update fields include `title`, `company`, `category`, `location`, `internshipType`, `workMode`, `duration`, `stipend`, `description`, `responsibilities`, `requirements`, `skills`, and `deadline`. `PUT` accepts a non-empty subset of these fields.

### Applications

| Method and path | Behavior |
| --- | --- |
| `POST /api/applications` | Creates an application; returns `201` with `{ "data": application }`. A duplicate internship/student-email pair returns `409`. |
| `GET /api/applications` | Lists applications with the referenced internship populated and pagination metadata. Supports `internship`, `status`, `page`, and `limit` query parameters. |
| `GET /api/applications/:id` | Returns one application with its internship populated, or `404`. |
| `PATCH /api/applications/:id/status` | Updates the status. Send `{ "status": "Reviewed" }` (allowed values: `Pending`, `Reviewed`, `Shortlisted`, `Rejected`); returns `{ "data": updatedApplication }`. |

Application creation accepts `internship` (MongoDB ID), `studentName`, `studentEmail`, `resumeUrl`, and optional `coverLetter`. Email is normalized to lowercase.

### Dashboard

`GET /api/dashboard/stats` returns:

```json
{
  "data": {
    "totalInternships": 8,
    "totalApplications": 0,
    "applicationStatuses": {
      "Pending": 0,
      "Reviewed": 0,
      "Shortlisted": 0,
      "Rejected": 0
    }
  }
}
```

Counts shown above are an example response shape, not a promise about the current database contents.

## Tests and verification

Run these commands from `D:\InternshipHub` in PowerShell:

```powershell
npm --prefix client run build
npm --prefix client run lint
npm --prefix server test
```

Latest recorded verification for this assessment work:

- Frontend production build: passed.
- Frontend lint: passed with no warnings or errors.
- Backend API tests: 5 passed, 0 failed. Coverage includes health, internship CRUD/filtering, application validation/status updates, idempotent seeding, and unknown routes.
- Application submission and recruiter status changes were independently verified as persisted in MongoDB during local integration checks.

The automated API test suite uses an isolated MongoDB Memory Server. The database persistence checks above were separately verified against the local MongoDB workflow; this README does not claim that a browser automation suite was run.

## Recruiter demo and security limitation

The recruiter interface is available at `/recruiter` and `/recruiter/applications`. **Recruiter authentication and authorization are not implemented.** The application-management and internship-management APIs are unauthenticated demo functionality and are not production-ready for public exposure. Do not expose them on a public network or use them to protect real applicant data.

## CodeZero AI-assisted development

AI assistance was used to help build the React/Tailwind frontend foundation and marketplace pages, implement the Express/Mongoose APIs and seed flow, connect the student frontend to the API, add recruiter application management, diagnose the React Router `ScrollRestoration` runtime error, and prepare project documentation. Verification was performed with the build, lint, and backend test commands listed above. Local MongoDB persistence for student submissions and recruiter status updates was independently checked as described in the testing section. No deployed environment or automated browser-verification work is claimed.

## Screenshots and demo

No verified application screenshots are currently present in the repository. No deployed demo URL was provided. The project can be previewed locally by following the setup instructions above.

## Future improvements

- Add recruiter and student authentication with role-based authorization before any public deployment.
- Add backend pagination controls to the recruiter application manager.
- Add automated frontend interaction tests and browser-based end-to-end coverage.
- Support secure resume uploads and storage instead of URL-only submissions.
- Improve recruiter workflows with sorting, bulk actions, and application notes.
- Add production deployment, monitoring, rate limits, and security hardening.

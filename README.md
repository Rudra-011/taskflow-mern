# TaskFlow

A full-stack task management application built using the MERN stack.

## Project Overview

TaskFlow helps users organize daily activities by managing tasks,
priorities, deadlines and progress through a centralized task
management application.

## Problem Statement

Managing multiple tasks manually can lead to missed deadlines,
poor prioritization and difficulty tracking progress.

TaskFlow addresses this problem by providing structured task
management, priority tracking, deadline monitoring, search,
filtering and dashboard statistics.

## Core Features

- Create, view, update and delete tasks.
- Assign low, medium and high priorities.
- Track todo, in-progress and completed tasks.
- Set task deadlines.
- Search and filter tasks.
- Identify overdue tasks.
- View dashboard statistics.
- Validate user input.
- Handle API errors appropriately.
- Store tasks persistently using MongoDB Atlas.

A responsive React frontend is planned for the next development phase.

## Development Status

Work in progress.

- [x] Project architecture and planning
- [x] Backend initialization
- [x] MongoDB Atlas integration
- [x] Mongoose task model
- [x] Backend health check API
- [x] Task CRUD APIs
- [x] Search and filtering
- [x] Dashboard statistics API
- [x] Overdue task detection
- [x] Input validation and error handling
- [x] Manual API testing
- [x] Automated API testing
- [x] Backend statistics optimization
- [ ] React dashboard
- [ ] Frontend-backend integration
- [ ] Responsive UI design
- [ ] End-to-end testing
- [ ] Final documentation

## Technology Stack

| Technology | Purpose |
|------------|---------|
| MongoDB Atlas | Cloud database |
| Mongoose | Database modeling |
| Express.js | REST API development |
| Node.js | Backend runtime |
| React.js | Planned frontend |
| Joi | Request validation |
| Jest | Automated testing |
| Supertest | HTTP API testing |
| Postman | Manual API testing |
| Git and GitHub | Version control |
| Code0 | AI-assisted development |

## Architecture

The project follows a modular client-server architecture.

```text
React Frontend (planned)
          |
          v
Express REST API
          |
          v
Controllers and Validation Middleware
          |
          v
Mongoose Models
          |
          v
MongoDB Atlas
```

## Project Structure

```text
TaskFlow/
|
|-- backend/
|   |-- src/
|   |   |-- config/
|   |   |   `-- db.js
|   |   |-- controllers/
|   |   |   `-- taskController.js
|   |   |-- middleware/
|   |   |   `-- validation.js
|   |   |-- models/
|   |   |   `-- Task.js
|   |   |-- routes/
|   |   |   `-- taskRoutes.js
|   |   |-- app.js
|   |   `-- server.js
|   |
|   |-- tests/
|   |   `-- taskApi.test.js
|   |-- .env.example
|   |-- package.json
|   `-- package-lock.json
|
|-- .gitignore
`-- README.md
```

## Database Schema

| Field | Type | Description |
|-------|------|-------------|
| title | String | Required task title, maximum 120 characters |
| description | String | Optional description, maximum 1000 characters |
| priority | String | low, medium or high |
| status | String | todo, in-progress or done |
| deadline | Date | Optional task deadline |
| createdAt | Date | Automatic creation timestamp |
| updatedAt | Date | Automatic update timestamp |

Default priority: medium

Default status: todo

## Prerequisites

- Node.js
- npm
- Git
- MongoDB Atlas account
- Visual Studio Code (recommended)

## Backend Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/Rudra-011/taskflow-mern.git
cd taskflow-mern
```

### 2. Install backend dependencies

```bash
cd backend
npm ci
```

### 3. Configure environment variables

For Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

Open the .env file and configure the required values.

```env
PORT=5000
NODE_ENV=development
MONGO_URI=your_application_database_connection_string
MONGO_TEST_URI=your_test_database_connection_string
```

Use a MongoDB Atlas database named `taskflow` for the
application and a separate database named `taskflow_test`
for automated testing.

Use separate database users with database-specific
readWrite privileges.

Add your current IP address to the MongoDB Atlas
IP access list.

Never commit actual credentials or the .env file.

### 4. Start the backend

```bash
npm start
```

For development with automatic restarts:

```bash
npm run dev
```

The backend runs at:

```text
http://127.0.0.1:5000
```

### 5. Verify the health endpoint

Open the following URL:

```text
http://127.0.0.1:5000/api/health
```

Expected response when the database is connected:

```json
{
  "message": "TaskFlow API is running",
  "database": "Connected"
}
```

## REST API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/health | Backend health check |
| POST | /api/tasks | Create a task |
| GET | /api/tasks | List, search and filter tasks |
| GET | /api/tasks/:id | Retrieve a task |
| PATCH | /api/tasks/:id | Update a task |
| DELETE | /api/tasks/:id | Delete a task |
| GET | /api/tasks/stats | Dashboard statistics |
| GET | /api/tasks/overdue | Retrieve overdue tasks |

### Supported Task Query Parameters

| Parameter | Supported Values |
|-----------|------------------|
| search | Task title or description |
| priority | low, medium, high |
| status | todo, in-progress, done |
| sort | newest, oldest |

### Example Task Creation Request

POST /api/tasks

```json
{
  "title": "Complete MERN project",
  "description": "Implement and test TaskFlow",
  "priority": "high",
  "status": "todo",
  "deadline": "2026-12-30T10:00:00.000Z"
}
```

## Manual API Testing

The backend was manually tested using Postman and
MongoDB Atlas.

| Test | Result |
|------|--------|
| Backend health check | Passed |
| Task creation | HTTP 201 |
| Task retrieval | HTTP 200 |
| Task update | HTTP 200 |
| Task deletion | HTTP 204 |
| Invalid input | HTTP 400 |
| Missing task | HTTP 404 |
| Search and filtering | Passed |
| Dashboard statistics | Passed |
| Overdue task detection | Passed |

## Automated API Testing

Automated API integration tests were implemented using
Jest and Supertest.

### Run Tests

From the backend directory:

```bash
npm test -- --env=node
```

The tests require a separate, initially empty
`taskflow_test` database.

### Test Results

| Test Case | Result |
|-----------|--------|
| API health response | Passed |
| Task CRUD lifecycle | Passed |
| Search and priority filtering | Passed |
| Statistics and overdue tasks | Passed |
| Input validation and error handling | Passed |

Verified result on 23 December 2026:

```text
Test Suites: 1 passed, 1 total
Tests:       5 passed, 5 total
Time:        5.754 s
```

### Test Database Safety

- Automated tests use MONGO_TEST_URI exclusively.
- Tests reject the application database URI.
- The connected database name is verified.
- Every test run generates a unique record identifier.
- Cleanup removes only records created by that test run.
- Tests refuse to run against a non-empty test database.
- Database connections are closed after execution.

## Backend Optimization and Debugging

During automated testing, intermittent MongoDB Atlas
TLS connection errors were encountered.

An independent connection check confirmed successful
access to the dedicated test database.

The original dashboard statistics implementation used
five concurrent countDocuments queries.

It was refactored to use a single MongoDB aggregation
pipeline.

| Metric | Before | After |
|--------|--------|-------|
| Statistics database queries | 5 | 1 |
| Query approach | Multiple count queries | Aggregation |
| API response format | Existing | Preserved |

The full automated test suite passed after refactoring.

The underlying intermittent TLS issue has not been
confirmed to be permanently resolved.

## Security and Error Handling

- Environment-based credential management.
- Git exclusion of sensitive environment files.
- Separate application and test database users.
- Joi request validation.
- Mongoose schema validation.
- MongoDB ObjectId validation.
- Escaped regular expressions for task searches.
- Appropriate HTTP status codes.
- Centralized Express error handling.
- Local-only backend configuration.

## AI-Assisted Development - Code0

### Activity 1: Application Architecture

**AI assistance:**

Used Code0 to plan the MERN application architecture,
project structure, database design and REST API endpoints.

**Independent verification:**

Reviewed the proposed architecture and added requirements
for credential protection and test database isolation.

**Outcome:**

Established a modular and maintainable development plan.

### Activity 2: Mongoose Schema Development

**AI assistance:**

Used Code0 to develop the Task model with field validation,
priority, status, deadlines and automatic timestamps.

**Independent verification:**

Executed Mongoose validation checks using Node.js.

Verified default values and rejection of invalid titles
and priorities.

**Outcome:**

Established a working task data model with validation.

### Activity 3: Automated API Test Development

**AI assistance:**

Used Code0 to generate automated API tests with Jest,
Supertest and isolated test database safeguards.

**Independent verification:**

Reviewed the generated code, corrected environment loading,
improved test isolation and added timeout handling.

Investigated MongoDB connection errors and refactored the
statistics controller to use a single aggregation query.

The corrections and refactoring were performed separately
from the original Code0 generation.

**Outcome:**

Successfully executed all five automated API tests.

Further Code0 activities and evidence will be documented
as development progresses.

## Known Limitations

- Currently designed for single-user local development.
- User authentication is not implemented.
- React frontend development is pending.
- Cloud deployment is not implemented.
- Automated integration tests require Atlas connectivity.
- Intermittent Atlas connection failures may require troubleshooting.

The current unauthenticated backend is not intended
for public deployment.

## Author

Rudra Bhuyan

GitHub: https://github.com/Rudra-011
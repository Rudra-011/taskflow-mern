# TaskFlow

TaskFlow is a full-stack task management application built
using the MERN stack. It provides a centralized interface for
organizing tasks, monitoring progress, managing priorities and
tracking deadlines.

## Problem Statement

Managing multiple tasks manually can lead to missed deadlines,
poor prioritization and difficulty monitoring progress.

TaskFlow addresses these challenges through a structured,
responsive task management application backed by persistent
database storage.

## Features

### Dashboard

- Total task count.
- To-do, in-progress and completed task statistics.
- Overdue task monitoring.
- Recent tasks.

### Task Management

- Create, view, edit and delete tasks.
- Assign low, medium and high priorities.
- Track to-do, in-progress and completed statuses.
- Mark tasks as completed or reopen them.
- Set optional deadlines.
- Search tasks by title or description.
- Filter by priority and status.
- Sort tasks by creation date.

### Dedicated Views

- Dashboard
- All Tasks
- Today's Tasks
- Overdue Tasks
- Completed Tasks

### User Experience

- Responsive desktop and mobile layouts.
- Reusable task creation and editing modal.
- Input validation.
- Loading and empty states.
- API error messages.
- Confirmation before task deletion.

## Screenshots

### Dashboard

![TaskFlow Dashboard](docs/screenshots/dashboard.png)

### All Tasks

![Task Management](docs/screenshots/tasks.png)

### Task Form

![Task Creation and Editing](docs/screenshots/task-form.png)

### Mobile View

![Mobile Interface](docs/screenshots/mobile.png)

## Technology Stack

| Technology | Purpose |
|------------|---------|
| React | Frontend user interface |
| Vite | Frontend development and build |
| React Router | Client-side navigation |
| Axios | API communication |
| Lucide React | Interface icons |
| CSS | Responsive styling |
| Node.js | Backend runtime |
| Express.js | REST API implementation |
| MongoDB Atlas | Cloud database |
| Mongoose | Database modeling |
| Joi | Request validation |
| Jest | Automated testing |
| Supertest | API integration testing |
| Postman | Manual API testing |
| Oxlint | Frontend linting |
| Git and GitHub | Version control |
| Code0 | AI-assisted development and review |

## System Architecture

```text
React Frontend
      |
      | HTTP / REST API / JSON
      v
Express.js Backend
      |
      v
Routes and Validation Middleware
      |
      v
Task Controllers
      |
      v
Mongoose Models
      |
      v
MongoDB Atlas
```

The application uses a modular client-server architecture.
Frontend presentation, backend business logic and data
persistence are handled separately.

## Project Structure

```text
TaskFlow/
|
|-- frontend/
|   |-- public/
|   |-- src/
|   |   |-- api/
|   |   |   `-- taskApi.js
|   |   |-- components/
|   |   |   |-- layout/
|   |   |   |   `-- AppLayout.jsx
|   |   |   |-- tasks/
|   |   |       |-- TaskForm.jsx
|   |   |       |-- TaskTable.jsx
|   |   |       `-- TaskFilters.jsx
|   |   |-- hooks/
|   |   |   `-- useApiData.js
|   |   |-- pages/
|   |   |   |-- Dashboard.jsx
|   |   |   `-- TasksPage.jsx
|   |   |-- styles/
|   |   |-- App.jsx
|   |   |-- index.css
|   |   `-- main.jsx
|   |-- package.json
|   `-- vite.config.js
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
|   |-- tests/
|   |   `-- taskApi.test.js
|   |-- .env.example
|   `-- package.json
|
|-- docs/
|   `-- screenshots/
|
|-- .gitignore
`-- README.md
```

## Database Schema

| Field | Type | Description |
|-------|------|-------------|
| title | String | Required; maximum 120 characters |
| description | String | Optional; maximum 1000 characters |
| priority | String | low, medium or high |
| status | String | todo, in-progress or done |
| deadline | Date | Optional deadline |
| createdAt | Date | Automatic creation timestamp |
| updatedAt | Date | Automatic update timestamp |

Default priority: `medium`

Default status: `todo`

## Installation and Setup

### Prerequisites

- Node.js and npm
- Git
- MongoDB Atlas account
- Modern web browser

The project was developed and tested using Node.js v26.15.1.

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

### 3. Configure MongoDB Atlas

Create an application database named `taskflow` and a
separate test database named `taskflow_test`.

Configure database users with database-specific readWrite
privileges and add your current public IP address to the
Atlas IP Access List.

Copy `.env.example` to `.env`.

Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

Configure the environment variables:

```env
PORT=5000
NODE_ENV=development
MONGO_URI=your_application_database_connection_string
MONGO_TEST_URI=your_test_database_connection_string
```

Never commit actual database credentials.

### 4. Start the backend

```bash
npm start
```

Backend URL:

```text
http://127.0.0.1:5000
```

Health endpoint:

```text
http://127.0.0.1:5000/api/health
```

### 5. Start the frontend

Open a new terminal from the project root:

```bash
cd frontend
npm ci
npm run dev -- --host localhost --port 5173 --strictPort
```

Frontend URL:

```text
http://localhost:5173
```

The frontend uses `http://127.0.0.1:5000/api`
as its default API URL.

An alternative API URL can be configured through the
optional `VITE_API_URL` environment variable.

Both frontend and backend must be running.

## REST API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/health | API and database health |
| GET | /api/tasks | Retrieve, search and filter tasks |
| POST | /api/tasks | Create a task |
| GET | /api/tasks/:id | Retrieve a specific task |
| PATCH | /api/tasks/:id | Update a task |
| DELETE | /api/tasks/:id | Delete a task |
| GET | /api/tasks/stats | Dashboard statistics |
| GET | /api/tasks/overdue | Retrieve overdue tasks |

### Supported Query Parameters

| Parameter | Description |
|-----------|-------------|
| search | Search task title and description |
| priority | Filter by low, medium or high |
| status | Filter by todo, in-progress or done |
| sort | newest or oldest |

### Example Task Creation

Request:

```http
POST /api/tasks
Content-Type: application/json
```

```json
{
  "title": "Complete TaskFlow project",
  "description": "Finish development and testing",
  "priority": "high",
  "status": "todo",
  "deadline": null
}
```

A successful creation returns HTTP 201.

## Testing and Verification

### Automated API Testing

The backend includes automated integration tests using
Jest and Supertest.

From the backend directory:

```bash
npm test -- --env=node
```

| Automated Test | Result |
|----------------|--------|
| API health response | Passed |
| Task CRUD lifecycle | Passed |
| Search and priority filtering | Passed |
| Dashboard statistics and overdue tasks | Passed |
| Validation and error handling | Passed |

Verified execution on 23 December 2026:

```text
Test Suites: 1 passed, 1 total
Tests:       5 passed, 5 total
Time:        7.228 s
```

### Test Database Safety

- Tests use MONGO_TEST_URI exclusively.
- The application and test database URIs must differ.
- Tests verify the connected database name.
- The dedicated test database must initially be empty.
- Each test run creates uniquely identified records.
- Cleanup removes only records belonging to the test run.

### Frontend Build and Linting

From the frontend directory:

```bash
npm run build
npm run lint --if-present
```

Verified development results:

- Production build successful.
- Zero lint warnings.
- Zero lint errors.

### Manual Testing

The following workflows were verified during development:

- Task creation.
- Task editing.
- Task deletion.
- Task completion and reopening.
- Data persistence after browser refresh.
- Dashboard statistics.
- Search and filtering.
- Sorting.
- Input validation.
- Connection error handling.
- Responsive mobile and desktop layouts.

## Security and Error Handling

- Credentials are stored in environment variables.
- Sensitive environment files are excluded from Git.
- Separate application and test databases are used.
- Database access is restricted through Atlas permissions.
- Joi validates incoming API requests.
- Mongoose validates stored documents.
- MongoDB ObjectIds are validated.
- Search regular expressions are escaped.
- API errors use appropriate HTTP status codes.
- Frontend errors are displayed without crashing the UI.

## Technical Challenges and Solutions

### MongoDB Atlas Connectivity

Intermittent TLS and server selection errors occurred during
development and integration testing.

The issue was investigated using independent connection
checks, Atlas network access verification and network
diagnostics.

An explicit IPv4 connection was successfully verified and
applied to the Mongoose connection configuration.

The backend subsequently connected to Atlas and passed
all five automated API tests.

### Dashboard Optimization

The original statistics implementation used five separate
database count queries.

It was refactored into one MongoDB aggregation pipeline
while preserving the API response format.

### Test Isolation

A dedicated test database and uniquely identified test records
were used to prevent automated testing from modifying
application data.

### Frontend Error Handling

API error handling was centralized, including support for
backend validation details and unexpected error values.

## AI-Assisted Development - Code0

Code0 was used for focused development and code review.
Generated output was reviewed independently and tested
before being integrated into the application.

### Activity 1 - Application Architecture

**Assistance:**

Generated a proposed MERN architecture, folder structure,
database schema and REST API development plan.

**Independent verification:**

Reviewed the plan and added credential protection and
database isolation requirements.

**Outcome:**

Established a modular, maintainable application architecture.

### Activity 2 - Database Schema Development

**Assistance:**

Generated the Mongoose Task model.

**Independent verification:**

Tested default values, required fields and invalid priority
values using Node.js and Mongoose validation.

**Outcome:**

Implemented and verified the task data model.

### Activity 3 - Automated API Test Development

**Assistance:**

Generated Jest and Supertest integration tests.

**Independent verification:**

Reviewed test isolation, corrected environment loading and
cleanup behaviour, and executed the test suite.

Investigated connection errors and independently refactored
the dashboard statistics controller.

**Outcome:**

Five automated backend tests successfully passed.

### Activity 4 - React Component Development

**Assistance:**

Generated a reusable task creation and editing form.

**Independent verification:**

Reviewed field validation, deadline conversion, asynchronous
saving and accessibility.

Refined the original component and integrated it with the
existing React pages and REST API service.

**Outcome:**

Verified working task creation, editing, deletion,
completion and reopening through the frontend.

### Activity 5 - Focused Code Quality Review

**Assistance:**

Reviewed the frontend API service, data-fetching hook,
task page and task form.

**Independent verification:**

Reviewed the suggested issues and centralized API error
handling to preserve validation details and safely handle
unexpected error values.

The potential redundant filter-request issue was considered
separately. The existing loading and cancellation behaviour
was retained rather than making an unverified change.

**Outcome:**

Implemented targeted error-handling improvements without
unnecessarily changing working request behaviour.

## Known Limitations

- The application is designed for single-user use.
- User authentication is not implemented.
- The application is intended for local execution with a
  cloud-hosted MongoDB database.
- Atlas connectivity depends on network availability and
  IP access configuration.
- Navigation and task tables may require horizontal
  scrolling on narrow mobile screens.
- The unauthenticated backend is not intended for public
  deployment.

## Future Improvements

- User authentication.
- Multi-user task management.
- Task categories and labels.
- Deadline notifications.
- Pagination.
- Cloud deployment.

## Author

**Rudra Bhuyan**

GitHub: https://github.com/Rudra-011
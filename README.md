# TaskFlow

A full-stack task management application using the MERN stack.

## Project Overview

TaskFlow helps users organize daily activities by
managing tasks, priorities, deadlines and progress.

## Development Status

Work in progress.

- [x] Project architecture and planning
- [x] Backend initialization
- [x] MongoDB Atlas integration
- [x] Mongoose task model
- [x] Backend health check API
- [x] Task CRUD APIs
- [x] Search and filtering
- [ ] React dashboard
- [ ] Frontend-backend integration
- [ ] Automated API testing
- [ ] Final documentation

## Technologies

- MongoDB Atlas
- Mongoose
- Express.js
- Node.js
- React.js (planned frontend)
- Joi
- Jest and Supertest

## Architecture

The project follows a modular client-server architecture.

React Frontend → Express REST API → MongoDB

## Backend Setup

1. Clone this repository.
2. Navigate to the server directory.
3. Install dependencies using npm ci.
4. Copy .env.example to .env.
5. Configure your MongoDB connection strings.
6. Run npm run dev.

The backend runs on http://127.0.0.1:5000.

Health endpoint: GET /api/health

## Testing Completed

- Application database connection verified.
- Separate testing database connection verified.
- Task schema validation and default values verified.
- Empty task title and invalid priority rejected.
- Backend health endpoint verified.

## AI-Assisted Development — Code0

### Activity 1: Application Architecture

Used Code0 to plan the MERN application architecture,
project structure, database design and API endpoints.

Independently reviewed the plan and added requirements
for credential protection and database isolation.

### Activity 2: Mongoose Schema Development

Used Code0 to develop the Task model with validation,
priority, status, deadlines and automatic timestamps.

Independently verified the model using Node.js and
Mongoose validation checks.

Additional activities and evidence will be documented
as development progresses.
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

## Manual API Testing

The backend was manually tested using Postman and
MongoDB Atlas.

- Task creation: HTTP 201
- Task retrieval: HTTP 200
- Task update: HTTP 200
- Task deletion: HTTP 204
- Invalid input: HTTP 400
- Missing task: HTTP 404
- Search and filtering: Passed
- Dashboard statistics: Passed
- Overdue task detection: Passed

## Known Limitations

- The application is currently designed for single-user
  local development.
- Authentication and cloud deployment are not implemented.
- Frontend development is pending.
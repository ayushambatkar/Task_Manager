# Team Task Manager (mini)

Simple Node + Express + MongoDB API for managing tasks with JWT authentication.

#### [Try it out here](https://github.com/ayushambatkar/Task_Manager)

#### [Postman Collection](https://www.postman.com/maintenance-astronomer-3943408/workspace/nomnom-api/folder/33355633-3e567098-5cb4-4a27-860a-4e60bf12d96f?action=share&creator=33355633&ctx=documentation&active-environment=33355633-a51380dd-c834-487e-bba7-68922ab9c92f)

## Setup

1. Copy `.env.example` to `.env` and update `MONGO_URI` and `JWT_SECRET`.

2. Install dependencies (if not already):

```bash
npm install
```

3. Run in development:

```bash
npm run dev
```

### API Routes (minimal)

- POST `/auth/register` — body: `{ name, email, password }` — registers user
- POST `/auth/login` — body: `{ email, password }` — returns `{ token }`

All `/tasks` routes require header `Authorization: Bearer <token>`.

- POST `/tasks` — create task. body: `{ title, description?, status?, assignedTo? }`
- GET `/tasks` — get tasks created by authenticated user. optional query `?status=todo` and `?search=term`
- GET `/tasks/:id` — get single task (must be owner)
- PUT `/tasks/:id` — update task (title/description/status) (must be owner)
- DELETE `/tasks/:id` — delete task (must be owner)

Notes

- Status allowed values: `todo`, `in-progress`, `done`.
- Passwords are hashed with `bcrypt`.
- JWT secret is loaded from `JWT_SECRET`.

## Quick curl examples

### Register:

```bash
curl -X POST http://localhost:3000/auth/register -H "Content-Type: application/json" -d '{"name":"Alice","email":"a@a.com","password":"pass"}'
```

### Login:

```bash
curl -X POST http://localhost:3000/auth/login -H "Content-Type: application/json" -d '{"email":"a@a.com","password":"pass"}'
```

### Create task (replace TOKEN):

```bash
curl -X POST http://localhost:3000/tasks -H "Content-Type: application/json" -H "Authorization: Bearer TOKEN" -d '{"title":"My Task","description":"Do it"}'
```

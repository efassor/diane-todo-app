# API Implementation Guide

## Authentication Endpoints (TODO)

```
POST   /api/auth/google      - Initiate Google OAuth flow
POST   /api/auth/callback    - Handle OAuth redirect
POST   /api/auth/logout      - Logout user
GET    /api/auth/me          - Get current user
POST   /api/auth/refresh     - Refresh JWT token
```

## Task Endpoints (TODO)

```
GET    /api/tasks            - List all tasks for user
POST   /api/tasks            - Create new task
GET    /api/tasks/:id        - Get task details
PATCH  /api/tasks/:id        - Update task
DELETE /api/tasks/:id        - Delete/archive task
POST   /api/tasks/:id/complete - Mark task complete
```

## Subtask Endpoints (TODO)

```
GET    /api/tasks/:taskId/subtasks           - List subtasks
POST   /api/tasks/:taskId/subtasks           - Create subtask
PATCH  /api/tasks/:taskId/subtasks/:id       - Update subtask
DELETE /api/tasks/:taskId/subtasks/:id       - Delete subtask
POST   /api/tasks/:taskId/subtasks/:id/complete - Mark complete
```

## Resource Endpoints (TODO)

```
GET    /api/tasks/:taskId/resources          - List resources
POST   /api/tasks/:taskId/resources          - Add resource
DELETE /api/tasks/:taskId/resources/:id      - Remove resource
```

## Voice Endpoints (TODO)

```
POST   /api/voice/transcribe - Send audio file, get Gemini-processed task
POST   /api/voice/process    - Process audio directly with Gemini
GET    /api/voice/languages  - Get supported languages for voice input
```

## Environment Variables

See `.env.local` for configuration.

## Database Setup

```bash
npx prisma migrate dev --name init
npx prisma generate
```

## Development

```bash
npm run dev
```

Server runs on http://localhost:3001

## Database Tools

```bash
# View database GUI
npx prisma studio

# Reset database (development only)
npx prisma migrate reset
```

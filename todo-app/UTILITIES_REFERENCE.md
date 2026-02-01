# 🛠️ Utilities & Helpers - Ready to Use

## Backend Utilities (Already Implemented)

### JWT Token Management (`api/src/utils/jwt.ts`)

```typescript
// Generate access token (15 minutes)
const token = generateAccessToken(userId, email)

// Generate refresh token (7 days)
const refreshToken = generateRefreshToken(userId)

// Verify access token
const payload = verifyAccessToken(token)
// Returns: { id, email, iat, exp } or null

// Verify refresh token
const payload = verifyRefreshToken(token)
// Returns: { id, iat, exp } or null
```

### Gemini Voice Processing (`api/src/utils/gemini.ts`)

```typescript
// Process audio and extract task data
const taskData = await processVoiceToTask(audioBuffer, 'audio/webm')
// Returns: {
//   title: string,
//   description?: string,
//   priority: 'high' | 'medium' | 'low',
//   dueDate?: string (ISO 8601),
//   isRecurring: boolean,
//   recurringFrequency?: string,
//   subtasks?: string[],
//   resources?: string[],
//   confidence: number (0-100)
// }
```

### Helper Functions (`api/src/utils/helpers.ts`)

```typescript
// Validate user is authenticated
getCurrentUser(userId)  // Throws if not authenticated

// Validate UUID format
isValidUUID(id)  // Returns boolean

// Validate email format
isValidEmail(email)  // Returns boolean
```

## Backend Middleware (Already Implemented)

### Authentication Middleware (`api/src/middleware/auth.ts`)

```typescript
// In route handlers:
app.get('/api/protected', authenticate, (req: AuthenticatedRequest, res) => {
  const userId = req.userId  // Available after authenticate middleware
  const user = req.user      // { id, email, name }
})
```

### Error Handler Middleware

```typescript
// Automatically catches errors and returns JSON
// Already configured in src/index.ts
```

## TypeScript Types (Already Defined)

### Backend Types (`api/src/types/index.ts`)

```typescript
// Authenticated Express request
interface AuthenticatedRequest extends Request {
  userId?: string
  user?: { id: string; email: string; name: string }
}

// Voice transcription response
interface VoiceTranscriptionResponse {
  title: string
  description?: string
  priority: 'low' | 'medium' | 'high'
  dueDate?: string
  isRecurring: boolean
  recurringFrequency?: 'daily' | 'weekly' | 'biweekly' | 'monthly' | 'yearly'
  subtasks?: string[]
  resources?: string[]
  confidence: number
}

// JWT payload
interface JWTPayload {
  id: string
  email: string
  iat?: number
  exp?: number
}
```

### Frontend Types (`frontend/src/types/index.ts`)

```typescript
interface User { id, email, name, avatar? }
interface Task { id, userId, title, description?, status, type, priority, ... }
interface Subtask { id, taskId, title, status, order, ... }
interface Resource { id, taskId, type, title, url, description?, ... }
interface RecurringPattern { id, frequency, dayOfWeek?, dayOfMonth?, ... }
interface VoiceTaskInput { title, description?, priority, dueDate?, ... }
```

## Database Schema (Prisma)

### Models Ready to Query

```typescript
import { prisma } from '@prisma/client'

// User
await prisma.user.create({ data: { email, name, googleId } })
await prisma.user.findUnique({ where: { id } })
await prisma.user.findUnique({ where: { googleId } })

// Task
await prisma.task.create({ data: { userId, title, description, ... } })
await prisma.task.findMany({ where: { userId, status } })
await prisma.task.update({ where: { id }, data: { ... } })
await prisma.task.delete({ where: { id } })

// Subtask
await prisma.subtask.create({ data: { taskId, title, order } })
await prisma.subtask.updateMany({ where: { taskId }, data: { status } })

// Resource
await prisma.resource.create({ data: { taskId, type, title, url } })
await prisma.resource.deleteMany({ where: { taskId } })

// RecurringPattern
await prisma.recurringPattern.create({ data: { frequency, ... } })

// With relations
await prisma.task.findUnique({
  where: { id },
  include: { subtasks: true, resources: true, recurringPattern: true }
})
```

## Tailwind CSS Components (Ready to Use)

### Buttons
```html
<button class="btn-primary">Primary Button</button>
<button class="btn-secondary">Secondary Button</button>
<button class="btn-ghost">Ghost Button</button>
```

### Cards & Layouts
```html
<div class="card">Card with dark background</div>
<input class="input-field" type="text" placeholder="Type here..." />
```

### Color Classes
```html
<!-- Neon Colors -->
<div class="text-neon-green">Neon Green Text</div>
<div class="text-neon-cyan">Neon Cyan Text</div>
<div class="text-neon-pink">Neon Pink Text</div>
<div class="text-neon-yellow">Neon Yellow Text</div>

<!-- Backgrounds -->
<div class="bg-slate-950">Background (Dark)</div>
<div class="bg-slate-900">Surface (Card)</div>
<div class="bg-slate-800">Hover State</div>
```

## Environment Variables (All Pre-configured)

### Backend
```
DATABASE_URL          - PostgreSQL connection string
GOOGLE_CLIENT_ID      - OAuth credentials
GOOGLE_CLIENT_SECRET  - OAuth credentials
GOOGLE_REDIRECT_URI   - OAuth callback URL
GEMINI_API_KEY        - Gemini API key
JWT_SECRET            - Token signing key
JWT_REFRESH_SECRET    - Refresh token signing key
NODE_ENV              - development/production
PORT                  - Server port (default 3001)
FRONTEND_URL          - Frontend URL for CORS
```

### Frontend
```
VITE_API_URL          - Backend API URL
```

## Express Server Setup (Already Configured)

```typescript
// src/index.ts is ready to go
// Just needs route imports added:

// app.use('/api/auth', authRoutes)
// app.use('/api/tasks', taskRoutes)
// app.use('/api/voice', voiceRoutes)
```

## Build & Development Scripts

```bash
npm run dev                          # Start all dev servers
npm run build                        # Production build
npm run type-check                   # Type safety
npm run lint                         # Code quality

# Database
npm run prisma:generate --workspace=api   # Generate client
npm run prisma:migrate --workspace=api    # Run migrations
npm run prisma:studio --workspace=api     # Database GUI
```

## How to Use These Utils in Your Code

### JWT in Controllers
```typescript
// Generate tokens
const accessToken = generateAccessToken(user.id, user.email)
const refreshToken = generateRefreshToken(user.id)

// Return to client
res.json({ accessToken, refreshToken, user })
```

### Gemini in Voice Controller
```typescript
// Receive audio file from client
const audioBuffer = req.file.buffer
const mimeType = req.file.mimetype

try {
  const taskData = await processVoiceToTask(audioBuffer, mimeType)
  res.json(taskData)  // Return for preview
} catch (error) {
  res.status(400).json({ error: 'Failed to process audio' })
}
```

### Prisma in Task Controller
```typescript
// Create task with subtasks
const task = await prisma.task.create({
  data: {
    userId: req.userId,
    title: req.body.title,
    description: req.body.description,
    priority: req.body.priority,
    subtasks: {
      create: (req.body.subtasks || []).map((title, idx) => ({
        title,
        order: idx
      }))
    }
  },
  include: { subtasks: true }
})
res.json(task)
```

### Authentication in Routes
```typescript
// Protected route
app.post('/api/tasks', authenticate, createTaskController)

// Handler receives authenticated user
async function createTaskController(
  req: AuthenticatedRequest,
  res: Response
) {
  const userId = req.userId  // Already verified by middleware
  // Safe to proceed
}
```

## TypeScript Path Aliases (Already Configured)

Use these in imports:
```typescript
import { User } from '@types'           // frontend/src/types
import { authenticate } from '@middleware'  // api/src/middleware
import { generateAccessToken } from '@utils/jwt'
```

## What's NOT Yet Implemented

- ❌ Express route files (routes/)
- ❌ Controller functions (controllers/)
- ❌ Service layer (services/)
- ❌ React components (components/)
- ❌ React pages (pages/)
- ❌ API client services (services/)

## Where to Add Your Code

### For API Endpoints

1. Create `api/src/routes/auth.ts`
   ```typescript
   import { Router } from 'express'
   export const authRoutes = Router()
   authRoutes.post('/google', authController)
   ```

2. Create `api/src/controllers/auth.ts`
   ```typescript
   import { Response } from 'express'
   import { AuthenticatedRequest } from '@types'
   export const authController = async (req: AuthenticatedRequest, res: Response) => {
     // Your code
   }
   ```

3. Import in `api/src/index.ts`
   ```typescript
   import { authRoutes } from './routes/auth.js'
   app.use('/api/auth', authRoutes)
   ```

### For React Components

1. Create `frontend/src/components/TaskCard.tsx`
2. Create `frontend/src/pages/Dashboard.tsx`
3. Import in `frontend/src/App.tsx`

## All Ready! 🎉

You have everything you need. Start implementing!

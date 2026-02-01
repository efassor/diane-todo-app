# To-Do List Web App - Project Plan

## Project Overview
A modern, mobile-first to-do list application with dark theme and neon highlights. Features include task management with subtasks, recurring tasks, and associated resources. User authentication via OAuth with future Google APIs integration.

---

## 1. Architecture Overview

### High-Level System Design
```
┌─────────────────────────────────────────────────────────────┐
│                    Client (Mobile Web)                      │
│           React + TypeScript + TailwindCSS                  │
│              (Dark theme + Neon accents)                    │
│         Web Speech API + Voice Recording                    │
└─────────────────────┬───────────────────────────────────────┘
                      │ HTTPS
┌─────────────────────▼───────────────────────────────────────┐
│                  Backend API Server                         │
│           Node.js/Express + TypeScript                      │
│      OAuth + Google Sign-In                                 │
│      Gemini API Integration (Voice Processing)              │
└─────────────────────┬───────────────────────────────────────┘
          ┌───────────┼───────────┐
          │           │           │
      Google        Database    Redis
      Gemini      PostgreSQL    Cache
```

---

## 2. Recommended Tech Stack

### Frontend
- **Framework**: React 18+ with TypeScript
- **Styling**: Tailwind CSS with custom dark theme
- **State Management**: React Context API or Zustand (lightweight)
- **HTTP Client**: Axios or Fetch API
- **Authentication**: OAuth 2.0 via Google Sign-In
- **Voice Input**: Web Speech API + MediaRecorder API
- **Audio Processing**: Send audio to backend for Gemini processing
- **Build Tool**: Vite (faster development)
- **Deployment**: Vercel, Netlify, or AWS Amplify

### Backend
- **Runtime**: Node.js (18+)
- **Framework**: Express.js or Fastify
- **Language**: TypeScript
- **Database**: PostgreSQL (relational, better for complex queries)
- **ORM**: Prisma or TypeORM
- **Authentication**: JWT tokens + OAuth 2.0 flow
- **AI Processing**: Google Gemini API (for voice-to-task conversion)
- **Audio Library**: ffmpeg or similar for audio processing
- **API Documentation**: Swagger/OpenAPI
- **Deployment**: Vercel, Railway, Heroku, or AWS

### Database
- **Primary**: PostgreSQL
  - Excellent for relational data (tasks → subtasks)
  - Built-in support for recurring patterns
  - JSONB for storing flexible resource metadata
- **Optional Cache**: Redis (for quick task retrieval)

### Authentication
- **OAuth Provider**: Google Sign-In
- **Token Strategy**: JWT for session management
- **Flow**: Authorization Code flow with PKCE

---

## 3. Database Schema

### Core Tables

#### Users
```sql
- id (UUID, primary key)
- email (string, unique)
- name (string)
- googleId (string, unique, for OAuth)
- avatar (string, URL)
- darkMode (boolean, default true)
- createdAt (timestamp)
- updatedAt (timestamp)
```

#### Tasks
```sql
- id (UUID, primary key)
- userId (UUID, foreign key → Users)
- title (string)
- description (text)
- status (enum: 'active', 'completed', 'archived')
- type (enum: 'persistent', 'recurring')
- priority (enum: 'low', 'medium', 'high')
- dueDate (timestamp, nullable)
- completedAt (timestamp, nullable)
- createdAt (timestamp)
- updatedAt (timestamp)
- recurringPatternId (UUID, foreign key → RecurringPatterns, nullable)
```

#### Subtasks
```sql
- id (UUID, primary key)
- taskId (UUID, foreign key → Tasks)
- title (string)
- status (enum: 'pending', 'completed')
- order (integer, for sorting)
- completedAt (timestamp, nullable)
- createdAt (timestamp)
- updatedAt (timestamp)
```

#### RecurringPatterns
```sql
- id (UUID, primary key)
- taskId (UUID, foreign key → Tasks)
- frequency (enum: 'daily', 'weekly', 'biweekly', 'monthly', 'yearly')
- dayOfWeek (integer array, for weekly patterns, nullable)
- dayOfMonth (integer, for monthly patterns, nullable)
- endDate (timestamp, nullable)
- isActive (boolean, default true)
- createdAt (timestamp)
- updatedAt (timestamp)
```

#### Resources
```sql
- id (UUID, primary key)
- taskId (UUID, foreign key → Tasks)
- type (enum: 'link', 'document', 'note')
- title (string)
- url (string)
- description (text, nullable)
- createdAt (timestamp)
- updatedAt (timestamp)
```

---

## 4. API Design

### Authentication Endpoints
```
POST   /api/auth/google      - Initiate Google OAuth flow
POST   /api/auth/callback    - Handle OAuth redirect
POST   /api/auth/logout      - Logout user
GET    /api/auth/me          - Get current user
POST   /api/auth/refresh     - Refresh JWT token
```

### Voice Task Endpoints
```
POST   /api/voice/transcribe - Send audio file, get Gemini-processed task
POST   /api/voice/process    - Process audio directly with Gemini
GET    /api/voice/languages  - Get supported languages for voice input
```

### Task Endpoints
```
GET    /api/tasks            - List all tasks for user
POST   /api/tasks            - Create new task
GET    /api/tasks/:id        - Get task details
PATCH  /api/tasks/:id        - Update task
DELETE /api/tasks/:id        - Delete/archive task
POST   /api/tasks/:id/complete - Mark task complete
POST   /api/tasks/:id/duplicate - Duplicate task
```

### Subtask Endpoints
```
GET    /api/tasks/:taskId/subtasks           - List subtasks
POST   /api/tasks/:taskId/subtasks           - Create subtask
PATCH  /api/tasks/:taskId/subtasks/:id       - Update subtask
DELETE /api/tasks/:taskId/subtasks/:id       - Delete subtask
POST   /api/tasks/:taskId/subtasks/:id/complete - Mark complete
```

### Resource Endpoints
```
GET    /api/tasks/:taskId/resources          - List resources
POST   /api/tasks/:taskId/resources          - Add resource
DELETE /api/tasks/:taskId/resources/:id      - Remove resource
```

---

## 5. Frontend Components & Pages

### Main Pages
1. **Dashboard/Home**
   - Task list view (active tasks)
   - Quick stats (tasks today, this week, overdue)
   - Quick "Add Task" button (floating action button)

2. **Task Detail**
   - Full task information
   - Subtasks list with checkbox toggles
   - Resources section
   - Recurrence settings
   - Edit/Delete controls

3. **Settings**
   - User profile
   - Theme preferences
   - OAuth connected accounts
   - Account deletion

### Reusable Components
- `TaskCard` - Compact task display
- `TaskForm` - Task creation/editing
- `SubtaskList` - Subtasks with toggles
- `ResourceLink` - Display resource items
- `RecurrenceSelector` - Pattern picker
- `QuickActionBar` - Fast task addition
- `VoiceInput` - Voice recording button with waveform visualization
- `VoiceTranscriptPreview` - Show Gemini-processed task before creating
- `SearchBar` - Filter/search tasks
- `LoadingSpinner` - Loading states

### Design System (Dark + Neon)
- **Base Colors**:
  - Background: `#0a0e27` (dark blue-black)
  - Surface: `#1a1f3a` (card backgrounds)
  - Text: `#e8e8e8` (light gray)
  
- **Neon Accents**:
  - Primary: `#00ff41` (neon green)
  - Secondary: `#00d4ff` (neon cyan)
  - Accent: `#ff006e` (neon pink)
  - Warning: `#ffbe0b` (neon yellow)

---

## 6. Implementation Phases

### Phase 1: Foundation (Week 1-2)
- Set up project repositories (frontend + backend)
- Configure OAuth with Google
- Configure Gemini API access
- Implement user authentication
- Design and create database schema
- Build basic API endpoints

### Phase 2: Core Features (Week 3-4)
- Implement task CRUD operations
- Build subtask functionality
- Add recurring task logic
- Create resource management
- **Implement voice input pipeline** (recording → transcription → task creation)

### Phase 3: Voice & Frontend (Week 5-6)
- Build voice input component with waveform visualization
- Integrate Gemini API for voice processing
- Implement task preview from voice input
- Build responsive UI components
- Implement dark theme with neon accents
- Create task management interfaces
- Mobile optimization and testing

### Phase 4: Polish & Deploy (Week 7)
- Performance optimization
- Testing (unit + integration)
- Bug fixes and refinements
- Deployment setup

---

## 7. Key Features & Implementation Notes

### Voice Input via Gemini
- **Client-side Recording**: Use MediaRecorder API to capture audio
- **Mobile-optimized**: Works on iOS Safari, Chrome Android with microphone permission
- **Gemini Processing**: Send audio to backend, Gemini analyzes and extracts:
  - Task title
  - Description (if provided)
  - Suggested priority (high/medium/low based on urgency words)
  - Subtasks (if user mentions multiple steps)
  - Due date (if mentioned, e.g., "due tomorrow")
  - Recurring pattern (if applicable)
- **Preview Before Create**: Show Gemini's interpretation to user for confirmation
- **One-click Confirmation**: User just reviews and hits "Create" to add task
- **Fallback**: If Gemini can't parse, still create simple task with raw voice transcript

### Quick Task Addition
- **Voice Button**: Always visible, tap to start recording
- **Visual Feedback**: Waveform animation during recording, show recording duration
- **Floating Action Button (FAB)** for text-based task creation
- **Minimal form**: Just title + optional recurrence
- **Auto-save** drafts
- **Multi-language support**: Gemini can handle multiple languages

### Recurring Tasks
- **Auto-duplicate** tasks based on pattern
- **Smart completion**: Mark as complete, next occurrence appears
- **Flexible patterns**: Daily, weekly (specific days), monthly, yearly
- **End dates** for temporary recurring tasks

### Recurring Tasks
- **Auto-duplicate** tasks based on pattern
- **Smart completion**: Mark as complete, next occurrence appears
- **Flexible patterns**: Daily, weekly (specific days), monthly, yearly
- **End dates** for temporary recurring tasks

### Subtasks
- **Inline editing** with single click
- **Reorder** via drag-and-drop
- **Progress tracking**: Show % completion
- **Bulk actions**: Check/uncheck all

### Resources
- **Quick add**: Paste link/URL
- **Icon detection**: Auto-fetch favicon for links
- **Document preview** (future: support PDFs)
- **Organized**: Group by type or custom tags

### Performance
- **Optimistic UI updates** for instant feedback
- **Lazy loading** for large task lists
- **Pagination/infinite scroll** for older tasks
- **Offline support** (IndexedDB caching)

---

## 8. Security Considerations

- **OAuth 2.0 with PKCE** for secure authentication
- **JWT tokens** with short expiration (15 min) + refresh tokens (7 days)
- **HTTPS only** for all communications
- **CORS** properly configured
- **SQL injection** prevention via ORM parameterization
- **Rate limiting** on API endpoints (especially voice processing to control Gemini costs)
- **Audio file validation** - verify file is actually audio before sending to Gemini
- **User data isolation** - users can only access their own data and voice process their own audio
- **Input validation** on both frontend and backend
- **Gemini API Key** - stored securely server-side, never exposed to frontend
- **Audio data handling** - audio files deleted after processing (don't store raw recordings)

---

## 9. Deployment Strategy

### Frontend
- Deploy to **GitHub Pages** directly from your repository
- Automatic deployments on git push via GitHub Actions
- Build React app with `npm run build`, outputs to `/dist`
- Set base URL in Vite config for GitHub Pages subdirectory (if using org pages)

### Backend (Serverless)
Since GitHub Pages only serves static files, we'll use **Vercel Serverless Functions** (free tier):
- Backend code lives in same repo under `/api` directory
- Vercel automatically creates API routes from `/api` folder
- Environment variables for secrets stored in Vercel dashboard
- Database: PostgreSQL on managed cloud provider (Railway, Neon, AWS RDS)
- Same git push triggers both frontend and backend deployment

### Alternative Backend Options
- **Netlify Functions** - Similar to Vercel, integrates with GitHub
- **AWS Lambda + API Gateway** - More control, slight learning curve
- **Fly.io** - Docker-based deployment, good free tier
- **Railway** - Simple Node.js deployment, generous free tier

### Database
- **PostgreSQL**: Railway, Neon, or AWS RDS (free tier available)
- Migrations run automatically on deploy
- Backups handled by provider

### Domain & SSL
- Use `yourusername.github.io` for GitHub Pages frontend
- API endpoints via Vercel domain or custom domain with CNAME
- SSL certificates auto-provisioned by both services

### Environment Variables Setup
```
Frontend (.env.local):
- VITE_API_URL=https://your-project.vercel.app/api

Backend (Vercel Dashboard):
- DATABASE_URL=postgresql://...
- GOOGLE_CLIENT_ID=...
- GOOGLE_CLIENT_SECRET=...
- JWT_SECRET=...
- GEMINI_API_KEY=...
```

---

## 10. Future Enhancements

1. **Continued Gemini Integration** - Smarter task suggestions, conversational task creation
2. **Google Calendar Integration** - Sync tasks with calendar
3. **Google Drive Integration** - Attach files directly
4. **Collaboration** - Share tasks with others
5. **Notifications** - Email/push reminders for due tasks
6. **Analytics Dashboard** - Productivity insights and statistics
7. **AI Suggestions** - Auto-categorize tasks or suggest optimal scheduling
8. **Habit Tracking** - Streak counters for recurring tasks
9. **Export/Import** - Backup tasks as JSON/CSV
10. **Native Apps** - React Native for iOS/Android with native voice recording

---

## 11. Voice Input Technical Implementation

### Frontend Voice Recording Flow
```
User taps "Voice Input" button
          ↓
MediaRecorder API starts recording
          ↓
Display waveform visualization + duration
          ↓
User stops recording
          ↓
Convert audio to Blob (WebM/WAV format)
          ↓
Send to backend /api/voice/transcribe
          ↓
Show loading indicator
          ↓
Receive Gemini-processed task JSON
          ↓
Display preview with extracted fields (title, description, due date, etc.)
          ↓
User reviews and clicks "Create Task"
          ↓
Send task data to /api/tasks endpoint
          ↓
Task created and displayed in list
```

### Backend Voice Processing Flow
```
Receive audio file from client
          ↓
Validate audio (check file size, format)
          ↓
Store temporarily in /tmp or stream to Gemini
          ↓
Call Gemini Audio API (multimodal API with audio support)
          ↓
Send system prompt: "Extract task information from this audio. 
                     Return JSON with: title, description, priority, 
                     due_date (if mentioned), is_recurring, 
                     recurring_frequency, subtasks (array)"
          ↓
Gemini processes and returns structured JSON
          ↓
Validate returned JSON structure
          ↓
Return to frontend for preview
          ↓
Delete temporary audio file
```

### Gemini Prompt Example
```
You are a task extraction assistant. Analyze the provided audio and extract 
task information. Return a JSON object with:

{
  "title": "string - the main task",
  "description": "string or null - additional details",
  "priority": "high|medium|low - inferred from urgency",
  "due_date": "ISO 8601 date or null - if mentioned",
  "is_recurring": "boolean",
  "recurring_frequency": "daily|weekly|biweekly|monthly|yearly|null",
  "subtasks": ["array of strings - if user mentioned steps"],
  "resources": ["array of URLs or document names mentioned"],
  "confidence": "number 0-100 - how confident you are about the extraction"
}

Be conservative: if unsure about a field, set it to null.
```

### Getting Started Checklist

- [ ] Create GitHub repository (monorepo with `/frontend` and `/api` folders)
- [ ] Set up Node.js/npm project structure for both frontend and backend
- [ ] Initialize TypeScript configuration
- [ ] Set up frontend React app with Vite
- [ ] Configure GitHub Actions for automated deployments
- [ ] Set up Vercel account and connect GitHub repo
- [ ] Create PostgreSQL database (Railway or Neon)
- [ ] Configure Google OAuth app and get credentials
- [ ] **Create Gemini API project and get API key**
- [ ] Set up environment variables in Vercel dashboard
- [ ] Design initial UI mockups (Figma)
- [ ] Create data flow diagrams
- [ ] Plan API response formats (JSON schema)
- [ ] Set up linting/formatting (ESLint, Prettier)
- [ ] Enable GitHub Pages in repository settings
- [ ] Configure custom domain (optional)

# To-Do List Web App

A modern, mobile-first to-do list application with voice input via Google Gemini, dark theme, and neon accents.

## Features

- ✅ Task management with subtasks
- 🔄 Recurring tasks (daily, weekly, monthly, yearly)
- 🎤 Voice input powered by Google Gemini
- 📱 Mobile-first responsive design
- 🌙 Dark theme with neon accents
- 🔐 OAuth 2.0 authentication via Google
- 🔗 Resource management (links and documents)

## Project Structure

```
todo-app/
├── frontend/          # React + TypeScript + Tailwind CSS
├── api/              # Node.js + Express backend (Vercel serverless)
├── package.json      # Monorepo configuration
└── README.md
```

## Prerequisites

- Node.js 18+ and npm/yarn
- PostgreSQL database
- Google OAuth credentials
- Google Gemini API key
- GitHub account

## Setup Instructions

### 1. Clone and Install Dependencies

```bash
git clone https://github.com/yourusername/todo-app.git
cd todo-app
npm install
```

### 2. Environment Variables

Create `.env.local` files in both `frontend/` and `api/` directories:

```bash
cp .env.example frontend/.env.local
cp .env.example api/.env.local
```

Edit both `.env.local` files with your credentials.

### 3. Database Setup

```bash
cd api
npx prisma migrate dev --name init
cd ..
```

### 4. Run Development Servers

```bash
npm run dev
```

- Frontend: http://localhost:5173
- Backend API: http://localhost:3001/api

## Deployment

### Frontend (GitHub Pages)
The frontend builds and deploys automatically via GitHub Actions.

### Backend (Vercel)
Deploy the `api/` directory to Vercel and set environment variables in the Vercel dashboard.

## Technology Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS, Vite
- **Backend**: Node.js, Express, TypeScript, Prisma ORM
- **Database**: PostgreSQL
- **Authentication**: Google OAuth 2.0, JWT
- **AI**: Google Gemini API

## Contributing

Feel free to submit issues and pull requests.

## License

MIT

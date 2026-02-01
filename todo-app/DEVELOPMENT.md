# Development Setup

## Prerequisites

- Node.js 18+
- npm or yarn
- PostgreSQL (for database)
- Git

## Initial Setup

1. **Clone the repository**
   ```bash
   cd /Users/diane.gordon/personal/todo-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   - Backend: `api/.env.local`
   - Frontend: `frontend/.env.local`
   
   Use `.env.example` as a template.

4. **Set up the database**
   
   First, install PostgreSQL locally or use a cloud service:
   - **Local**: `brew install postgresql`
   - **Cloud**: Railway, Neon, or AWS RDS
   
   Then run migrations:
   ```bash
   npm run prisma:migrate --workspace=api
   ```

5. **Get required credentials**
   
   - **Google OAuth**: 
     1. Go to https://console.cloud.google.com
     2. Create a new project
     3. Enable Google+ API
     4. Create OAuth 2.0 credentials (Web application)
     5. Copy Client ID and Client Secret
   
   - **Gemini API**:
     1. Go to https://makersuite.google.com/app/apikey
     2. Create new API key
     3. Copy the key

6. **Start development servers**
   ```bash
   npm run dev
   ```
   
   - Frontend: http://localhost:5173
   - Backend: http://localhost:3001

## Project Structure

```
todo-app/
├── frontend/
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── pages/         # Page components
│   │   ├── services/      # API clients
│   │   ├── types/         # TypeScript types
│   │   ├── context/       # React context
│   │   ├── styles/        # CSS and Tailwind
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── vite.config.ts
│   ├── tailwind.config.js
│   └── package.json
│
├── api/
│   ├── src/
│   │   ├── routes/        # API routes
│   │   ├── controllers/   # Route handlers
│   │   ├── services/      # Business logic
│   │   ├── middleware/    # Express middleware
│   │   ├── types/         # TypeScript types
│   │   ├── utils/         # Utility functions
│   │   └── index.ts       # Server entry
│   ├── prisma/
│   │   └── schema.prisma  # Database schema
│   └── package.json
│
├── .github/
│   └── workflows/
│       └── deploy.yml     # CI/CD configuration
│
└── package.json           # Monorepo root
```

## Commands

```bash
# Development
npm run dev                # Run both frontend and backend

# Build
npm run build              # Build both projects

# Type checking
npm run type-check         # Check types in both projects

# Linting
npm run lint               # Lint both projects

# Database (api workspace)
npm run prisma:migrate --workspace=api      # Run migrations
npm run prisma:generate --workspace=api     # Generate Prisma client
npm run prisma:studio --workspace=api       # Open Prisma Studio GUI
```

## Troubleshooting

### Database connection issues
- Verify `DATABASE_URL` in `api/.env.local`
- Ensure PostgreSQL is running
- Check credentials

### CORS errors
- Ensure backend CORS is configured correctly
- Verify `FRONTEND_URL` in backend .env
- Verify `VITE_API_URL` in frontend .env

### Module not found errors
- Run `npm install` again
- Check path aliases in `tsconfig.json`
- Ensure build succeeded with `npm run build`

## Next Steps

1. Implement authentication endpoints
2. Build task CRUD endpoints
3. Integrate Gemini API for voice processing
4. Create React components
5. Set up Vercel and GitHub Pages deployment

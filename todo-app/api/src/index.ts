import express, { Request, Response } from 'express'
import cors from 'express-cors'
import dotenv from 'dotenv'
import { errorHandler } from './middleware/auth.js'

dotenv.config()

const app = express()
const port = process.env.PORT || 3001

// Middleware
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Health check
app.get('/api/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', message: 'To-Do API is running' })
})

// TODO: Add routes
// app.use('/api/auth', authRoutes)
// app.use('/api/tasks', taskRoutes)
// app.use('/api/voice', voiceRoutes)

// Error handling
app.use(errorHandler)

// Start server
app.listen(port, () => {
  console.log(`Server is running on port ${port}`)
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`)
})

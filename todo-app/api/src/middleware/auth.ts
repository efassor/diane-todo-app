import { Response, NextFunction } from 'express'
import { AuthenticatedRequest } from '../types/index.js'
import { verifyAccessToken } from '../utils/jwt.js'

export const authenticate = (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): void => {
  const authHeader = req.headers.authorization

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Missing or invalid authorization header' })
    return
  }

  const token = authHeader.slice(7)
  const payload = verifyAccessToken(token)

  if (!payload) {
    res.status(401).json({ error: 'Invalid or expired token' })
    return
  }

  req.userId = payload.id
  req.user = {
    id: payload.id,
    email: payload.email,
    name: '', // Will be fetched from database if needed
  }

  next()
}

export const errorHandler = (
  err: Error,
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): void => {
  console.error('Error:', err)

  res.status(500).json({
    error: 'Internal server error',
    message: process.env.NODE_ENV === 'development' ? err.message : undefined,
  })
}

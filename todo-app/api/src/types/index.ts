import { Request } from 'express'

export interface AuthenticatedRequest extends Request {
  userId?: string
  user?: {
    id: string
    email: string
    name: string
  }
}

export interface VoiceTranscriptionResponse {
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

export interface JWTPayload {
  id: string
  email: string
  iat?: number
  exp?: number
}

export interface GoogleOAuthToken {
  access_token: string
  expires_in: number
  refresh_token?: string
  scope: string
  token_type: string
  id_token: string
}

export interface User {
  id: string
  email: string
  name: string
  avatar?: string
}

export interface Task {
  id: string
  userId: string
  title: string
  description?: string
  status: 'active' | 'completed' | 'archived'
  type: 'persistent' | 'recurring'
  priority: 'low' | 'medium' | 'high'
  dueDate?: string
  completedAt?: string
  createdAt: string
  updatedAt: string
  recurringPatternId?: string
  subtasks?: Subtask[]
  resources?: Resource[]
}

export interface Subtask {
  id: string
  taskId: string
  title: string
  status: 'pending' | 'completed'
  order: number
  completedAt?: string
  createdAt: string
  updatedAt: string
}

export interface Resource {
  id: string
  taskId: string
  type: 'link' | 'document' | 'note'
  title: string
  url: string
  description?: string
  createdAt: string
  updatedAt: string
}

export interface RecurringPattern {
  id: string
  taskId: string
  frequency: 'daily' | 'weekly' | 'biweekly' | 'monthly' | 'yearly'
  dayOfWeek?: number[]
  dayOfMonth?: number
  endDate?: string
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export interface VoiceTaskInput {
  title: string
  description?: string
  priority: 'low' | 'medium' | 'high'
  dueDate?: string
  isRecurring: boolean
  recurringFrequency?: 'daily' | 'weekly' | 'monthly' | 'yearly'
  subtasks?: string[]
  resources?: string[]
  confidence: number
}

import { GoogleGenerativeAI } from '@google-ai/generativeai'
import { VoiceTranscriptionResponse } from '../types/index.js'

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '')

export const processVoiceToTask = async (
  audioBuffer: Buffer,
  mimeType: string
): Promise<VoiceTranscriptionResponse> => {
  const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' })

  const base64Audio = audioBuffer.toString('base64')

  const prompt = `You are a task extraction assistant. Analyze the provided audio and extract task information. 
  Return a JSON object with ONLY these fields (no additional fields):
  {
    "title": "string - the main task (required)",
    "description": "string or null - additional details",
    "priority": "high|medium|low - inferred from urgency",
    "dueDate": "ISO 8601 date or null - if mentioned",
    "isRecurring": "boolean",
    "recurringFrequency": "daily|weekly|biweekly|monthly|yearly|null",
    "subtasks": ["array of strings - if user mentioned steps"],
    "resources": ["array of URLs or document names mentioned"],
    "confidence": "number 0-100 - how confident you are about the extraction"
  }
  
  Be conservative: if unsure about a field, set it to null.
  Return ONLY valid JSON, no other text.`

  const result = await model.generateContent([
    {
      inlineData: {
        data: base64Audio,
        mimeType: mimeType,
      },
    },
    prompt,
  ])

  const response = result.response.text()
  
  // Extract JSON from response
  const jsonMatch = response.match(/\{[\s\S]*\}/)
  if (!jsonMatch) {
    throw new Error('Failed to extract JSON from Gemini response')
  }

  const parsed = JSON.parse(jsonMatch[0])

  return {
    title: parsed.title || 'Untitled Task',
    description: parsed.description || undefined,
    priority: parsed.priority || 'medium',
    dueDate: parsed.dueDate || undefined,
    isRecurring: parsed.isRecurring || false,
    recurringFrequency: parsed.recurringFrequency || undefined,
    subtasks: parsed.subtasks || [],
    resources: parsed.resources || [],
    confidence: parsed.confidence || 0,
  }
}

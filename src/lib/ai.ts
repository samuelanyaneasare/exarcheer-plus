import { GoogleGenerativeAI } from '@google/generative-ai'

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_GEMINI_API_KEY!)

export interface QuestionGenerationRequest {
  topic: string
  difficulty: 'EASY' | 'MEDIUM' | 'HARD'
  course: string
  questionType?: 'MULTIPLE_CHOICE' | 'TRUE_FALSE'
}

export interface GeneratedQuestion {
  text: string
  options: string[]
  correctIndex: number
  explanation?: string
}

export async function generateQuestion(request: QuestionGenerationRequest): Promise<GeneratedQuestion> {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-pro' })

    const prompt = `
Generate a ${request.difficulty.toLowerCase()} multiple-choice question about "${request.topic}" for a ${request.course} course.

Requirements:
- Create a clear, well-formatted question
- Provide exactly 4 answer options (A, B, C, D)
- Mark the correct answer
- Make sure the question is appropriate for ${request.difficulty} difficulty level
- Ensure the question is relevant to ${request.course}

Format your response as JSON:
{
  "question": "Your question text here?",
  "options": ["Option A", "Option B", "Option C", "Option D"],
  "correctIndex": 0,
  "explanation": "Brief explanation of why this is the correct answer"
}

Note: correctIndex should be 0 for option A, 1 for option B, 2 for option C, 3 for option D.
`

    const result = await model.generateContent(prompt)
    const response = await result.response
    const text = response.text()
    
    // Extract JSON from the response
    const jsonMatch = text.match(/\{[\s\S]*\}/)
    if (!jsonMatch) {
      throw new Error('Failed to parse AI response')
    }
    
    const parsed = JSON.parse(jsonMatch[0])
    
    return {
      text: parsed.question,
      options: parsed.options,
      correctIndex: parsed.correctIndex,
      explanation: parsed.explanation
    }
  } catch (error) {
    console.error('Error generating question:', error)
    throw new Error('Failed to generate question')
  }
}

export async function generateMultipleQuestions(
  request: QuestionGenerationRequest,
  count: number = 5
): Promise<GeneratedQuestion[]> {
  const questions: GeneratedQuestion[] = []
  
  for (let i = 0; i < count; i++) {
    try {
      const question = await generateQuestion(request)
      questions.push(question)
    } catch (error) {
      console.error(`Failed to generate question ${i + 1}:`, error)
    }
  }
  
  return questions
} 
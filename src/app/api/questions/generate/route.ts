import { NextRequest, NextResponse } from 'next/server'
import { verifyToken } from '@/lib/auth'
import { generateQuestion } from '@/lib/ai'

export async function POST(request: NextRequest) {
  try {
    const authHeader = request.headers.get('authorization')
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json(
        { message: 'Unauthorized' },
        { status: 401 }
      )
    }

    const token = authHeader.substring(7)
    const user = verifyToken(token)

    if (!user) {
      return NextResponse.json(
        { message: 'Invalid token' },
        { status: 401 }
      )
    }

    const { topic, difficulty, course } = await request.json()

    if (!topic || !difficulty || !course) {
      return NextResponse.json(
        { message: 'Topic, difficulty, and course are required' },
        { status: 400 }
      )
    }

    // Generate question using AI
    const generatedQuestion = await generateQuestion({
      topic,
      difficulty,
      course,
    })

    return NextResponse.json({
      message: 'Question generated successfully',
      question: generatedQuestion,
    })
  } catch (error) {
    console.error('Question generation error:', error)
    return NextResponse.json(
      { message: 'Failed to generate question' },
      { status: 500 }
    )
  }
} 
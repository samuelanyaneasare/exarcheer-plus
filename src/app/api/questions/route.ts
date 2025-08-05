import { NextRequest, NextResponse } from 'next/server'
import { verifyToken } from '@/lib/auth'
import { prisma } from '@/lib/db'

export async function GET(request: NextRequest) {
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

    const { searchParams } = new URL(request.url)
    const courseId = searchParams.get('courseId')
    const difficulty = searchParams.get('difficulty')
    const isAIGenerated = searchParams.get('isAIGenerated')

    const where: any = { userId: user.id }

    if (courseId) where.courseId = courseId
    if (difficulty) where.difficulty = difficulty
    if (isAIGenerated !== null) where.isAIGenerated = isAIGenerated === 'true'

    const questions = await prisma.question.findMany({
      where,
      include: {
        course: {
          include: {
            program: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    })

    return NextResponse.json(questions)
  } catch (error) {
    console.error('Get questions error:', error)
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    )
  }
}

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

    const { text, options, correctIndex, courseId, difficulty, isAIGenerated } = await request.json()

    if (!text || !options || correctIndex === undefined || !courseId) {
      return NextResponse.json(
        { message: 'Text, options, correctIndex, and courseId are required' },
        { status: 400 }
      )
    }

    const question = await prisma.question.create({
      data: {
        text,
        options,
        correctIndex,
        courseId,
        difficulty: difficulty || 'MEDIUM',
        isAIGenerated: isAIGenerated || false,
        userId: user.id,
      },
      include: {
        course: {
          include: {
            program: true,
          },
        },
      },
    })

    return NextResponse.json({
      message: 'Question created successfully',
      question,
    })
  } catch (error) {
    console.error('Create question error:', error)
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    )
  }
} 
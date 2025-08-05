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

    // Fetch user's exams and questions
    const [totalExams, totalQuestions] = await Promise.all([
      prisma.exam.count({
        where: { userId: user.id }
      }),
      prisma.question.count({
        where: { userId: user.id }
      })
    ])

    // Fetch recent activity (last 5 activities)
    const recentActivity = await prisma.question.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: 'desc' },
      take: 5,
      select: {
        id: true,
        text: true,
        createdAt: true,
        isAIGenerated: true,
      }
    })

    const activityData = recentActivity.map(question => ({
      id: question.id,
      type: 'question_added' as const,
      title: `Added ${question.isAIGenerated ? 'AI-generated' : 'manual'} question`,
      date: question.createdAt.toLocaleDateString(),
    }))

    return NextResponse.json({
      totalExams,
      totalQuestions,
      recentActivity: activityData,
    })
  } catch (error) {
    console.error('Dashboard error:', error)
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    )
  }
} 
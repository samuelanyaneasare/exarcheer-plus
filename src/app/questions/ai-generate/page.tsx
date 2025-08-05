'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Brain, Save, RefreshCw, ArrowLeft } from 'lucide-react'
import Link from 'next/link'

interface GeneratedQuestion {
  text: string
  options: string[]
  correctIndex: number
  explanation?: string
}

export default function AIGeneratePage() {
  const [formData, setFormData] = useState({
    topic: '',
    difficulty: 'MEDIUM' as 'EASY' | 'MEDIUM' | 'HARD',
    course: '',
  })
  const [generatedQuestion, setGeneratedQuestion] = useState<GeneratedQuestion | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()

  const handleGenerate = async () => {
    if (!formData.topic || !formData.course) {
      setError('Please fill in all required fields')
      return
    }

    setIsGenerating(true)
    setError('')

    try {
      const token = localStorage.getItem('token')
      const response = await fetch('/api/questions/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Failed to generate question')
      }

      setGeneratedQuestion(data.question)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to generate question')
    } finally {
      setIsGenerating(false)
    }
  }

  const handleSave = async () => {
    if (!generatedQuestion) return

    setIsSaving(true)
    setError('')

    try {
      const token = localStorage.getItem('token')
      const response = await fetch('/api/questions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...generatedQuestion,
          courseId: 'temp-course-id', // This should come from form or user's courses
          isAIGenerated: true,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Failed to save question')
      }

      // Redirect to questions page
      router.push('/questions')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save question')
    } finally {
      setIsSaving(false)
    }
  }

  const handleRegenerate = () => {
    setGeneratedQuestion(null)
    handleGenerate()
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/dashboard">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Dashboard
              </Link>
            </Button>
            <div className="flex items-center space-x-2">
              <Brain className="h-6 w-6 text-blue-600" />
              <span className="text-xl font-bold text-gray-900">AI Question Generation</span>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Form Section */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Brain className="h-5 w-5" />
                <span>Generate AI Question</span>
              </CardTitle>
              <CardDescription>
                Provide details about the topic and difficulty level for AI-generated questions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="topic">Topic *</Label>
                  <Input
                    id="topic"
                    placeholder="e.g., Binary Search Trees"
                    value={formData.topic}
                    onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="difficulty">Difficulty</Label>
                  <select
                    id="difficulty"
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    value={formData.difficulty}
                    onChange={(e) => setFormData({ ...formData, difficulty: e.target.value as 'EASY' | 'MEDIUM' | 'HARD' })}
                  >
                    <option value="EASY">Easy</option>
                    <option value="MEDIUM">Medium</option>
                    <option value="HARD">Hard</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="course">Course *</Label>
                  <Input
                    id="course"
                    placeholder="e.g., Data Structures"
                    value={formData.course}
                    onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                  />
                </div>
              </div>

              {error && (
                <div className="mt-4 p-3 text-sm text-red-600 bg-red-50 border border-red-200 rounded-md">
                  {error}
                </div>
              )}

              <div className="mt-6">
                <Button 
                  onClick={handleGenerate}
                  disabled={isGenerating}
                  className="w-full md:w-auto"
                >
                  {isGenerating ? (
                    <>
                      <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Brain className="mr-2 h-4 w-4" />
                      Generate Question
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Generated Question Preview */}
          {generatedQuestion && (
            <Card>
              <CardHeader>
                <CardTitle>Generated Question Preview</CardTitle>
                <CardDescription>
                  Review the AI-generated question before saving
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Question Text */}
                  <div>
                    <Label className="text-base font-medium">Question</Label>
                    <div className="mt-2 p-4 bg-gray-50 rounded-md">
                      <p className="text-gray-900">{generatedQuestion.text}</p>
                    </div>
                  </div>

                  {/* Options */}
                  <div>
                    <Label className="text-base font-medium">Options</Label>
                    <div className="mt-2 space-y-2">
                      {generatedQuestion.options.map((option, index) => (
                        <div
                          key={index}
                          className={`p-3 rounded-md border ${
                            index === generatedQuestion.correctIndex
                              ? 'bg-green-50 border-green-200'
                              : 'bg-gray-50 border-gray-200'
                          }`}
                        >
                          <div className="flex items-center space-x-3">
                            <span className="font-medium text-gray-600">
                              {String.fromCharCode(65 + index)}.
                            </span>
                            <span className="text-gray-900">{option}</span>
                            {index === generatedQuestion.correctIndex && (
                              <span className="text-green-600 text-sm font-medium">
                                ✓ Correct Answer
                              </span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Explanation */}
                  {generatedQuestion.explanation && (
                    <div>
                      <Label className="text-base font-medium">Explanation</Label>
                      <div className="mt-2 p-4 bg-blue-50 rounded-md">
                        <p className="text-gray-900">{generatedQuestion.explanation}</p>
                      </div>
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="flex space-x-4">
                    <Button
                      onClick={handleSave}
                      disabled={isSaving}
                      className="flex-1"
                    >
                      {isSaving ? (
                        <>
                          <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                          Saving...
                        </>
                      ) : (
                        <>
                          <Save className="mr-2 h-4 w-4" />
                          Save to Question Bank
                        </>
                      )}
                    </Button>
                    <Button
                      onClick={handleRegenerate}
                      variant="outline"
                      disabled={isGenerating}
                    >
                      <RefreshCw className="mr-2 h-4 w-4" />
                      Regenerate
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
} 
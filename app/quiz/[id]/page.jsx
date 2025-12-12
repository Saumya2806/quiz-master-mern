'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Label } from '@/components/ui/label'
import { ArrowLeft, Clock, CheckCircle } from 'lucide-react'
import Navbar from '@/components/Navbar'

export default function QuizPage({ params }) {
  const [quiz, setQuiz] = useState(null)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState([])
  const [selectedAnswer, setSelectedAnswer] = useState('')
  const [loading, setLoading] = useState(true)
  const [submitted, setSubmitted] = useState(false)
  const [results, setResults] = useState(null)
  const [timeLeft, setTimeLeft] = useState(300) // 5 minutes
  const [quizId, setQuizId] = useState(null)

  useEffect(() => {
    // Handle params whether it's a Promise or regular object
    const resolveParams = async () => {
      let resolvedParams = params
      
      // Check if params is a Promise
      if (params && typeof params.then === 'function') {
        resolvedParams = await params
      }
      
      setQuizId(resolvedParams.id)
    }
    
    resolveParams()
  }, [params])

  useEffect(() => {
    if (quizId) {
      fetchQuiz()
    }
  }, [quizId])

  useEffect(() => {
    if (quiz && !submitted) {
      const timer = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            handleSubmitQuiz()
            return 0
          }
          return prev - 1
        })
      }, 1000)

      return () => clearInterval(timer)
    }
  }, [quiz, submitted])

  const fetchQuiz = async () => {
    try {
      console.log('Fetching quiz with ID:', quizId)
      const response = await fetch(`/api/quizzes/${quizId}`)
      
      if (!response.ok) {
        console.error('Failed to fetch quiz:', response.status)
        return
      }
      
      const data = await response.json()
      console.log('Quiz loaded:', data.title, 'with', data.questions?.length || 0, 'questions')
      
      if (!data.questions || data.questions.length === 0) {
        console.error('Quiz has no questions')
        return
      }
      
      setQuiz(data)
      // Initialize answers array with -1 (no answer selected)
      setAnswers(new Array(data.questions.length).fill(-1))
    } catch (error) {
      console.error('Error fetching quiz:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleAnswerSelect = (answerIndex) => {
    setSelectedAnswer(answerIndex)
  }

  const handleNextQuestion = () => {
    const newAnswers = [...answers]
    newAnswers[currentQuestion] = parseInt(selectedAnswer)
    setAnswers(newAnswers)
    
    if (currentQuestion < quiz.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
      // Set selected answer for next question if it exists
      const nextAnswer = answers[currentQuestion + 1]
      setSelectedAnswer(nextAnswer !== -1 ? nextAnswer.toString() : '')
    }
  }

  const handlePreviousQuestion = () => {
    const newAnswers = [...answers]
    newAnswers[currentQuestion] = parseInt(selectedAnswer)
    setAnswers(newAnswers)
    
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
      // Set selected answer for previous question if it exists
      const prevAnswer = answers[currentQuestion - 1]
      setSelectedAnswer(prevAnswer !== -1 ? prevAnswer.toString() : '')
    }
  }

  const handleSubmitQuiz = async () => {
    const finalAnswers = [...answers]
    if (selectedAnswer !== '') {
      finalAnswers[currentQuestion] = parseInt(selectedAnswer)
    }
    
    console.log('Submitting quiz with answers:', finalAnswers)
    
    try {
      const response = await fetch('/api/submit-quiz', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          quizId: quizId,
          answers: finalAnswers
        })
      })
      
      if (!response.ok) {
        console.error('Failed to submit quiz:', response.status)
        const errorData = await response.json()
        console.error('Error details:', errorData)
        return
      }
      
      const result = await response.json()
      console.log('Quiz submission result:', result)
      setResults(result)
      setSubmitted(true)
    } catch (error) {
      console.error('Error submitting quiz:', error)
    }
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading quiz...</p>
        </div>
      </div>
    )
  }

  if (!quiz || !quiz.questions || quiz.questions.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardContent className="p-6 text-center">
            <h2 className="text-xl font-bold text-red-600 mb-2">Quiz Not Found</h2>
            <p className="text-gray-600 mb-4">The quiz you're looking for doesn't exist or has no questions.</p>
            <Button onClick={() => window.location.href = '/'}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (submitted && results) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
        <div className="max-w-2xl mx-auto">
          <Card>
            <CardHeader className="text-center">
              <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
              <CardTitle className="text-2xl">Quiz Completed!</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center">
                <div className="text-4xl font-bold text-blue-600 mb-2">
                  {results.percentage}%
                </div>
                <p className="text-gray-600">
                  You scored {results.score} out of {results.totalQuestions} questions correctly
                </p>
              </div>
              
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Results Breakdown:</h3>
                {quiz.questions.map((question, index) => {
                  const result = results.results && results.results[index]
                  // Add safety check for result
                  if (!result) return null
                  
                  return (
                    <div key={question.id} className="border rounded-lg p-4">
                      <p className="font-medium mb-2">Q{index + 1}: {question.question}</p>
                      <div className="flex flex-col space-y-2">
                        <div className="flex items-center space-x-2">
                          <span className={`px-2 py-1 rounded text-sm ${
                            result.isCorrect ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                          }`}>
                            {result.isCorrect ? 'Correct' : 'Incorrect'}
                          </span>
                        </div>
                        <div className="text-sm text-gray-600">
                          <div>Your answer: {result.userAnswer !== undefined && result.userAnswer !== -1 
                            ? question.options[result.userAnswer] || 'Invalid answer' 
                            : 'No answer'}</div>
                          {!result.isCorrect && (
                            <div className="text-green-600 font-medium">
                              Correct answer: {question.options[result.correctAnswer] || 'Unknown'}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
              
              <div className="flex space-x-4">
                <Button onClick={() => window.location.href = '/'} className="flex-1">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Home
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => window.location.reload()} 
                  className="flex-1"
                >
                  Retake Quiz
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  const progress = ((currentQuestion + 1) / quiz.questions.length) * 100
  const currentQ = quiz.questions[currentQuestion]

  // Safety check for current question
  if (!currentQ) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardContent className="p-6 text-center">
            <h2 className="text-xl font-bold text-red-600 mb-2">Question Not Found</h2>
            <p className="text-gray-600 mb-4">There was an error loading the current question.</p>
            <Button onClick={() => window.location.href = '/'}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Navbar />
      <div className="max-w-2xl mx-auto p-4">
        {/* Header */}
        <div className="mb-6">
          <Button 
            variant="ghost" 
            onClick={() => window.location.href = '/'}
            className="mb-4"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
          </Button>
          
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold text-gray-900">{quiz.title}</h1>
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <Clock className="h-4 w-4" />
              <span className={timeLeft < 60 ? 'text-red-600 font-bold' : ''}>
                {formatTime(timeLeft)}
              </span>
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between text-sm text-gray-600">
              <span>Question {currentQuestion + 1} of {quiz.questions.length}</span>
              <span>{Math.round(progress)}% Complete</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        </div>

        {/* Question Card */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">
              {currentQ.question}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <RadioGroup value={selectedAnswer} onValueChange={handleAnswerSelect}>
              {currentQ.options && currentQ.options.map((option, index) => (
                <div key={index} className="flex items-center space-x-2 p-3 rounded-lg border hover:bg-gray-50">
                  <RadioGroupItem value={index.toString()} id={`option-${index}`} />
                  <Label htmlFor={`option-${index}`} className="flex-1 cursor-pointer">
                    {option}
                  </Label>
                </div>
              ))}
            </RadioGroup>
            
            <div className="flex justify-between pt-4">
              <Button 
                variant="outline" 
                onClick={handlePreviousQuestion}
                disabled={currentQuestion === 0}
              >
                Previous
              </Button>
              
              {currentQuestion === quiz.questions.length - 1 ? (
                <Button 
                  onClick={handleSubmitQuiz}
                  className="bg-green-600 hover:bg-green-700"
                >
                  Submit Quiz
                </Button>
              ) : (
                <Button 
                  onClick={handleNextQuestion}
                >
                  Next
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

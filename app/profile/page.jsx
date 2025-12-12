'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { User, Trophy, BookOpen, Calendar, Award, TrendingUp, ArrowLeft } from 'lucide-react'
import Navbar from '@/components/Navbar'

export default function ProfilePage() {
  const [user, setUser] = useState(null)
  const [quizHistory, setQuizHistory] = useState([])
  const [stats, setStats] = useState({
    totalQuizzes: 0,
    averageScore: 0,
    bestScore: 0,
    totalQuestions: 0,
    correctAnswers: 0
  })

  useEffect(() => {
    // Check if user is logged in
    const savedUser = localStorage.getItem('user')
    if (savedUser) {
      setUser(JSON.parse(savedUser))
      loadUserData()
    } else {
      // Redirect to login if not authenticated
      window.location.href = '/login'
    }
  }, [])

  const loadUserData = () => {
    // Simulate loading user quiz history and stats
    // In a real app, this would fetch from your backend
    const mockQuizHistory = [
      {
        id: 1,
        title: "JavaScript Fundamentals",
        score: 85,
        totalQuestions: 3,
        correctAnswers: 3,
        completedAt: "2024-01-15T10:30:00Z",
        timeTaken: "4:32"
      },
      {
        id: 2,
        title: "React Basics",
        score: 75,
        totalQuestions: 2,
        correctAnswers: 2,
        completedAt: "2024-01-14T14:20:00Z",
        timeTaken: "3:15"
      },
      {
        id: 1,
        title: "JavaScript Fundamentals",
        score: 67,
        totalQuestions: 3,
        correctAnswers: 2,
        completedAt: "2024-01-13T09:45:00Z",
        timeTaken: "5:10"
      }
    ]

    setQuizHistory(mockQuizHistory)

    // Calculate stats
    const totalQuizzes = mockQuizHistory.length
    const totalQuestions = mockQuizHistory.reduce((sum, quiz) => sum + quiz.totalQuestions, 0)
    const correctAnswers = mockQuizHistory.reduce((sum, quiz) => sum + quiz.correctAnswers, 0)
    const averageScore = Math.round(mockQuizHistory.reduce((sum, quiz) => sum + quiz.score, 0) / totalQuizzes)
    const bestScore = Math.max(...mockQuizHistory.map(quiz => quiz.score))

    setStats({
      totalQuizzes,
      averageScore,
      bestScore,
      totalQuestions,
      correctAnswers
    })
  }

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-green-600 bg-green-100'
    if (score >= 60) return 'text-yellow-600 bg-yellow-100'
    return 'text-red-600 bg-red-100'
  }

  const getPerformanceLevel = (score) => {
    if (score >= 90) return { level: 'Excellent', color: 'text-green-600' }
    if (score >= 80) return { level: 'Good', color: 'text-blue-600' }
    if (score >= 70) return { level: 'Average', color: 'text-yellow-600' }
    return { level: 'Needs Improvement', color: 'text-red-600' }
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading profile...</p>
        </div>
      </div>
    )
  }

  const performance = getPerformanceLevel(stats.averageScore)
  const accuracyPercentage = stats.totalQuestions > 0 ? Math.round((stats.correctAnswers / stats.totalQuestions) * 100) : 0

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Navbar />
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <Button 
          variant="ghost" 
          onClick={() => window.location.href = '/'}
          className="mb-6"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Home
        </Button>

        {/* Profile Header */}
        <div className="mb-8">
          <Card>
            <CardContent className="p-8">
              <div className="flex flex-col md:flex-row items-center md:items-start space-y-4 md:space-y-0 md:space-x-6">
                <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                  <User className="h-12 w-12 text-white" />
                </div>
                <div className="text-center md:text-left flex-1">
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">{user.username}</h1>
                  <p className="text-gray-600 mb-4">{user.email}</p>
                  <div className="flex flex-wrap justify-center md:justify-start gap-2">
                    <Badge variant="secondary" className="flex items-center space-x-1">
                      <Trophy className="h-3 w-3" />
                      <span>Quiz Taker</span>
                    </Badge>
                    <Badge variant="outline" className={performance.color}>
                      {performance.level}
                    </Badge>
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">{stats.totalQuizzes}</div>
                  <div className="text-sm text-gray-600">Quizzes Completed</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <TrendingUp className="h-6 w-6 text-blue-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Average Score</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.averageScore}%</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <Award className="h-6 w-6 text-green-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Best Score</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.bestScore}%</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <BookOpen className="h-6 w-6 text-purple-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Questions Answered</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.totalQuestions}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                  <Trophy className="h-6 w-6 text-yellow-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Accuracy</p>
                  <p className="text-2xl font-bold text-gray-900">{accuracyPercentage}%</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Performance Chart */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Performance Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Overall Accuracy</span>
                    <span>{accuracyPercentage}%</span>
                  </div>
                  <Progress value={accuracyPercentage} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Average Score</span>
                    <span>{stats.averageScore}%</span>
                  </div>
                  <Progress value={stats.averageScore} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Quiz Completion Rate</span>
                    <span>100%</span>
                  </div>
                  <Progress value={100} className="h-2" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button 
                className="w-full justify-start" 
                variant="outline"
                onClick={() => window.location.href = '/'}
              >
                <BookOpen className="h-4 w-4 mr-2" />
                Take New Quiz
              </Button>
              <Button 
                className="w-full justify-start" 
                variant="outline"
                onClick={() => window.location.href = '/admin'}
              >
                <Trophy className="h-4 w-4 mr-2" />
                Create Quiz
              </Button>
              <Button 
                className="w-full justify-start" 
                variant="outline"
                onClick={() => window.location.href = '/about'}
              >
                <User className="h-4 w-4 mr-2" />
                About QuizMaster
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Quiz History */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Calendar className="h-5 w-5" />
              <span>Quiz History</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {quizHistory.length === 0 ? (
              <div className="text-center py-8">
                <BookOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">No quizzes completed yet</p>
                <Button 
                  className="mt-4"
                  onClick={() => window.location.href = '/'}
                >
                  Take Your First Quiz
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                {quizHistory.map((quiz, index) => (
                  <div key={index} className="border rounded-lg p-4 hover:bg-gray-50 transition-colors">
                    <div className="flex flex-col md:flex-row md:items-center justify-between space-y-2 md:space-y-0">
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900">{quiz.title}</h3>
                        <div className="flex items-center space-x-4 text-sm text-gray-600 mt-1">
                          <span>Completed: {new Date(quiz.completedAt).toLocaleDateString()}</span>
                          <span>Time: {quiz.timeTaken}</span>
                          <span>{quiz.correctAnswers}/{quiz.totalQuestions} correct</span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Badge className={`${getScoreColor(quiz.score)} border-0`}>
                          {quiz.score}%
                        </Badge>
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => window.location.href = `/quiz/${quiz.id}`}
                        >
                          Retake
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

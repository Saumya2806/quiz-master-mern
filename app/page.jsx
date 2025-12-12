'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { BookOpen, Users, Trophy, RefreshCw, AlertCircle, Code, Beaker, Globe, Calculator, Clock, MapPin } from 'lucide-react'
import { Alert, AlertDescription } from '@/components/ui/alert'
import Navbar from '@/components/Navbar'

export default function HomePage() {
  const [quizzes, setQuizzes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')

  useEffect(() => {
    fetchQuizzes()
  }, [])

  const fetchQuizzes = async () => {
    try {
      setLoading(true)
      setError('')
      console.log('Frontend: Fetching quizzes...')
      
      const response = await fetch('/api/quizzes', {
        cache: 'no-store',
        headers: {
          'Cache-Control': 'no-cache'
        }
      })
      
      console.log('Frontend: Response status:', response.status)
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ error: 'Unknown error' }))
        console.error('Frontend: API Error:', errorData)
        throw new Error(errorData.error || `HTTP error! status: ${response.status}`)
      }
      
      const data = await response.json()
      console.log('Frontend: Received', data.length, 'quizzes')
      console.log('Frontend: Quiz categories:', [...new Set(data.map(q => q.category))])
      
      setQuizzes(data)
    } catch (error) {
      console.error('Frontend: Error fetching quizzes:', error)
      setError(`Failed to load quizzes: ${error.message}`)
    } finally {
      setLoading(false)
    }
  }

  const handleRefresh = () => {
    console.log('Frontend: Manual refresh triggered')
    fetchQuizzes()
  }

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'Programming': return Code
      case 'Science': return Beaker
      case 'History': return Clock
      case 'Geography': return MapPin
      case 'Mathematics': return Calculator
      default: return BookOpen
    }
  }

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Beginner': return 'bg-green-100 text-green-800'
      case 'Intermediate': return 'bg-yellow-100 text-yellow-800'
      case 'Advanced': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const categories = ['All', ...new Set(quizzes.map(quiz => quiz.category))]
  const filteredQuizzes = selectedCategory === 'All' 
    ? quizzes 
    : quizzes.filter(quiz => quiz.category === selectedCategory)

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading quizzes...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        {/* Header with Refresh Button */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Available Quizzes</h1>
            <p className="text-gray-600">Choose a quiz to test your knowledge across different subjects</p>
          </div>
          <Button 
            onClick={handleRefresh}
            variant="outline"
            className="flex items-center space-x-2"
            disabled={loading}
          >
            <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </Button>
        </div>

        {/* Error Message */}
        {error && (
          <Alert className="mb-6 border-red-200 bg-red-50">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription className="text-red-800">
              {error}
              <Button 
                onClick={handleRefresh}
                className="mt-2 ml-2 bg-red-600 hover:bg-red-700"
                size="sm"
              >
                Try Again
              </Button>
            </AlertDescription>
          </Alert>
        )}

        {/* Category Filter */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Filter by Category</h2>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
                className={selectedCategory === category ? "bg-blue-600 hover:bg-blue-700" : ""}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <BookOpen className="h-8 w-8 text-blue-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total Quizzes</p>
                  <p className="text-2xl font-bold text-gray-900">{quizzes.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Globe className="h-8 w-8 text-green-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Categories</p>
                  <p className="text-2xl font-bold text-gray-900">{categories.length - 1}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Trophy className="h-8 w-8 text-yellow-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total Questions</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {quizzes.reduce((total, quiz) => total + quiz.questions.length, 0)}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quizzes Grid */}
        <div>
          {filteredQuizzes.length === 0 && !error ? (
            <Card className="text-center py-12">
              <CardContent>
                <BookOpen className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {selectedCategory === 'All' ? 'No Quizzes Available' : `No ${selectedCategory} Quizzes Available`}
                </h3>
                <p className="text-gray-600 mb-6">
                  {selectedCategory === 'All' 
                    ? 'There are no quizzes available at the moment.' 
                    : `There are no quizzes in the ${selectedCategory} category.`
                  }
                </p>
                {selectedCategory !== 'All' && (
                  <Button 
                    onClick={() => setSelectedCategory('All')}
                    variant="outline"
                  >
                    View All Quizzes
                  </Button>
                )}
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredQuizzes.map((quiz) => {
                const CategoryIcon = getCategoryIcon(quiz.category)
                return (
                  <Card key={quiz.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex items-center space-x-2 mb-2">
                          <CategoryIcon className="h-5 w-5 text-blue-600" />
                          <Badge variant="outline" className="text-xs">
                            {quiz.category}
                          </Badge>
                          <Badge className={`text-xs ${getDifficultyColor(quiz.difficulty)}`}>
                            {quiz.difficulty}
                          </Badge>
                        </div>
                        <Badge variant="secondary">
                          {quiz.questions.length} Questions
                        </Badge>
                      </div>
                      <CardTitle className="text-xl">{quiz.title}</CardTitle>
                      <CardDescription>{quiz.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center justify-between">
                        <div className="text-sm text-gray-500">
                          Created: {new Date(quiz.createdAt).toLocaleDateString()}
                        </div>
                        <Button 
                          onClick={() => window.location.href = `/quiz/${quiz.id}`}
                          className="bg-blue-600 hover:bg-blue-700"
                        >
                          Start Quiz
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

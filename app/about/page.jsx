import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { BookOpen, Users, Trophy, Target, Heart, Zap } from 'lucide-react'
import Navbar from '@/components/Navbar'

export default function AboutPage() {
  const features = [
    {
      icon: BookOpen,
      title: "Interactive Learning",
      description: "Engage with dynamic quizzes designed to enhance your learning experience."
    },
    {
      icon: Users,
      title: "Community Driven",
      description: "Join thousands of learners and quiz creators in our growing community."
    },
    {
      icon: Trophy,
      title: "Achievement System",
      description: "Track your progress and earn achievements as you complete quizzes."
    },
    {
      icon: Target,
      title: "Targeted Learning",
      description: "Focus on specific topics and skills with our categorized quiz system."
    },
    {
      icon: Heart,
      title: "User Friendly",
      description: "Intuitive design that makes learning enjoyable and accessible for everyone."
    },
    {
      icon: Zap,
      title: "Instant Results",
      description: "Get immediate feedback and detailed explanations for every question."
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            About QuizMaster
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            We're on a mission to make learning engaging, accessible, and fun for everyone. 
            Our platform combines the power of interactive quizzes with modern technology 
            to create an unparalleled educational experience.
          </p>
        </div>

        {/* Mission Section */}
        <div className="mb-16">
          <Card className="bg-white/80 backdrop-blur-sm">
            <CardContent className="p-8 md:p-12">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Mission</h2>
                  <p className="text-gray-600 text-lg leading-relaxed mb-6">
                    At QuizMaster, we believe that learning should be interactive, engaging, and 
                    accessible to everyone. We're committed to providing a platform where educators 
                    can create meaningful assessments and learners can test their knowledge in a 
                    supportive environment.
                  </p>
                  <p className="text-gray-600 text-lg leading-relaxed">
                    Whether you're a student preparing for exams, a professional looking to upskill, 
                    or simply someone who loves learning, QuizMaster is designed to help you achieve 
                    your goals through the power of interactive quizzes.
                  </p>
                </div>
                <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg p-8 text-white">
                  <div className="text-center">
                    <BookOpen className="h-16 w-16 mx-auto mb-4 opacity-90" />
                    <h3 className="text-2xl font-bold mb-2">10,000+</h3>
                    <p className="text-blue-100">Questions Created</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Features Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            Why Choose QuizMaster?
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                    <feature.icon className="h-6 w-6 text-blue-600" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Developer Section */}
        <div className="text-center">
          <Card className="bg-white/80 backdrop-blur-sm max-w-2xl mx-auto">
            <CardContent className="p-8">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-white text-2xl font-bold">ST</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Saumya Trivedi</h3>
              <p className="text-blue-600 font-medium mb-3">Aspiring Full Stack Developer</p>
              <p className="text-gray-600 leading-relaxed">
                Passionate about creating innovative web applications and learning new technologies. 
                Currently developing my skills in both frontend and backend development to build 
                comprehensive solutions that make a difference.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

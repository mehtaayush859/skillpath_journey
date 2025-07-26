/* eslint-disable @typescript-eslint/no-unused-vars */
"use client"

import { Link } from "react-router-dom"
import { Target, BookOpen, TrendingUp, Users, CheckCircle, Play, Sparkles, Clock, Shield } from "lucide-react"
import { useState, useEffect } from "react"

export default function Landing() {
  const [isVisible, setIsVisible] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const features = [
    {
      icon: Target,
      title: "Smart Goal Setting",
      description: "Create personalized learning objectives with AI-powered recommendations and milestone tracking",
      color: "from-purple-500 to-indigo-500",
      bgColor: "bg-purple-50",
    },
    {
      icon: BookOpen,
      title: "Structured Learning",
      description: "Break down complex skills into digestible modules with curated resources and guided pathways",
      color: "from-indigo-500 to-blue-500",
      bgColor: "bg-indigo-50",
    },
    {
      icon: TrendingUp,
      title: "Progress Analytics",
      description: "Visualize your growth with detailed insights, completion rates, and learning velocity metrics",
      color: "from-blue-500 to-cyan-500",
      bgColor: "bg-blue-50",
    },
    {
      icon: Users,
      title: "Community Learning",
      description: "Connect with like-minded learners, share achievements, and learn together in study groups",
      color: "from-cyan-500 to-teal-500",
      bgColor: "bg-cyan-50",
    },
  ]

  const stats = [
    { number: "26K+", label: "Active Learners" },
    { number: "150K+", label: "Goals Completed" },
    { number: "98%", label: "Success Rate" },
    { number: "24/7", label: "Support" },
  ]

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <header className="py-6 px-8 md:px-12 lg:px-16 flex items-center justify-between">
        <div className="flex items-center">
          <div className="w-8 h-8 bg-emerald-500 rounded-md flex items-center justify-center mr-2">
            <span className="text-white font-bold">S</span>
          </div>
          <span className="text-xl font-bold text-gray-900">SkillPath</span>
        </div>
        <div className="flex items-center space-x-4">
          <Link to="/login" className="text-gray-700 font-medium hover:text-emerald-500 transition-colors">
            Login
          </Link>
          <Link
            to="/register"
            className="bg-emerald-500 hover:bg-emerald-600 text-white font-medium py-2 px-4 rounded-md transition-colors"
          >
            Sign Up
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center">
        <div className="container mx-auto px-8 md:px-12 lg:px-16 py-16 flex flex-col lg:flex-row items-center">
          {/* Left Column - Text Content */}
          <div className="w-full lg:w-1/2 lg:pr-12 mb-12 lg:mb-0">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-6">
              Build your skills with personalized learning paths
            </h1>
            <p className="text-lg text-gray-600 mb-8">
              Define your goals, track progress and share your journey with others.
            </p>
            <Link
              to="/register"
              className="inline-block bg-emerald-500 hover:bg-emerald-600 text-white font-medium py-3 px-8 rounded-full transition-colors"
            >
              Get Started
            </Link>
          </div>

          {/* Right Column - Image */}
          <div className="w-full lg:w-1/2 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-md">
              <img
                src="/images/hero-illustration.png"
                alt="Person tracking skills on tablet"
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </main>

      {/* Features Section */}
      <section id="features" className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-gray-900">
              Why Choose
              <span className="block text-emerald-500">SkillPath?</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover the features that make learning more effective, engaging, and enjoyable.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
              >
                <div
                  className={`w-14 h-14 ${feature.bgColor} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                >
                  <feature.icon className="w-7 h-7 text-emerald-500" />
                </div>
                <h3 className="text-xl font-semibold mb-4 text-gray-900">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-32">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-white rounded-3xl shadow-2xl p-12">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-gray-900">
              Ready to Start
              <span className="block text-emerald-500">Your Learning Journey?</span>
            </h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Join thousands of learners who are already transforming their careers with SkillPath.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
              <Link to="/register">
                <button className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:from-emerald-600 hover:to-emerald-700 transition-all duration-200 transform hover:scale-105 shadow-xl">
                  Get Started Today
                </button>
              </Link>
              <button className="group text-gray-600 hover:text-gray-900 transition-colors duration-200 flex items-center text-lg font-medium">
                <div className="mr-3 w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow group-hover:scale-110 transform duration-200 border border-emerald-100">
                  <Play className="w-5 h-5 ml-1 text-emerald-500" />
                </div>
                <span>Watch Demo</span>
              </button>
            </div>

            <div className="flex items-center justify-center space-x-8 text-sm text-gray-500">
              <div className="flex items-center">
                <CheckCircle className="w-4 h-4 mr-1 text-green-500" />
                <span>Free to get started</span>
              </div>
              <div className="flex items-center">
                <Clock className="w-4 h-4 mr-1 text-emerald-500" />
                <span>Setup in 2 minutes</span>
              </div>
              <div className="flex items-center">
                <Shield className="w-4 h-4 mr-1 text-blue-500" />
                <span>Secure & Private</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 mb-8">
            <div className="lg:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold text-emerald-500">SkillPath</span>
              </div>
              <p className="text-gray-600 max-w-md">
                Empowering learners worldwide to achieve their goals through structured, engaging, and intelligent
                learning experiences.
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Product</h4>
              <ul className="space-y-2 text-gray-600">
                <li>
                  <a href="#features" className="hover:text-emerald-500 transition-colors">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-emerald-500 transition-colors">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-emerald-500 transition-colors">
                    API
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-emerald-500 transition-colors">
                    Integrations
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Support</h4>
              <ul className="space-y-2 text-gray-600">
                <li>
                  <a href="#" className="hover:text-emerald-500 transition-colors">
                    Help Center
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-emerald-500 transition-colors">
                    Community
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-emerald-500 transition-colors">
                    Contact
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-emerald-500 transition-colors">
                    Status
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row items-center justify-between pt-8 border-t border-gray-200">
            <div className="flex items-center space-x-8 text-gray-500 mb-4 lg:mb-0">
              <span>Privacy Policy</span>
              <span>Terms of Service</span>
              <span>Cookie Policy</span>
            </div>
            <div className="text-gray-500">
              <p>© {new Date().getFullYear()} SkillPath. Built with ❤️ for learners worldwide.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

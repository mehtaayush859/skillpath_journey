"use client"

import type React from "react"
import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import { api } from "../services/api"
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  User,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  Clock,
  Shield,
  Check,
  X,
  Brain,
  Lightbulb,
  Zap,
  Globe,
  BookOpen,
  BarChart3,
  Calendar,
  Rocket,
} from "lucide-react"

export default function Register() {
  const [currentStep, setCurrentStep] = useState(1)
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [selectedGoals, setSelectedGoals] = useState<string[]>([])
  const [experience, setExperience] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [agreeToTerms, setAgreeToTerms] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const navigate = useNavigate()
  const { login } = useAuth()

  const totalSteps = 3

  // Learning goals options
  const learningGoals = [
    { id: "web-dev", label: "Web Development", icon: Globe, color: "bg-blue-100 text-blue-600" },
    { id: "data-science", label: "Data Science", icon: TrendingUp, color: "bg-purple-100 text-purple-600" },
    { id: "design", label: "UI/UX Design", icon: Lightbulb, color: "bg-yellow-100 text-yellow-600" },
    { id: "mobile", label: "Mobile Development", icon: Zap, color: "bg-green-100 text-green-600" },
    { id: "ai-ml", label: "AI & Machine Learning", icon: Brain, color: "bg-red-100 text-red-600" },
    { id: "business", label: "Business Skills", icon: Target, color: "bg-indigo-100 text-indigo-600" },
  ]

  // Experience levels
  const experienceLevels = [
    { id: "beginner", label: "Beginner", description: "Just starting my learning journey" },
    { id: "intermediate", label: "Intermediate", description: "Have some experience, want to level up" },
    { id: "advanced", label: "Advanced", description: "Looking to master advanced concepts" },
  ]

  // Educational quotes
  const quotes = [
    { text: "The beautiful thing about learning is that no one can take it away from you.", author: "B.B. King" },
    { text: "Live as if you were to die tomorrow. Learn as if you were to live forever.", author: "Mahatma Gandhi" },
    { text: "The more that you read, the more things you will know.", author: "Dr. Seuss" },
  ]

  // SkillPath Features
  const skillPathFeatures = [
    {
      icon: Target,
      title: "Smart Goal Setting",
      description: "Set personalized learning objectives with AI-powered milestone tracking",
      color: "text-emerald-600",
    },
    {
      icon: BookOpen,
      title: "Structured Learning Paths",
      description: "Follow curated courses designed by industry experts",
      color: "text-blue-600",
    },
    {
      icon: BarChart3,
      title: "Progress Analytics",
      description: "Track your learning velocity with detailed insights and metrics",
      color: "text-purple-600",
    },
    {
      icon: Calendar,
      title: "Learning Journal",
      description: "Document your journey and reflect on your growth",
      color: "text-orange-600",
    },
    {
      icon: Users,
      title: "Community Support",
      description: "Connect with fellow learners and share your achievements",
      color: "text-pink-600",
    },
    {
      icon: Rocket,
      title: "Career Acceleration",
      description: "Build skills that directly impact your professional growth",
      color: "text-indigo-600",
    },
  ]

  // How SkillPath Works
  const howItWorks = [
    {
      step: "1",
      title: "Set Your Goals",
      description: "Define what you want to learn and achieve",
      icon: Target,
    },
    {
      step: "2",
      title: "Follow Your Path",
      description: "Access structured modules and resources",
      icon: BookOpen,
    },
    {
      step: "3",
      title: "Track Progress",
      description: "Monitor your growth and celebrate milestones",
      icon: TrendingUp,
    },
  ]

  // Password strength validation
  const getPasswordStrength = (password: string) => {
    const requirements = [
      { regex: /.{8,}/, text: "At least 8 characters" },
      { regex: /[A-Z]/, text: "One uppercase letter" },
      { regex: /[a-z]/, text: "One lowercase letter" },
      { regex: /\d/, text: "One number" },
    ]

    return requirements.map((req) => ({
      ...req,
      met: req.regex.test(password),
    }))
  }

  const passwordRequirements = getPasswordStrength(password)
  const passwordStrength = passwordRequirements.filter((req) => req.met).length
  const isPasswordValid = passwordStrength === passwordRequirements.length

  const handleGoalToggle = (goalId: string) => {
    setSelectedGoals((prev) => (prev.includes(goalId) ? prev.filter((id) => id !== goalId) : [...prev, goalId]))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1)
      return
    }

    // Final validation
    if (password !== confirmPassword) {
      setError("Passwords do not match")
      return
    }

    if (!isPasswordValid) {
      setError("Please meet all password requirements")
      return
    }

    if (!agreeToTerms) {
      setError("Please agree to the Terms of Service and Privacy Policy")
      return
    }

    setIsLoading(true)

    try {
      // Register the user
      await api.auth.register(name, email, password)

      // Auto-login after successful registration
      const loginData = await api.auth.login(email, password)

      // Get user details
      const userResponse = await fetch("http://localhost:5000/api/auth/me", {
        headers: {
          Authorization: `Bearer ${loginData.token}`,
          "Content-Type": "application/json",
        },
      })

      if (!userResponse.ok) {
        throw new Error("Failed to get user details")
      }

      const userData = await userResponse.json()

      // Save token and user data
      login(loginData.token, userData)
      navigate("/dashboard")
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message || "Registration failed. Please try again.")
      } else {
        setError("Registration failed. Please try again.")
      }
    } finally {
      setIsLoading(false)
    }
  }

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return name.trim() && email.trim() && isPasswordValid && password === confirmPassword
      case 2:
        return selectedGoals.length > 0 && experience
      case 3:
        return agreeToTerms
      default:
        return false
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-100 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-emerald-200 rounded-full opacity-20"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-teal-200 rounded-full opacity-20"></div>
        <div className="absolute top-1/2 left-1/4 w-32 h-32 bg-emerald-300 rounded-full opacity-10"></div>
      </div>

      {/* Header */}
      <header className="relative z-10 p-6">
        <div className="flex items-center justify-between max-w-6xl mx-auto">
          <div className="flex items-center">
            <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center mr-3">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-gray-900">SkillPath</span>
          </div>
          <Link to="/login" className="text-emerald-600 hover:text-emerald-700 font-medium">
            Already have an account?
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - SkillPath Information */}
          <div className="lg:col-span-1 space-y-6">
            {/* How SkillPath Works */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
                <Rocket className="w-5 h-5 mr-2 text-emerald-500" />
                How SkillPath Works
              </h3>
              <div className="space-y-4">
                {howItWorks.map((step, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 font-bold text-sm flex-shrink-0">
                      {step.step}
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900 text-sm">{step.title}</h4>
                      <p className="text-xs text-gray-600 mt-1">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quote of the Day */}
            <div className="bg-gradient-to-br from-emerald-500 to-teal-500 rounded-2xl p-6 text-white">
              <div className="flex items-start mb-4">
                <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center mr-3">
                  <Lightbulb className="w-5 h-5" />
                </div>
                <span className="text-sm font-medium opacity-90">Learning Quote</span>
              </div>
              <blockquote className="text-lg font-medium mb-3 leading-relaxed">
                "{quotes[currentStep - 1]?.text}"
              </blockquote>
              <cite className="text-sm opacity-75">— {quotes[currentStep - 1]?.author}</cite>
            </div>

            {/* SkillPath Features */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
                <Sparkles className="w-5 h-5 mr-2 text-emerald-500" />
                Why Choose SkillPath?
              </h3>
              <div className="space-y-4">
                {skillPathFeatures.slice(0, 3).map((feature, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <feature.icon className={`w-4 h-4 ${feature.color}`} />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900 text-sm">{feature.title}</h4>
                      <p className="text-xs text-gray-600 mt-1">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Registration Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-3xl shadow-xl p-8 lg:p-12">
              {/* Step 1: Account Details */}
              {currentStep === 1 && (
                <div>
                  <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold text-gray-900 mb-2">Create Your Account</h2>
                    <p className="text-gray-600">Let's start with the basics to get you set up</p>
                  </div>

                  {error && (
                    <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start">
                      <X className="w-5 h-5 text-red-500 mt-0.5 mr-3 flex-shrink-0" />
                      <div>
                        <h3 className="text-sm font-medium text-red-800 mb-1">Error</h3>
                        <p className="text-sm text-red-700">{error}</p>
                      </div>
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Full Name */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                      <div className="relative">
                        <User className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />
                        <input
                          type="text"
                          placeholder="Enter your full name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          required
                          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                        />
                      </div>
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />
                        <input
                          type="email"
                          placeholder="Enter your email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          required
                          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                        />
                      </div>
                    </div>

                    {/* Password */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />
                        <input
                          type={showPassword ? "text" : "password"}
                          placeholder="Create a strong password"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          required
                          className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-3.5"
                        >
                          {showPassword ? (
                            <EyeOff className="h-5 w-5 text-gray-400" />
                          ) : (
                            <Eye className="h-5 w-5 text-gray-400" />
                          )}
                        </button>
                      </div>

                      {/* Password Requirements */}
                      {password && (
                        <div className="mt-3 p-3 bg-gray-50 rounded-lg">
                          <div className="grid grid-cols-2 gap-2 text-xs">
                            {passwordRequirements.map((req, index) => (
                              <div
                                key={index}
                                className={`flex items-center ${req.met ? "text-green-600" : "text-gray-400"}`}
                              >
                                {req.met ? <Check className="w-3 h-3 mr-1" /> : <X className="w-3 h-3 mr-1" />}
                                <span>{req.text}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Confirm Password */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Confirm Password</label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />
                        <input
                          type={showConfirmPassword ? "text" : "password"}
                          placeholder="Confirm your password"
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          required
                          className={`w-full pl-10 pr-12 py-3 border rounded-xl focus:outline-none focus:ring-2 transition-colors ${
                            confirmPassword && password !== confirmPassword
                              ? "border-red-300 focus:ring-red-500 focus:border-red-500"
                              : "border-gray-300 focus:ring-emerald-500 focus:border-emerald-500"
                          }`}
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          className="absolute right-3 top-3.5"
                        >
                          {showConfirmPassword ? (
                            <EyeOff className="h-5 w-5 text-gray-400" />
                          ) : (
                            <Eye className="h-5 w-5 text-gray-400" />
                          )}
                        </button>
                      </div>
                      {confirmPassword && password !== confirmPassword && (
                        <p className="mt-1 text-sm text-red-600">Passwords do not match</p>
                      )}
                    </div>
                  </form>
                </div>
              )}

              {/* Step 2: Learning Preferences */}
              {currentStep === 2 && (
                <div>
                  <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold text-gray-900 mb-2">What do you want to learn?</h2>
                    <p className="text-gray-600">Choose your learning goals to get personalized recommendations</p>
                  </div>

                  <div className="space-y-8">
                    {/* Learning Goals */}
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">
                        Select your interests (choose multiple)
                      </h3>
                      <div className="grid grid-cols-2 gap-4">
                        {learningGoals.map((goal) => (
                          <button
                            key={goal.id}
                            type="button"
                            onClick={() => handleGoalToggle(goal.id)}
                            className={`p-4 rounded-xl border-2 transition-all text-left ${
                              selectedGoals.includes(goal.id)
                                ? "border-emerald-500 bg-emerald-50"
                                : "border-gray-200 hover:border-gray-300"
                            }`}
                          >
                            <div className="flex items-center mb-2">
                              <div className={`w-8 h-8 rounded-lg flex items-center justify-center mr-3 ${goal.color}`}>
                                <goal.icon className="w-4 h-4" />
                              </div>
                              <span className="font-medium text-gray-900">{goal.label}</span>
                            </div>
                            {selectedGoals.includes(goal.id) && <Check className="w-5 h-5 text-emerald-500 ml-auto" />}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Experience Level */}
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">What's your experience level?</h3>
                      <div className="space-y-3">
                        {experienceLevels.map((level) => (
                          <button
                            key={level.id}
                            type="button"
                            onClick={() => setExperience(level.id)}
                            className={`w-full p-4 rounded-xl border-2 transition-all text-left ${
                              experience === level.id
                                ? "border-emerald-500 bg-emerald-50"
                                : "border-gray-200 hover:border-gray-300"
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <div>
                                <h4 className="font-medium text-gray-900">{level.label}</h4>
                                <p className="text-sm text-gray-600">{level.description}</p>
                              </div>
                              {experience === level.id && <Check className="w-5 h-5 text-emerald-500" />}
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Final Setup */}
              {currentStep === 3 && (
                <div>
                  <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold text-gray-900 mb-2">Almost there!</h2>
                    <p className="text-gray-600">Just a few final details to complete your setup</p>
                  </div>

                  <div className="space-y-6">
                    {/* Summary */}
                    <div className="bg-emerald-50 rounded-xl p-6">
                      <h3 className="font-semibold text-emerald-900 mb-4">Your Learning Profile</h3>
                      <div className="space-y-3">
                        <div className="flex items-center">
                          <User className="w-4 h-4 text-emerald-600 mr-2" />
                          <span className="text-emerald-800">{name}</span>
                        </div>
                        <div className="flex items-center">
                          <Mail className="w-4 h-4 text-emerald-600 mr-2" />
                          <span className="text-emerald-800">{email}</span>
                        </div>
                        <div className="flex items-center">
                          <Target className="w-4 h-4 text-emerald-600 mr-2" />
                          <span className="text-emerald-800">{selectedGoals.length} learning goals selected</span>
                        </div>
                        <div className="flex items-center">
                          <TrendingUp className="w-4 h-4 text-emerald-600 mr-2" />
                          <span className="text-emerald-800 capitalize">{experience} level</span>
                        </div>
                      </div>
                    </div>

                    {/* What's Next */}
                    <div className="bg-blue-50 rounded-xl p-6">
                      <h3 className="font-semibold text-blue-900 mb-4">What happens next?</h3>
                      <div className="space-y-3 text-sm">
                        <div className="flex items-center text-blue-800">
                          <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                          <span>Access your personalized dashboard</span>
                        </div>
                        <div className="flex items-center text-blue-800">
                          <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                          <span>Get curated learning path recommendations</span>
                        </div>
                        <div className="flex items-center text-blue-800">
                          <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                          <span>Start tracking your learning progress</span>
                        </div>
                        <div className="flex items-center text-blue-800">
                          <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                          <span>Connect with the learning community</span>
                        </div>
                      </div>
                    </div>

                    {/* Terms Agreement */}
                    <div className="flex items-start">
                      <input
                        id="terms"
                        type="checkbox"
                        checked={agreeToTerms}
                        onChange={(e) => setAgreeToTerms(e.target.checked)}
                        className="h-4 w-4 text-emerald-600 focus:ring-emerald-500 border-gray-300 rounded mt-1"
                      />
                      <label htmlFor="terms" className="ml-3 text-sm text-gray-600">
                        I agree to the{" "}
                        <Link to="/terms" className="text-emerald-600 hover:text-emerald-700 font-medium">
                          Terms of Service
                        </Link>{" "}
                        and{" "}
                        <Link to="/privacy" className="text-emerald-600 hover:text-emerald-700 font-medium">
                          Privacy Policy
                        </Link>
                      </label>
                    </div>

                    {error && (
                      <div className="p-4 bg-red-50 border border-red-200 rounded-lg flex items-start">
                        <X className="w-5 h-5 text-red-500 mt-0.5 mr-3 flex-shrink-0" />
                        <div>
                          <h3 className="text-sm font-medium text-red-800 mb-1">Error</h3>
                          <p className="text-sm text-red-700">{error}</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-200">
                {currentStep > 1 ? (
                  <button
                    type="button"
                    onClick={() => setCurrentStep(currentStep - 1)}
                    className="flex items-center px-6 py-3 text-gray-600 hover:text-gray-800 font-medium transition-colors"
                  >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back
                  </button>
                ) : (
                  <div></div>
                )}

                <button
                  onClick={handleSubmit}
                  disabled={!canProceed() || isLoading}
                  className="flex items-center px-8 py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed group"
                >
                  {isLoading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                      Creating account...
                    </>
                  ) : currentStep === totalSteps ? (
                    <>
                      Create Account
                      <Sparkles className="w-4 h-4 ml-2" />
                    </>
                  ) : (
                    <>
                      Continue
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="relative z-10 text-center py-6 text-gray-600">
        <div className="flex items-center justify-center space-x-6 text-sm">
          <div className="flex items-center">
            <Shield className="w-4 h-4 mr-1 text-emerald-500" />
            <span>Secure & Private</span>
          </div>
          <div className="flex items-center">
            <Clock className="w-4 h-4 mr-1 text-emerald-500" />
            <span>Setup in 3 minutes</span>
          </div>
          <div className="flex items-center">
            <Rocket className="w-4 h-4 mr-1 text-emerald-500" />
            <span>Start learning today</span>
          </div>
        </div>
      </footer>
    </div>
  )
}

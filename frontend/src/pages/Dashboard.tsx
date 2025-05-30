/* eslint-disable @typescript-eslint/no-unused-vars */
"use client"

import { useState, useEffect, useRef } from "react"
import { Link, useNavigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import {
  Target,
  BookOpen,
  BarChart2,
  User,
  LogOut,
  Plus,
  AlertCircle,
  Loader2,
  ChevronRight,
  Calendar,
  CheckCircle,
  Award,
  Settings,
  PenTool,
  Activity,
  Bell,
  Search,
  ChevronDown,
  UserCircle,
  Cog,
  HelpCircle,
} from "lucide-react"
import { api, type DashboardData, type UserProgress } from "../services/api"

export default function Dashboard() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(null)
  const [profileMenuOpen, setProfileMenuOpen] = useState(false)
  const profileMenuRef = useRef<HTMLDivElement>(null)

  // Close profile menu when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target as Node)) {
        setProfileMenuOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [])

  // Fetch dashboard data from backend
  useEffect(() => {
    const fetchDashboardData = async () => {
      setIsLoading(true)
      setError(null)

      try {
        const data = await api.dashboard.getData()
        setDashboardData(data)
      } catch (err) {
        console.error("Error fetching dashboard data:", err)
        setError(err instanceof Error ? err.message : "Failed to load dashboard data")
      } finally {
        setIsLoading(false)
      }
    }

    fetchDashboardData()
  }, [])

  const handleLogout = () => {
    logout()
    navigate("/")
  }

  // Get user's name for display
  const firstName = user?.name?.split(" ")[0] || dashboardData?.user?.name?.split(" ")[0] || "there"

  // Get user's initials for avatar
  const getInitials = () => {
    if (!user?.name) return "U"

    const nameParts = user.name.split(" ")
    if (nameParts.length === 1) return nameParts[0][0].toUpperCase()

    return `${nameParts[0][0]}${nameParts[nameParts.length - 1][0]}`.toUpperCase()
  }

  // Calculate streak from user progress
  const calculateStreak = (progress: UserProgress[]) => {
    return dashboardData?.stats?.currentStreak || 0
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-emerald-500 rounded-md flex items-center justify-center mr-2">
              <span className="text-white font-bold">S</span>
            </div>
            <span className="text-xl font-bold text-gray-900">SkillPath</span>
          </div>
        </div>

        <nav className="flex-1 p-4">
          <div className="mb-6">
            <p className="px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Main</p>
            <ul className="space-y-1">
              <li>
                <Link
                  to="/dashboard"
                  className="flex items-center px-4 py-2.5 rounded-md bg-emerald-50 text-emerald-600"
                >
                  <BarChart2 className="w-5 h-5 mr-3" />
                  <span>Dashboard</span>
                </Link>
              </li>
              <li>
                <Link to="/goals" className="flex items-center px-4 py-2.5 rounded-md text-gray-600 hover:bg-gray-50">
                  <Target className="w-5 h-5 mr-3" />
                  <span>Goals</span>
                </Link>
              </li>
              <li>
                <Link
                  to="/learning-paths"
                  className="flex items-center px-4 py-2.5 rounded-md text-gray-600 hover:bg-gray-50"
                >
                  <BookOpen className="w-5 h-5 mr-3" />
                  <span>Learning Paths</span>
                </Link>
              </li>
              <li>
                <Link to="/modules" className="flex items-center px-4 py-2.5 rounded-md text-gray-600 hover:bg-gray-50">
                  <BookOpen className="w-5 h-5 mr-3" />
                  <span>Modules</span>
                </Link>
              </li>
            </ul>
          </div>

          <div className="mb-6">
            <p className="px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Personal</p>
            <ul className="space-y-1">
              <li>
                <Link to="/journal" className="flex items-center px-4 py-2.5 rounded-md text-gray-600 hover:bg-gray-50">
                  <PenTool className="w-5 h-5 mr-3" />
                  <span>Journal</span>
                </Link>
              </li>
              <li>
                <Link
                  to="/progress"
                  className="flex items-center px-4 py-2.5 rounded-md text-gray-600 hover:bg-gray-50"
                >
                  <Activity className="w-5 h-5 mr-3" />
                  <span>Progress</span>
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Account</p>
            <ul className="space-y-1">
              <li>
                <Link to="/profile" className="flex items-center px-4 py-2.5 rounded-md text-gray-600 hover:bg-gray-50">
                  <User className="w-5 h-5 mr-3" />
                  <span>Profile</span>
                </Link>
              </li>
              <li>
                <Link
                  to="/settings"
                  className="flex items-center px-4 py-2.5 rounded-md text-gray-600 hover:bg-gray-50"
                >
                  <Settings className="w-5 h-5 mr-3" />
                  <span>Settings</span>
                </Link>
              </li>
            </ul>
          </div>
        </nav>

        {/* Create button */}
        <div className="p-4 border-t border-gray-200">
          <button
            onClick={() => navigate("/goals/new")}
            className="w-full flex items-center justify-center px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-md transition-colors"
          >
            <Plus className="w-4 h-4 mr-2" />
            <span>Create Goal</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-white border-b border-gray-200">
          <div className="flex items-center justify-between px-6 py-3">
            <div className="flex items-center">
              <h1 className="text-xl font-semibold text-gray-900 mr-6">Dashboard</h1>
              <div className="relative hidden md:block">
                <input
                  type="text"
                  placeholder="Search..."
                  className="w-64 pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
              </div>
            </div>

            <div className="flex items-center space-x-4">
              {/* Notifications */}
              <button className="p-1.5 rounded-full text-gray-500 hover:bg-gray-100 relative">
                <Bell className="w-5 h-5" />
                <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>

              {/* Profile dropdown */}
              <div className="relative" ref={profileMenuRef}>
                <button
                  onClick={() => setProfileMenuOpen(!profileMenuOpen)}
                  className="flex items-center space-x-2 focus:outline-none hover:bg-gray-50 rounded-lg px-2 py-1 transition-colors cursor-pointer"
                >
                  <div className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center text-white font-medium">
                    {getInitials()}
                  </div>
                  <span className="hidden md:block text-sm font-medium text-gray-700">{firstName}</span>
                  <ChevronDown className="hidden md:block w-4 h-4 text-gray-500" />
                </button>

                {profileMenuOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-md shadow-lg border border-gray-200 py-1 z-10">
                    <div className="px-4 py-2 border-b border-gray-100">
                      <p className="text-sm font-medium text-gray-900">{user?.name}</p>
                      <p className="text-xs text-gray-500 truncate">{user?.email}</p>
                    </div>

                    <Link
                      to="/profile"
                      className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      onClick={() => setProfileMenuOpen(false)}
                    >
                      <UserCircle className="w-4 h-4 mr-3 text-gray-500" />
                      Your Profile
                    </Link>

                    <Link
                      to="/settings"
                      className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      onClick={() => setProfileMenuOpen(false)}
                    >
                      <Cog className="w-4 h-4 mr-3 text-gray-500" />
                      Settings
                    </Link>

                    <Link
                      to="/help"
                      className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      onClick={() => setProfileMenuOpen(false)}
                    >
                      <HelpCircle className="w-4 h-4 mr-3 text-gray-500" />
                      Help & Support
                    </Link>

                    <div className="border-t border-gray-100 my-1"></div>

                    <button
                      onClick={() => {
                        setProfileMenuOpen(false)
                        handleLogout()
                      }}
                      className="flex w-full items-center px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
                    >
                      <LogOut className="w-4 h-4 mr-3" />
                      Sign out
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="flex-1 overflow-auto p-6">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Welcome back, {firstName}!</h2>
            <p className="text-gray-600">Here's what's happening with your learning journey today.</p>
          </div>

          {isLoading ? (
            <div className="flex flex-col items-center justify-center h-64">
              <Loader2 className="w-10 h-10 text-emerald-500 animate-spin mb-4" />
              <p className="text-gray-600">Loading your dashboard...</p>
            </div>
          ) : error ? (
            <div className="bg-red-50 border border-red-200 rounded-lg p-6 flex items-start">
              <AlertCircle className="w-6 h-6 text-red-500 mr-3 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-medium text-red-800 mb-1">Error loading dashboard</h3>
                <p className="text-red-700">{error}</p>
                <button
                  className="mt-3 text-sm font-medium text-red-600 hover:text-red-800"
                  onClick={() => window.location.reload()}
                >
                  Try again
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {/* Goals Progress */}
                <div className="bg-white p-6 rounded-lg shadow-sm">
                  <div className="flex items-center">
                    <div className="p-2 bg-emerald-100 rounded-lg">
                      <Target className="w-6 h-6 text-emerald-600" />
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-600">Active Goals</p>
                      <p className="text-2xl font-bold text-gray-900">{dashboardData?.goals?.length || 0}</p>
                    </div>
                  </div>
                </div>

                {/* Learning Paths */}
                <div className="bg-white p-6 rounded-lg shadow-sm">
                  <div className="flex items-center">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <BookOpen className="w-6 h-6 text-blue-600" />
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-600">Learning Paths</p>
                      <p className="text-2xl font-bold text-gray-900">{dashboardData?.learningPaths?.length || 0}</p>
                    </div>
                  </div>
                </div>

                {/* Completed Modules */}
                <div className="bg-white p-6 rounded-lg shadow-sm">
                  <div className="flex items-center">
                    <div className="p-2 bg-purple-100 rounded-lg">
                      <CheckCircle className="w-6 h-6 text-purple-600" />
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-600">Completed</p>
                      <p className="text-2xl font-bold text-gray-900">{dashboardData?.stats?.completedModules || 0}</p>
                    </div>
                  </div>
                </div>

                {/* Current Streak */}
                <div className="bg-white p-6 rounded-lg shadow-sm">
                  <div className="flex items-center">
                    <div className="p-2 bg-yellow-100 rounded-lg">
                      <Award className="w-6 h-6 text-yellow-600" />
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-600">Day Streak</p>
                      <p className="text-2xl font-bold text-gray-900">
                        {calculateStreak(dashboardData?.userProgress || [])}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Goals Section */}
              <div className="mb-8">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold text-gray-900">Your Goals</h2>
                  <Link
                    to="/goals/new"
                    className="flex items-center text-sm font-medium text-emerald-600 hover:text-emerald-700"
                  >
                    <Plus className="w-4 h-4 mr-1" />
                    Add Goal
                  </Link>
                </div>

                {dashboardData?.goals && dashboardData.goals.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {dashboardData.goals.slice(0, 4).map((goal) => (
                      <div key={goal._id} className="bg-white p-6 rounded-lg shadow-sm">
                        <div className="flex items-center justify-between mb-3">
                          <h3 className="font-medium text-gray-900">{goal.title}</h3>
                          <span
                            className={`px-2 py-1 text-xs rounded-full ${
                              goal.status === "completed"
                                ? "bg-green-100 text-green-800"
                                : goal.status === "active"
                                  ? "bg-blue-100 text-blue-800"
                                  : "bg-gray-100 text-gray-800"
                            }`}
                          >
                            {goal.status}
                          </span>
                        </div>

                        <p className="text-sm text-gray-600 mb-3">{goal.description}</p>

                        <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                          <div className="bg-emerald-500 h-2 rounded-full" style={{ width: `${goal.progress}%` }}></div>
                        </div>

                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-500">{goal.progress}% complete</span>
                          <div className="flex items-center text-gray-500">
                            <Calendar className="w-3 h-3 mr-1" />
                            <span>{new Date(goal.targetDate).toLocaleDateString()}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="bg-white p-8 rounded-lg shadow-sm border-2 border-dashed border-gray-200 text-center">
                    <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Target className="w-8 h-8 text-emerald-500" />
                    </div>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No goals yet</h3>
                    <p className="text-gray-600 mb-6">
                      Set your first learning goal to start tracking your progress and stay motivated.
                    </p>
                    <Link
                      to="/goals/new"
                      className="inline-flex items-center justify-center px-4 py-2 bg-emerald-500 text-white rounded-md hover:bg-emerald-600 transition-colors"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Create Your First Goal
                    </Link>
                  </div>
                )}
              </div>

              {/* Learning Paths Section */}
              <div className="mb-8">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold text-gray-900">Learning Paths</h2>
                  <Link
                    to="/learning-paths"
                    className="flex items-center text-sm font-medium text-emerald-600 hover:text-emerald-700"
                  >
                    View All
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </Link>
                </div>

                {dashboardData?.learningPaths && dashboardData.learningPaths.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {dashboardData.learningPaths.slice(0, 3).map((path) => (
                      <div key={path._id} className="bg-white p-6 rounded-lg shadow-sm">
                        <h3 className="font-medium text-gray-900 mb-2">{path.name}</h3>
                        <p className="text-sm text-gray-600 mb-3">{path.description}</p>

                        <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
                          <span
                            className={`px-2 py-1 rounded-full text-xs ${
                              path.difficulty === "beginner"
                                ? "bg-green-100 text-green-800"
                                : path.difficulty === "intermediate"
                                  ? "bg-yellow-100 text-yellow-800"
                                  : "bg-red-100 text-red-800"
                            }`}
                          >
                            {path.difficulty}
                          </span>
                          <span>{path.estimatedDuration} hours</span>
                        </div>

                        <Link
                          to={`/learning-paths/${path._id}`}
                          className="flex items-center text-emerald-600 hover:text-emerald-700 font-medium text-sm"
                        >
                          View Path
                          <ChevronRight className="w-4 h-4 ml-1" />
                        </Link>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="bg-white p-8 rounded-lg shadow-sm border-2 border-dashed border-gray-200 text-center">
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <BookOpen className="w-8 h-8 text-blue-500" />
                    </div>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No learning paths</h3>
                    <p className="text-gray-600 mb-6">
                      Explore structured learning paths to guide your educational journey.
                    </p>
                    <Link
                      to="/learning-paths"
                      className="inline-flex items-center justify-center px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors"
                    >
                      Explore Learning Paths
                    </Link>
                  </div>
                )}
              </div>

              {/* Recent Activity */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Recent Modules */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-semibold text-gray-900">Recent Modules</h2>
                    <Link
                      to="/modules"
                      className="flex items-center text-sm font-medium text-emerald-600 hover:text-emerald-700"
                    >
                      View All
                      <ChevronRight className="w-4 h-4 ml-1" />
                    </Link>
                  </div>

                  {dashboardData?.recentModules && dashboardData.recentModules.length > 0 ? (
                    <div className="space-y-3">
                      {dashboardData.recentModules.slice(0, 3).map((module) => {
                        const userProgress = dashboardData.userProgress?.find((p) => p.moduleId === module._id)
                        return (
                          <div key={module._id} className="bg-white p-4 rounded-lg shadow-sm">
                            <div className="flex items-center justify-between mb-2">
                              <h3 className="font-medium text-gray-900">{module.title}</h3>
                              <span className="text-xs text-gray-500">{module.duration} min</span>
                            </div>

                            {userProgress && (
                              <div className="w-full bg-gray-200 rounded-full h-1.5 mb-2">
                                <div
                                  className="bg-emerald-500 h-1.5 rounded-full"
                                  style={{ width: `${userProgress.progress}%` }}
                                ></div>
                              </div>
                            )}

                            <Link
                              to={`/modules/${module._id}`}
                              className="text-sm text-emerald-600 hover:text-emerald-700 font-medium"
                            >
                              {userProgress?.completed ? "Review" : "Continue"}
                            </Link>
                          </div>
                        )
                      })}
                    </div>
                  ) : (
                    <div className="bg-white p-6 rounded-lg shadow-sm border-2 border-dashed border-gray-200 text-center">
                      <BookOpen className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                      <p className="text-gray-600 text-sm">No modules started yet</p>
                      <Link to="/modules" className="text-emerald-600 hover:text-emerald-700 text-sm font-medium">
                        Browse Modules
                      </Link>
                    </div>
                  )}
                </div>

                {/* Recent Journal Entries */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-semibold text-gray-900">Recent Journal</h2>
                    <Link
                      to="/journal"
                      className="flex items-center text-sm font-medium text-emerald-600 hover:text-emerald-700"
                    >
                      View All
                      <ChevronRight className="w-4 h-4 ml-1" />
                    </Link>
                  </div>

                  {dashboardData?.recentJournalEntries && dashboardData.recentJournalEntries.length > 0 ? (
                    <div className="space-y-3">
                      {dashboardData.recentJournalEntries.slice(0, 3).map((entry) => (
                        <div key={entry._id} className="bg-white p-4 rounded-lg shadow-sm">
                          <h3 className="font-medium text-gray-900 mb-1">{entry.title}</h3>
                          <p className="text-sm text-gray-600 mb-2 line-clamp-2">{entry.content}</p>
                          <div className="flex items-center justify-between text-xs text-gray-500">
                            <span>{new Date(entry.createdAt).toLocaleDateString()}</span>
                            {entry.mood && <span className="px-2 py-1 bg-gray-100 rounded-full">{entry.mood}</span>}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="bg-white p-6 rounded-lg shadow-sm border-2 border-dashed border-gray-200 text-center">
                      <PenTool className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                      <p className="text-gray-600 text-sm mb-3">No journal entries yet</p>
                      <Link
                        to="/journal/new"
                        className="inline-flex items-center justify-center px-3 py-1.5 bg-emerald-500 text-white text-sm rounded-md hover:bg-emerald-600 transition-colors"
                      >
                        <Plus className="w-3 h-3 mr-1" />
                        Write First Entry
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  )
}

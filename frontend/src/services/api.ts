/* eslint-disable @typescript-eslint/no-unused-vars */
// API service for backend integration
// If using Vite:
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api"
// If using Create React App, revert to process.env.REACT_APP_API_URL

// TypeScript interfaces for your backend models
export interface User {
  _id: string
  name: string
  email: string
  username: string
  createdAt: string
  updatedAt: string
}

export interface Goal {
  _id: string
  title: string
  description: string
  targetDate: string
  status: "active" | "completed" | "paused"
  progress: number
  userId: string
  createdAt: string
  updatedAt: string
}

export interface LearningPath {
  _id: string
  name: string
  description: string
  difficulty: "beginner" | "intermediate" | "advanced"
  estimatedDuration: number
  modules: string[]
  enrolledUsers: string[]
  createdAt: string
  updatedAt: string
}

export interface Module {
  _id: string
  title: string
  description: string
  content: string
  duration: number
  difficulty: "beginner" | "intermediate" | "advanced"
  learningPathId?: string
  createdAt: string
  updatedAt: string
}

export interface UserProgress {
  _id: string
  userId: string
  moduleId: string
  progress: number
  completed: boolean
  timeSpent: number
  lastAccessed: string
  createdAt: string
  updatedAt: string
}

export interface JournalEntry {
  _id: string
  userId: string
  title: string
  content: string
  mood?: "great" | "good" | "okay" | "bad"
  tags: string[]
  createdAt: string
  updatedAt: string
}

export interface DashboardData {
  user: User
  goals: Goal[]
  learningPaths: LearningPath[]
  recentModules: Module[]
  userProgress: UserProgress[]
  recentJournalEntries: JournalEntry[]
  stats: {
    totalGoals: number
    completedGoals: number
    totalModules: number
    completedModules: number
    currentStreak: number
    totalTimeSpent: number
  }
}

// Helper to get auth token
const getToken = () => localStorage.getItem("token")

// Generic fetch function with authentication
async function fetchWithAuth(endpoint: string, options: RequestInit = {}) {
  const token = getToken()

  const headers = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  })

  if (!response.ok) {
    if (response.status === 401) {
      // Unauthorized - clear local storage and redirect to login
      localStorage.removeItem("token")
      localStorage.removeItem("user")
      window.location.href = "/login"
      throw new Error("Your session has expired. Please log in again.")
    }

    let errorMessage
    try {
      const errorData = await response.json()
      errorMessage = errorData.error || errorData.message || `Error: ${response.status}`
    } catch (e) {
      errorMessage = `Error: ${response.status}`
    }

    throw new Error(errorMessage)
  }

  return response.json()
}

// API functions based on your backend routes
export const api = {
  // Auth endpoints - matching your backend exactly
  auth: {
    login: async (email: string, password: string) => {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "Login failed")
      }

      return data
    },

    register: async (name: string, email: string, password: string) => {
      const response = await fetch(`${API_URL}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "Registration failed")
      }

      return data
    },

    getMe: () => fetchWithAuth("/auth/me"),
  },

  // Dashboard - get all user data
  dashboard: {
    getData: () => fetchWithAuth("/dashboard"),
  },

  // Goals
  goals: {
    getAll: () => fetchWithAuth("/goals"),
    getById: (id: string) => fetchWithAuth(`/goals/${id}`),
    create: (goalData: { title: string; description: string; targetDate: string }) =>
      fetchWithAuth("/goals", {
        method: "POST",
        body: JSON.stringify(goalData),
      }),
    update: (
      id: string,
      goalData: Partial<{ title: string; description: string; targetDate: string; status: string }>,
    ) =>
      fetchWithAuth(`/goals/${id}`, {
        method: "PUT",
        body: JSON.stringify(goalData),
      }),
    delete: (id: string) =>
      fetchWithAuth(`/goals/${id}`, {
        method: "DELETE",
      }),
  },

  // Learning paths
  learningPaths: {
    getAll: () => fetchWithAuth("/learning-paths"),
    getById: (id: string) => fetchWithAuth(`/learning-paths/${id}`),
    enroll: (id: string) =>
      fetchWithAuth(`/learning-paths/${id}/enroll`, {
        method: "POST",
      }),
  },

  // Modules
  modules: {
    getAll: () => fetchWithAuth("/modules"),
    getById: (id: string) => fetchWithAuth(`/modules/${id}`),
    updateProgress: (moduleId: string, progress: number) =>
      fetchWithAuth("/progress", {
        method: "POST",
        body: JSON.stringify({ moduleId, progress }),
      }),
  },

  // Journal
  journal: {
    getAll: () => fetchWithAuth("/journal"),
    create: (entryData: { title: string; content: string; mood?: string; tags: string[] }) =>
      fetchWithAuth("/journal", {
        method: "POST",
        body: JSON.stringify(entryData),
      }),
  },

  // User progress
  progress: {
    getByUser: () => fetchWithAuth("/progress"),
    update: (moduleId: string, progress: number) =>
      fetchWithAuth("/progress", {
        method: "POST",
        body: JSON.stringify({ moduleId, progress }),
      }),
  },
}

export default api

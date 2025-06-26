// API Response Types based on your backend models
export interface User {
  _id: string
  username: string
  email: string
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

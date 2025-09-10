export type GoalCategory = 
  | 'career'
  | 'skill'
  | 'health'
  | 'finance'
  | 'relationship'
  | 'hobby'
  | 'other';

export type TaskCategory = 
  | 'research'
  | 'learning'
  | 'creation'
  | 'communication'
  | 'planning'
  | 'execution'
  | 'review';

export interface Goal {
  id: string;
  userId: string;
  title: string;
  description: string;
  category: GoalCategory;
  status: 'draft' | 'active' | 'completed' | 'paused' | 'archived';
  priority: 1 | 2 | 3 | 4 | 5;
  targetDate?: string;
  createdAt: string;
  updatedAt: string;
  aiAnalysis?: AIAnalysisResult;
  progress: {
    completedTasks: number;
    totalTasks: number;
    percentage: number;
  };
  tags: string[];
}

export interface Task {
  id: string;
  goalId: string;
  userId: string;
  title: string;
  description: string;
  category: TaskCategory;
  estimatedMinutes: number;
  actualMinutes?: number;
  difficulty: 1 | 2 | 3 | 4 | 5;
  priority: number;
  status: 'pending' | 'scheduled' | 'in-progress' | 'completed' | 'skipped';
  scheduledAt?: string;
  scheduledEndAt?: string;
  dependsOn: string[];
  createdAt: string;
  updatedAt: string;
  notes?: string;
}

export interface AIAnalysisResult {
  analysisId: string;
  model: string;
  breakdown: {
    totalEstimatedHours: number;
    difficultyLevel: 1 | 2 | 3 | 4 | 5;
    suggestedTimeframe: string;
    keyMilestones: string[];
  };
  risks: string[];
  recommendations: string[];
  confidence: number;
}

export interface Review {
  id: string;
  userId: string;
  date: string;
  taskReviews: TaskReview[];
  overall: {
    satisfaction: 1 | 2 | 3 | 4 | 5;
    productivity: 1 | 2 | 3 | 4 | 5;
    energy: 1 | 2 | 3 | 4 | 5;
    focus: 1 | 2 | 3 | 4 | 5;
  };
  reflection: {
    whatWentWell: string;
    whatWentWrong: string;
    lessonsLearned: string;
    tomorrowFocus: string;
  };
  createdAt: string;
  completedIn: number;
}

export interface TaskReview {
  taskId: string;
  taskTitle: string;
  status: 'completed' | 'partial' | 'not-started' | 'skipped';
  completionRate: number;
  actualMinutes?: number;
  qualityRating: 1 | 2 | 3 | 4 | 5;
  notes?: string;
}

export interface User {
  uid: string;
  email: string;
  displayName: string;
  photoURL?: string;
}

export interface AppState {
  user: User | null;
  currentView: 'landing' | 'login' | 'dashboard' | 'goal-input' | 'ai-breakdown' | 'calendar' | 'review';
  goals: Goal[];
  tasks: Task[];
  reviews: Review[];
  isLoading: boolean;
}
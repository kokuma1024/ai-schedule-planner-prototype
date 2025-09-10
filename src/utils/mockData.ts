import { Goal, Task, Review } from '../types';

export const mockGoals: Goal[] = [
  {
    id: '1',
    userId: 'user1',
    title: '副業で月10万円稼ぎたい',
    description: '現在の本業に加えて、副業収入を月10万円達成したい。プログラミング経験があるので、それを活かしたい。',
    category: 'finance',
    status: 'active',
    priority: 4,
    targetDate: '2024-12-31',
    createdAt: '2024-09-01T00:00:00Z',
    updatedAt: '2024-09-10T00:00:00Z',
    progress: {
      completedTasks: 3,
      totalTasks: 8,
      percentage: 37.5
    },
    tags: ['副業', '収入', 'プログラミング'],
    aiAnalysis: {
      analysisId: 'analysis1',
      model: 'gpt-4-turbo',
      breakdown: {
        totalEstimatedHours: 120,
        difficultyLevel: 3,
        suggestedTimeframe: '3-4ヶ月',
        keyMilestones: ['スキル習得', 'ポートフォリオ作成', '案件獲得', '収入達成']
      },
      risks: ['市場競争の激化', '時間確保の困難さ'],
      recommendations: ['小規模案件から開始', '毎日2時間の学習時間確保'],
      confidence: 0.85
    }
  },
  {
    id: '2',
    userId: 'user1',
    title: 'TOEIC800点取得',
    description: 'キャリアアップのためにTOEIC800点を取得したい',
    category: 'skill',
    status: 'active',
    priority: 3,
    targetDate: '2024-11-30',
    createdAt: '2024-08-15T00:00:00Z',
    updatedAt: '2024-09-10T00:00:00Z',
    progress: {
      completedTasks: 5,
      totalTasks: 12,
      percentage: 41.7
    },
    tags: ['英語', 'TOEIC', 'キャリア']
  }
];

export const mockTasks: Task[] = [
  {
    id: 'task1',
    goalId: '1',
    userId: 'user1',
    title: 'クラウドワークスに登録',
    description: 'プロフィール作成とスキル登録を完了する',
    category: 'execution',
    estimatedMinutes: 60,
    actualMinutes: 45,
    difficulty: 2,
    priority: 90,
    status: 'completed',
    scheduledAt: '2024-09-08T10:00:00Z',
    scheduledEndAt: '2024-09-08T11:00:00Z',
    dependsOn: [],
    createdAt: '2024-09-01T00:00:00Z',
    updatedAt: '2024-09-08T11:00:00Z'
  },
  {
    id: 'task2',
    goalId: '1',
    userId: 'user1',
    title: 'ポートフォリオサイト作成',
    description: 'React/TypeScriptを使用したポートフォリオサイトを作成',
    category: 'creation',
    estimatedMinutes: 480,
    difficulty: 4,
    priority: 85,
    status: 'in-progress',
    scheduledAt: '2024-09-10T14:00:00Z',
    scheduledEndAt: '2024-09-10T22:00:00Z',
    dependsOn: ['task1'],
    createdAt: '2024-09-01T00:00:00Z',
    updatedAt: '2024-09-10T00:00:00Z'
  },
  {
    id: 'task3',
    goalId: '2',
    userId: 'user1',
    title: '単語帳1000語暗記',
    description: 'TOEIC頻出単語1000語を暗記する',
    category: 'learning',
    estimatedMinutes: 30,
    difficulty: 3,
    priority: 70,
    status: 'scheduled',
    scheduledAt: '2024-09-11T07:00:00Z',
    scheduledEndAt: '2024-09-11T07:30:00Z',
    dependsOn: [],
    createdAt: '2024-08-15T00:00:00Z',
    updatedAt: '2024-09-10T00:00:00Z'
  }
];

export const mockReviews: Review[] = [
  {
    id: 'review1',
    userId: 'user1',
    date: '2024-09-09',
    taskReviews: [
      {
        taskId: 'task1',
        taskTitle: 'クラウドワークスに登録',
        status: 'completed',
        completionRate: 1,
        actualMinutes: 45,
        qualityRating: 4,
        notes: '思ったより簡単だった'
      }
    ],
    overall: {
      satisfaction: 4,
      productivity: 4,
      energy: 3,
      focus: 4
    },
    reflection: {
      whatWentWell: '計画通り進められた',
      whatWentWrong: '時間管理が少し甘かった',
      lessonsLearned: '集中できる環境作りが重要',
      tomorrowFocus: 'ポートフォリオ作成に集中'
    },
    createdAt: '2024-09-09T21:00:00Z',
    completedIn: 45
  }
];
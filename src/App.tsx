import React, { useEffect } from 'react';
import { LandingPage } from './components/LandingPage';
import { LoginPage } from './components/LoginPage';
import { GoalInput } from './components/GoalInput';
import { AIBreakdownPage } from './components/AIBreakdownPage';
import { CalendarView } from './components/CalendarView';
import { DailyReview } from './components/DailyReview';
import { Dashboard } from './components/Dashboard';
import { useAppState } from './hooks/useAppState';
import { Goal, Task } from './types';

function App() {
  const { state, actions } = useAppState();

  useEffect(() => {
    // Register PWA install prompt
    let deferredPrompt: any;
    
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredPrompt = e;
      
      // Show install button after 30 seconds if not installed
      setTimeout(() => {
        if (deferredPrompt) {
          const shouldShow = confirm('TaskFlow AIをホーム画面に追加しますか？アプリのように使用できます。');
          if (shouldShow) {
            deferredPrompt.prompt();
            deferredPrompt.userChoice.then((choiceResult: any) => {
              if (choiceResult.outcome === 'accepted') {
                console.log('User accepted the install prompt');
              }
              deferredPrompt = null;
            });
          }
        }
      }, 30000);
    });
  }, []);

  const handleGoalSubmit = async (goalData: {
    title: string;
    description: string;
    category: any;
    priority: number;
    targetDate?: string;
  }) => {
    // Simulate AI processing
    actions.setView('ai-breakdown');
    
    // Create goal with AI analysis
    const newGoal: Goal = {
      id: `goal-${Date.now()}`,
      userId: state.user!.uid,
      title: goalData.title,
      description: goalData.description,
      category: goalData.category,
      status: 'active',
      priority: goalData.priority,
      targetDate: goalData.targetDate,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      progress: {
        completedTasks: 0,
        totalTasks: 0,
        percentage: 0
      },
      tags: [],
      aiAnalysis: {
        analysisId: `analysis-${Date.now()}`,
        model: 'gpt-4-turbo',
        breakdown: {
          totalEstimatedHours: Math.floor(Math.random() * 100) + 20,
          difficultyLevel: Math.floor(Math.random() * 5) + 1 as any,
          suggestedTimeframe: '2-3ヶ月',
          keyMilestones: ['準備フェーズ', '実行フェーズ', '完成フェーズ', '振り返りフェーズ']
        },
        risks: ['時間管理の困難さ', '継続的な学習の必要性'],
        recommendations: ['毎日少しずつ進める', '進捗を定期的に確認する'],
        confidence: 0.85
      }
    };

    // Generate mock tasks
    const mockTasks: Task[] = [
      {
        id: `task-${Date.now()}-1`,
        goalId: newGoal.id,
        userId: state.user!.uid,
        title: '市場調査と競合分析',
        description: '対象分野の現状と競合を調査する',
        category: 'research',
        estimatedMinutes: 120,
        difficulty: 3,
        priority: 90,
        status: 'pending',
        dependsOn: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: `task-${Date.now()}-2`,
        goalId: newGoal.id,
        userId: state.user!.uid,
        title: '必要なスキルの習得計画',
        description: 'スキルギャップを特定し学習計画を立てる',
        category: 'planning',
        estimatedMinutes: 90,
        difficulty: 4,
        priority: 85,
        status: 'pending',
        dependsOn: [`task-${Date.now()}-1`],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: `task-${Date.now()}-3`,
        goalId: newGoal.id,
        userId: state.user!.uid,
        title: '実行可能なアクションプラン作成',
        description: '具体的な実行ステップを詳細に計画する',
        category: 'planning',
        estimatedMinutes: 150,
        difficulty: 4,
        priority: 80,
        status: 'pending',
        dependsOn: [`task-${Date.now()}-2`],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
    ];

    actions.addGoal(newGoal);
    mockTasks.forEach(task => actions.addTask(task));

    // Update goal progress
    actions.updateGoal(newGoal.id, {
      progress: {
        completedTasks: 0,
        totalTasks: mockTasks.length,
        percentage: 0
      }
    });
  };

  const handleTasksAccept = (tasks: Task[]) => {
    // Simulate scheduling optimization
    const scheduledTasks = tasks.map((task, index) => {
      const startTime = new Date();
      startTime.setDate(startTime.getDate() + Math.floor(index / 3)); // Spread over multiple days
      startTime.setHours(9 + (index % 8), 0, 0, 0); // Schedule between 9 AM and 5 PM
      
      const endTime = new Date(startTime);
      endTime.setMinutes(endTime.getMinutes() + task.estimatedMinutes);
      
      return {
        ...task,
        status: 'scheduled' as const,
        scheduledAt: startTime.toISOString(),
        scheduledEndAt: endTime.toISOString()
      };
    });

    // Update tasks with schedule
    scheduledTasks.forEach(task => {
      actions.updateTask(task.id, {
        status: task.status,
        scheduledAt: task.scheduledAt,
        scheduledEndAt: task.scheduledEndAt
      });
    });

    actions.setView('calendar');
  };

  switch (state.currentView) {
    case 'landing':
      return <LandingPage onLogin={() => actions.setView('login')} />;
    
    case 'login':
      return (
        <LoginPage
          onLogin={actions.login}
          onBack={() => actions.setView('landing')}
          isLoading={state.isLoading}
        />
      );
    
    case 'dashboard':
      return (
        <Dashboard
          user={state.user!}
          goals={state.goals}
          tasks={state.tasks}
          reviews={state.reviews}
          onNavigate={actions.setView}
        />
      );
    
    case 'goal-input':
      return (
        <GoalInput
          onSubmit={handleGoalSubmit}
          onBack={() => actions.setView('dashboard')}
          isProcessing={state.isLoading}
        />
      );
    
    case 'ai-breakdown':
      const latestGoal = state.goals[state.goals.length - 1];
      const goalTasks = state.tasks.filter(t => t.goalId === latestGoal?.id);
      
      return (
        <AIBreakdownPage
          goal={latestGoal}
          tasks={goalTasks}
          onAccept={handleTasksAccept}
          onBack={() => actions.setView('goal-input')}
        />
      );
    
    case 'calendar':
      return (
        <CalendarView
          tasks={state.tasks}
          goals={state.goals}
          onBack={() => actions.setView('dashboard')}
          onTaskUpdate={actions.updateTask}
        />
      );
    
    case 'review':
      return (
        <DailyReview
          tasks={state.tasks}
          onSubmit={actions.addReview}
          onBack={() => actions.setView('dashboard')}
        />
      );
    
    default:
      return <LandingPage onLogin={() => actions.setView('login')} />;
  }
}

export default App;
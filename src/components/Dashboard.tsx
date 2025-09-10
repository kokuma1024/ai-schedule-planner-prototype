import React from 'react';
import { BarChart3, Target, Calendar, TrendingUp, Clock, CheckCircle, Plus, Bell } from 'lucide-react';
import { User, Goal, Task, Review } from '../types';

interface DashboardProps {
  user: User;
  goals: Goal[];
  tasks: Task[];
  reviews: Review[];
  onNavigate: (view: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  user,
  goals,
  tasks,
  reviews,
  onNavigate
}) => {
  // Calculate statistics
  const activeGoals = goals.filter(g => g.status === 'active');
  const todayTasks = tasks.filter(task => {
    if (!task.scheduledAt) return false;
    const taskDate = new Date(task.scheduledAt).toDateString();
    const today = new Date().toDateString();
    return taskDate === today;
  });

  const completedToday = todayTasks.filter(t => t.status === 'completed').length;
  const completionRate = todayTasks.length > 0 ? (completedToday / todayTasks.length) * 100 : 0;

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.status === 'completed').length;
  const overallCompletion = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

  // Get next task
  const nextTask = todayTasks
    .filter(t => t.status === 'scheduled' || t.status === 'pending')
    .sort((a, b) => {
      if (!a.scheduledAt || !b.scheduledAt) return 0;
      return new Date(a.scheduledAt).getTime() - new Date(b.scheduledAt).getTime();
    })[0];

  const recentActivity = [
    {
      id: '1',
      type: 'task-completed' as const,
      timestamp: new Date().toISOString(),
      description: 'クラウドワークスに登録を完了しました',
      relatedGoal: { id: '1', title: '副業で月10万円稼ぎたい' }
    },
    {
      id: '2',
      type: 'review-completed' as const,
      timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
      description: '昨日の振り返りを完了しました',
    },
    {
      id: '3',
      type: 'goal-created' as const,
      timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      description: '新しい目標「TOEIC800点取得」を作成しました',
    }
  ];

  const formatTime = (dateString: string) => {
    return new Date(dateString).toLocaleTimeString('ja-JP', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getRelativeTime = (dateString: string) => {
    const now = new Date();
    const date = new Date(dateString);
    const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60);
    
    if (diffInHours < 1) {
      return 'たった今';
    } else if (diffInHours < 24) {
      return `${Math.floor(diffInHours)}時間前`;
    } else {
      return `${Math.floor(diffInHours / 24)}日前`;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                おはようございます、{user.displayName}さん
              </h1>
              <p className="text-gray-600">今日も目標に向かって頑張りましょう！</p>
            </div>
            
            <div className="flex items-center space-x-4">
              <button className="relative p-2 text-gray-400 hover:text-gray-600">
                <Bell className="w-6 h-6" />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
              </button>
              
              <div className="flex items-center space-x-3">
                {user.photoURL ? (
                  <img
                    src={user.photoURL}
                    alt={user.displayName}
                    className="w-10 h-10 rounded-full"
                  />
                ) : (
                  <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-semibold">
                    {user.displayName?.charAt(0) || 'U'}
                  </div>
                )}
                <div className="hidden md:block">
                  <p className="text-sm font-medium text-gray-900">{user.displayName}</p>
                  <p className="text-xs text-gray-500">{user.email}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">今日のタスク</p>
                <p className="text-2xl font-bold text-gray-900">
                  {completedToday}/{todayTasks.length}
                </p>
              </div>
              <div className="p-3 bg-blue-100 rounded-full">
                <CheckCircle className="w-6 h-6 text-blue-600" />
              </div>
            </div>
            <div className="mt-4">
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${completionRate}%` }}
                ></div>
              </div>
              <p className="text-sm text-gray-600 mt-2">{completionRate.toFixed(0)}% 完了</p>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">アクティブな目標</p>
                <p className="text-2xl font-bold text-gray-900">{activeGoals.length}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <Target className="w-6 h-6 text-green-600" />
              </div>
            </div>
            <p className="text-sm text-gray-600 mt-4">
              全体進捗: {overallCompletion.toFixed(0)}%
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">今週のレビュー</p>
                <p className="text-2xl font-bold text-gray-900">
                  {reviews.filter(r => {
                    const reviewDate = new Date(r.date);
                    const weekAgo = new Date();
                    weekAgo.setDate(weekAgo.getDate() - 7);
                    return reviewDate >= weekAgo;
                  }).length}
                </p>
              </div>
              <div className="p-3 bg-purple-100 rounded-full">
                <BarChart3 className="w-6 h-6 text-purple-600" />
              </div>
            </div>
            <p className="text-sm text-gray-600 mt-4">
              継続ストリーク: {reviews.length}日
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">今月の時間</p>
                <p className="text-2xl font-bold text-gray-900">
                  {Math.floor(tasks.reduce((sum, task) => sum + (task.actualMinutes || task.estimatedMinutes), 0) / 60)}h
                </p>
              </div>
              <div className="p-3 bg-orange-100 rounded-full">
                <Clock className="w-6 h-6 text-orange-600" />
              </div>
            </div>
            <div className="flex items-center mt-4 text-sm">
              <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
              <span className="text-green-600">+12% 先月比</span>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Today's Schedule */}
            <div className="bg-white rounded-lg shadow-sm">
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-gray-900">今日のスケジュール</h2>
                  <button
                    onClick={() => onNavigate('calendar')}
                    className="text-blue-600 hover:text-blue-700 font-medium"
                  >
                    全て表示
                  </button>
                </div>
              </div>
              
              <div className="p-6">
                {todayTasks.length === 0 ? (
                  <div className="text-center py-8">
                    <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-500">今日のタスクはありません</p>
                    <button
                      onClick={() => onNavigate('goal-input')}
                      className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                    >
                      新しい目標を追加
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {todayTasks.slice(0, 5).map(task => {
                      const goal = goals.find(g => g.id === task.goalId);
                      return (
                        <div key={task.id} className="flex items-center space-x-4 p-3 rounded-lg hover:bg-gray-50">
                          <div className={`p-2 rounded-full ${
                            task.status === 'completed' ? 'bg-green-100' : 
                            task.status === 'in-progress' ? 'bg-blue-100' : 'bg-gray-100'
                          }`}>
                            <CheckCircle className={`w-5 h-5 ${
                              task.status === 'completed' ? 'text-green-600' : 
                              task.status === 'in-progress' ? 'text-blue-600' : 'text-gray-600'
                            }`} />
                          </div>
                          
                          <div className="flex-1">
                            <h3 className="font-medium text-gray-900">{task.title}</h3>
                            <div className="flex items-center space-x-4 text-sm text-gray-600 mt-1">
                              {task.scheduledAt && (
                                <span>{formatTime(task.scheduledAt)}</span>
                              )}
                              <span>{task.estimatedMinutes}分</span>
                              {goal && <span>{goal.title}</span>}
                            </div>
                          </div>
                          
                          <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                            task.status === 'completed' ? 'bg-green-100 text-green-800' : 
                            task.status === 'in-progress' ? 'bg-blue-100 text-blue-800' : 
                            'bg-gray-100 text-gray-800'
                          }`}>
                            {task.status === 'completed' ? '完了' : 
                             task.status === 'in-progress' ? '実行中' : '予定'}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>

            {/* Goals Progress */}
            <div className="bg-white rounded-lg shadow-sm">
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-gray-900">目標の進捗</h2>
                  <button
                    onClick={() => onNavigate('goal-input')}
                    className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                    <span>新しい目標</span>
                  </button>
                </div>
              </div>
              
              <div className="p-6">
                {activeGoals.length === 0 ? (
                  <div className="text-center py-8">
                    <Target className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-500">まだ目標が設定されていません</p>
                    <button
                      onClick={() => onNavigate('goal-input')}
                      className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                    >
                      最初の目標を作成
                    </button>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {activeGoals.map(goal => (
                      <div key={goal.id} className="border-l-4 border-blue-500 pl-4">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h3 className="font-semibold text-gray-900">{goal.title}</h3>
                            <p className="text-sm text-gray-600 mt-1">{goal.description}</p>
                          </div>
                          <div className="text-right">
                            <div className="text-2xl font-bold text-blue-600">
                              {goal.progress.percentage.toFixed(0)}%
                            </div>
                            <div className="text-xs text-gray-500">
                              {goal.progress.completedTasks}/{goal.progress.totalTasks}
                            </div>
                          </div>
                        </div>
                        
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${goal.progress.percentage}%` }}
                          ></div>
                        </div>
                        
                        <div className="flex items-center justify-between text-sm text-gray-600 mt-2">
                          <span>カテゴリ: {goal.category}</span>
                          {goal.targetDate && (
                            <span>目標日: {new Date(goal.targetDate).toLocaleDateString('ja-JP')}</span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            {/* Next Task */}
            {nextTask && (
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-6">
                <h3 className="font-semibold text-blue-900 mb-4">次のタスク</h3>
                <div className="bg-white rounded-lg p-4">
                  <h4 className="font-medium text-gray-900 mb-2">{nextTask.title}</h4>
                  <p className="text-sm text-gray-600 mb-3">{nextTask.description}</p>
                  
                  <div className="flex items-center space-x-4 text-sm text-gray-600 mb-4">
                    {nextTask.scheduledAt && (
                      <div className="flex items-center space-x-1">
                        <Clock className="w-4 h-4" />
                        <span>{formatTime(nextTask.scheduledAt)}</span>
                      </div>
                    )}
                    <span>{nextTask.estimatedMinutes}分</span>
                  </div>
                  
                  <button className="w-full bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors">
                    開始する
                  </button>
                </div>
              </div>
            )}

            {/* Quick Actions */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="font-semibold text-gray-900 mb-4">クイックアクション</h3>
              <div className="space-y-3">
                <button
                  onClick={() => onNavigate('goal-input')}
                  className="w-full text-left p-3 rounded-lg border border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-colors"
                >
                  <div className="flex items-center space-x-3">
                    <Plus className="w-5 h-5 text-blue-600" />
                    <span className="font-medium">新しい目標を追加</span>
                  </div>
                </button>
                
                <button
                  onClick={() => onNavigate('review')}
                  className="w-full text-left p-3 rounded-lg border border-gray-200 hover:border-green-300 hover:bg-green-50 transition-colors"
                >
                  <div className="flex items-center space-x-3">
                    <BarChart3 className="w-5 h-5 text-green-600" />
                    <span className="font-medium">今日の振り返り</span>
                  </div>
                </button>
                
                <button
                  onClick={() => onNavigate('calendar')}
                  className="w-full text-left p-3 rounded-lg border border-gray-200 hover:border-purple-300 hover:bg-purple-50 transition-colors"
                >
                  <div className="flex items-center space-x-3">
                    <Calendar className="w-5 h-5 text-purple-600" />
                    <span className="font-medium">スケジュール確認</span>
                  </div>
                </button>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="font-semibold text-gray-900 mb-4">最近のアクティビティ</h3>
              <div className="space-y-4">
                {recentActivity.map(activity => (
                  <div key={activity.id} className="flex items-start space-x-3">
                    <div className={`p-2 rounded-full ${
                      activity.type === 'task-completed' ? 'bg-green-100' :
                      activity.type === 'review-completed' ? 'bg-blue-100' :
                      'bg-purple-100'
                    }`}>
                      {activity.type === 'task-completed' && <CheckCircle className="w-4 h-4 text-green-600" />}
                      {activity.type === 'review-completed' && <BarChart3 className="w-4 h-4 text-blue-600" />}
                      {activity.type === 'goal-created' && <Target className="w-4 h-4 text-purple-600" />}
                    </div>
                    
                    <div className="flex-1">
                      <p className="text-sm text-gray-900">{activity.description}</p>
                      <div className="flex items-center space-x-2 text-xs text-gray-500 mt-1">
                        <span>{getRelativeTime(activity.timestamp)}</span>
                        {activity.relatedGoal && (
                          <span>• {activity.relatedGoal.title}</span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
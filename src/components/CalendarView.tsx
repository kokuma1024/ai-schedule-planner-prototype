import React, { useState } from 'react';
import { ArrowLeft, Calendar, ChevronLeft, ChevronRight, Plus, Clock, Target } from 'lucide-react';
import { Task, Goal } from '../types';

interface CalendarViewProps {
  tasks: Task[];
  goals: Goal[];
  onBack: () => void;
  onTaskUpdate: (taskId: string, updates: Partial<Task>) => void;
}

export const CalendarView: React.FC<CalendarViewProps> = ({
  tasks,
  goals,
  onBack,
  onTaskUpdate
}) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [viewMode, setViewMode] = useState<'week' | 'day'>('week');

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('ja-JP', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatTime = (dateString: string) => {
    return new Date(dateString).toLocaleTimeString('ja-JP', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getWeekDays = (date: Date) => {
    const start = new Date(date);
    start.setDate(date.getDate() - date.getDay());
    
    const days = [];
    for (let i = 0; i < 7; i++) {
      const day = new Date(start);
      day.setDate(start.getDate() + i);
      days.push(day);
    }
    return days;
  };

  const getTasksForDate = (date: Date) => {
    const dateStr = date.toISOString().split('T')[0];
    return tasks.filter(task => {
      if (!task.scheduledAt) return false;
      const taskDate = new Date(task.scheduledAt).toISOString().split('T')[0];
      return taskDate === dateStr;
    }).sort((a, b) => {
      if (!a.scheduledAt || !b.scheduledAt) return 0;
      return new Date(a.scheduledAt).getTime() - new Date(b.scheduledAt).getTime();
    });
  };

  const getGoalById = (goalId: string) => {
    return goals.find(goal => goal.id === goalId);
  };

  const getStatusColor = (status: Task['status']) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'in-progress':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'scheduled':
        return 'bg-gray-100 text-gray-800 border-gray-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const weekDays = getWeekDays(currentDate);
  const today = new Date();

  const navigateWeek = (direction: 'prev' | 'next') => {
    const newDate = new Date(currentDate);
    newDate.setDate(currentDate.getDate() + (direction === 'next' ? 7 : -7));
    setCurrentDate(newDate);
  };

  const navigateDay = (direction: 'prev' | 'next') => {
    const newDate = new Date(currentDate);
    newDate.setDate(currentDate.getDate() + (direction === 'next' ? 1 : -1));
    setCurrentDate(newDate);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={onBack}
                className="flex items-center text-gray-600 hover:text-gray-900 transition-colors"
              >
                <ArrowLeft className="w-5 h-5 mr-2" />
                戻る
              </button>
              <div className="flex items-center space-x-2">
                <Calendar className="w-6 h-6 text-blue-600" />
                <h1 className="text-2xl font-bold text-gray-900">スケジュール</h1>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex bg-gray-100 rounded-lg p-1">
                <button
                  onClick={() => setViewMode('week')}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    viewMode === 'week'
                      ? 'bg-white text-blue-600 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  週表示
                </button>
                <button
                  onClick={() => setViewMode('day')}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    viewMode === 'day'
                      ? 'bg-white text-blue-600 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  日表示
                </button>
              </div>

              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center space-x-2">
                <Plus className="w-4 h-4" />
                <span>タスク追加</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Calendar Navigation */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => viewMode === 'week' ? navigateWeek('prev') : navigateDay('prev')}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <h2 className="text-xl font-semibold text-gray-900">
                {viewMode === 'week' 
                  ? `${weekDays[0].toLocaleDateString('ja-JP', { month: 'long', year: 'numeric' })} 週`
                  : formatDate(currentDate)
                }
              </h2>
              <button
                onClick={() => viewMode === 'week' ? navigateWeek('next') : navigateDay('next')}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <button
              onClick={() => setCurrentDate(new Date())}
              className="text-blue-600 hover:text-blue-700 font-medium"
            >
              今日
            </button>
          </div>
        </div>
      </div>

      {/* Calendar Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {viewMode === 'week' ? (
          // Week View
          <div className="bg-white rounded-lg shadow-sm">
            <div className="grid grid-cols-7 border-b border-gray-200">
              {['日', '月', '火', '水', '木', '金', '土'].map((day, index) => (
                <div key={day} className="p-4 text-center font-medium text-gray-700 border-r border-gray-200 last:border-r-0">
                  {day}
                </div>
              ))}
            </div>
            
            <div className="grid grid-cols-7 divide-x divide-gray-200">
              {weekDays.map((day, index) => {
                const dayTasks = getTasksForDate(day);
                const isToday = day.toDateString() === today.toDateString();
                
                return (
                  <div key={index} className="min-h-[200px] p-2">
                    <div className={`text-center mb-2 ${isToday ? 'font-bold text-blue-600' : 'text-gray-700'}`}>
                      {day.getDate()}
                    </div>
                    
                    <div className="space-y-1">
                      {dayTasks.slice(0, 3).map(task => {
                        const goal = getGoalById(task.goalId);
                        return (
                          <button
                            key={task.id}
                            onClick={() => setSelectedTask(task)}
                            className={`w-full text-left p-2 rounded text-xs border ${getStatusColor(task.status)} hover:opacity-80 transition-opacity`}
                          >
                            <div className="font-medium truncate">{task.title}</div>
                            {task.scheduledAt && (
                              <div className="text-gray-600 mt-1">
                                {formatTime(task.scheduledAt)}
                              </div>
                            )}
                          </button>
                        );
                      })}
                      
                      {dayTasks.length > 3 && (
                        <div className="text-center text-gray-500 text-xs py-1">
                          +{dayTasks.length - 3} 個のタスク
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          // Day View
          <div className="grid lg:grid-cols-4 gap-8">
            <div className="lg:col-span-3">
              <div className="bg-white rounded-lg shadow-sm">
                <div className="p-6 border-b border-gray-200">
                  <h3 className="text-lg font-semibold text-gray-900">
                    {formatDate(currentDate)}のスケジュール
                  </h3>
                </div>
                
                <div className="p-6">
                  {(() => {
                    const dayTasks = getTasksForDate(currentDate);
                    
                    if (dayTasks.length === 0) {
                      return (
                        <div className="text-center py-12">
                          <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                          <p className="text-gray-500">この日にスケジュールされたタスクはありません</p>
                        </div>
                      );
                    }
                    
                    return (
                      <div className="space-y-4">
                        {dayTasks.map(task => {
                          const goal = getGoalById(task.goalId);
                          return (
                            <div key={task.id} className={`p-4 rounded-lg border ${getStatusColor(task.status)}`}>
                              <div className="flex items-start justify-between">
                                <div className="flex-1">
                                  <h4 className="font-semibold text-gray-900 mb-2">{task.title}</h4>
                                  <p className="text-gray-600 text-sm mb-3">{task.description}</p>
                                  
                                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                                    <div className="flex items-center space-x-1">
                                      <Clock className="w-4 h-4" />
                                      <span>
                                        {task.scheduledAt && formatTime(task.scheduledAt)} 
                                        ({task.estimatedMinutes}分)
                                      </span>
                                    </div>
                                    {goal && (
                                      <div className="flex items-center space-x-1">
                                        <Target className="w-4 h-4" />
                                        <span>{goal.title}</span>
                                      </div>
                                    )}
                                  </div>
                                </div>
                                
                                <div className="ml-4">
                                  <select
                                    value={task.status}
                                    onChange={(e) => onTaskUpdate(task.id, { status: e.target.value as Task['status'] })}
                                    className="text-sm border border-gray-300 rounded px-2 py-1"
                                  >
                                    <option value="scheduled">予定</option>
                                    <option value="in-progress">実行中</option>
                                    <option value="completed">完了</option>
                                    <option value="skipped">スキップ</option>
                                  </select>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    );
                  })()}
                </div>
              </div>
            </div>
            
            {/* Sidebar */}
            <div className="space-y-6">
              {/* Daily Summary */}
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">今日のサマリー</h3>
                <div className="space-y-4">
                  {(() => {
                    const dayTasks = getTasksForDate(currentDate);
                    const completed = dayTasks.filter(t => t.status === 'completed').length;
                    const total = dayTasks.length;
                    const totalMinutes = dayTasks.reduce((sum, t) => sum + t.estimatedMinutes, 0);
                    
                    return (
                      <>
                        <div>
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-gray-600">進捗</span>
                            <span className="font-semibold">{completed}/{total}</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                              style={{ width: `${total > 0 ? (completed / total) * 100 : 0}%` }}
                            ></div>
                          </div>
                        </div>
                        
                        <div className="flex justify-between">
                          <span className="text-gray-600">予定時間</span>
                          <span className="font-semibold">{Math.floor(totalMinutes / 60)}h {totalMinutes % 60}m</span>
                        </div>
                      </>
                    );
                  })()}
                </div>
              </div>
              
              {/* Goals Overview */}
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">アクティブな目標</h3>
                <div className="space-y-3">
                  {goals.filter(g => g.status === 'active').slice(0, 3).map(goal => (
                    <div key={goal.id} className="flex items-center space-x-3">
                      <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                      <div className="flex-1">
                        <div className="text-sm font-medium text-gray-900">{goal.title}</div>
                        <div className="text-xs text-gray-500">
                          {goal.progress.percentage.toFixed(0)}% 完了
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Task Detail Modal */}
      {selectedTask && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">{selectedTask.title}</h3>
              <button
                onClick={() => setSelectedTask(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <p className="text-gray-600 mb-4">{selectedTask.description}</p>
            
            <div className="space-y-3 mb-6">
              {selectedTask.scheduledAt && (
                <div className="flex items-center space-x-2">
                  <Clock className="w-4 h-4 text-gray-500" />
                  <span className="text-sm text-gray-600">
                    {formatTime(selectedTask.scheduledAt)} ({selectedTask.estimatedMinutes}分)
                  </span>
                </div>
              )}
              
              {(() => {
                const goal = getGoalById(selectedTask.goalId);
                if (!goal) return null;
                
                return (
                  <div className="flex items-center space-x-2">
                    <Target className="w-4 h-4 text-gray-500" />
                    <span className="text-sm text-gray-600">{goal.title}</span>
                  </div>
                );
              })()}
            </div>
            
            <div className="flex justify-between items-center">
              <select
                value={selectedTask.status}
                onChange={(e) => {
                  onTaskUpdate(selectedTask.id, { status: e.target.value as Task['status'] });
                  setSelectedTask({ ...selectedTask, status: e.target.value as Task['status'] });
                }}
                className="border border-gray-300 rounded px-3 py-2"
              >
                <option value="scheduled">予定</option>
                <option value="in-progress">実行中</option>
                <option value="completed">完了</option>
                <option value="skipped">スキップ</option>
              </select>
              
              <button
                onClick={() => setSelectedTask(null)}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                閉じる
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
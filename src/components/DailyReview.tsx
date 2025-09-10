import React, { useState, useEffect } from 'react';
import { ArrowLeft, Clock, Star, CheckCircle, Circle, SkipForward, Play } from 'lucide-react';
import { Task, TaskReview, Review } from '../types';

interface DailyReviewProps {
  tasks: Task[];
  onSubmit: (review: Review) => void;
  onBack: () => void;
}

export const DailyReview: React.FC<DailyReviewProps> = ({
  tasks,
  onSubmit,
  onBack
}) => {
  const [currentStep, setCurrentStep] = useState<'intro' | 'tasks' | 'overall' | 'reflection' | 'complete'>('intro');
  const [taskReviews, setTaskReviews] = useState<TaskReview[]>([]);
  const [currentTaskIndex, setCurrentTaskIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [isActive, setIsActive] = useState(false);
  
  // Overall ratings
  const [satisfaction, setSatisfaction] = useState(3);
  const [productivity, setProductivity] = useState(3);
  const [energy, setEnergy] = useState(3);
  const [focus, setFocus] = useState(3);
  
  // Reflection
  const [whatWentWell, setWhatWentWell] = useState('');
  const [whatWentWrong, setWhatWentWrong] = useState('');
  const [lessonsLearned, setLessonsLearned] = useState('');
  const [tomorrowFocus, setTomorrowFocus] = useState('');

  const todayTasks = tasks.filter(task => {
    if (!task.scheduledAt) return false;
    const taskDate = new Date(task.scheduledAt).toDateString();
    const today = new Date().toDateString();
    return taskDate === today;
  });

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(timeLeft => timeLeft - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      // Auto-submit when time is up
      handleSubmitReview();
    }
    
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, timeLeft]);

  const startTimer = () => {
    setIsActive(true);
    setCurrentStep('tasks');
    
    // Initialize task reviews
    const initialReviews: TaskReview[] = todayTasks.map(task => ({
      taskId: task.id,
      taskTitle: task.title,
      status: task.status === 'completed' ? 'completed' : 'not-started',
      completionRate: task.status === 'completed' ? 1 : 0,
      actualMinutes: task.actualMinutes,
      qualityRating: 3,
      notes: ''
    }));
    
    setTaskReviews(initialReviews);
  };

  const updateTaskReview = (updates: Partial<TaskReview>) => {
    setTaskReviews(prev => 
      prev.map((review, index) => 
        index === currentTaskIndex ? { ...review, ...updates } : review
      )
    );
  };

  const nextTask = () => {
    if (currentTaskIndex < todayTasks.length - 1) {
      setCurrentTaskIndex(prev => prev + 1);
    } else {
      setCurrentStep('overall');
    }
  };

  const previousTask = () => {
    if (currentTaskIndex > 0) {
      setCurrentTaskIndex(prev => prev - 1);
    }
  };

  const handleSubmitReview = () => {
    const review: Review = {
      id: `review-${Date.now()}`,
      userId: 'user1',
      date: new Date().toISOString().split('T')[0],
      taskReviews,
      overall: {
        satisfaction,
        productivity,
        energy,
        focus
      },
      reflection: {
        whatWentWell,
        whatWentWrong,
        lessonsLearned,
        tomorrowFocus
      },
      createdAt: new Date().toISOString(),
      completedIn: 60 - timeLeft
    };

    onSubmit(review);
    setCurrentStep('complete');
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const RatingStars = ({ value, onChange, label }: {
    value: number;
    onChange: (value: number) => void;
    label: string;
  }) => (
    <div className="flex items-center justify-between">
      <span className="text-sm font-medium text-gray-700">{label}</span>
      <div className="flex space-x-1">
        {[1, 2, 3, 4, 5].map((rating) => (
          <button
            key={rating}
            onClick={() => onChange(rating)}
            className={`${
              rating <= value ? 'text-yellow-400' : 'text-gray-300'
            } hover:text-yellow-400 transition-colors`}
          >
            <Star className="w-5 h-5 fill-current" />
          </button>
        ))}
      </div>
    </div>
  );

  if (currentStep === 'intro') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
        <div className="max-w-2xl mx-auto px-4 py-8">
          <div className="flex items-center mb-8">
            <button
              onClick={onBack}
              className="flex items-center text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              戻る
            </button>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Clock className="w-8 h-8 text-blue-600" />
            </div>

            <h1 className="text-3xl font-bold text-gray-900 mb-4">今日の振り返りタイム</h1>
            <p className="text-xl text-gray-600 mb-8">
              60秒で今日の進捗をレビューしましょう
            </p>

            <div className="bg-blue-50 rounded-lg p-6 mb-8">
              <h3 className="font-semibold text-blue-900 mb-4">今日のタスク一覧</h3>
              <div className="space-y-2">
                {todayTasks.length === 0 ? (
                  <p className="text-blue-700">今日予定されたタスクはありません</p>
                ) : (
                  todayTasks.map(task => (
                    <div key={task.id} className="flex items-center justify-between bg-white rounded p-3">
                      <div className="flex items-center space-x-3">
                        {task.status === 'completed' ? (
                          <CheckCircle className="w-5 h-5 text-green-500" />
                        ) : (
                          <Circle className="w-5 h-5 text-gray-400" />
                        )}
                        <span className="text-gray-700">{task.title}</span>
                      </div>
                      <span className="text-sm text-gray-500">
                        {task.estimatedMinutes}分
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="space-y-4">
              <div className="text-4xl font-bold text-blue-600">60</div>
              <p className="text-gray-600">秒でレビュー完了</p>
              
              <button
                onClick={startTimer}
                disabled={todayTasks.length === 0}
                className="bg-blue-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2 mx-auto"
              >
                <Play className="w-5 h-5" />
                <span>レビュー開始</span>
              </button>
            </div>

            {todayTasks.length === 0 && (
              <p className="text-sm text-gray-500 mt-4">
                今日のタスクがないため、レビューをスキップできます
              </p>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (currentStep === 'complete') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center">
        <div className="max-w-md mx-auto px-4">
          <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>

            <h1 className="text-2xl font-bold text-gray-900 mb-4">レビュー完了！</h1>
            <p className="text-gray-600 mb-8">
              お疲れ様でした。明日のスケジュールを最適化しています...
            </p>

            <div className="bg-gray-50 rounded-lg p-4 mb-8">
              <div className="text-2xl font-bold text-blue-600 mb-2">
                {60 - timeLeft}秒
              </div>
              <p className="text-sm text-gray-600">レビュー完了時間</p>
            </div>

            <button
              onClick={onBack}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              ダッシュボードに戻る
            </button>
          </div>
        </div>
      </div>
    );
  }

  const currentTask = todayTasks[currentTaskIndex];
  const currentReview = taskReviews[currentTaskIndex];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <div className="max-w-2xl mx-auto px-4 py-8">
        {/* Timer Header */}
        <div className="bg-white rounded-xl shadow-sm p-4 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className={`text-2xl font-bold ${timeLeft <= 10 ? 'text-red-500' : 'text-blue-600'}`}>
                {formatTime(timeLeft)}
              </div>
              <div className="text-gray-600">残り時間</div>
            </div>
            
            <div className="flex items-center space-x-2">
              <div className="text-sm text-gray-600">
                ステップ {currentStep === 'tasks' ? `${currentTaskIndex + 1}/${todayTasks.length}` : 
                         currentStep === 'overall' ? `${todayTasks.length + 1}/${todayTasks.length + 2}` :
                         `${todayTasks.length + 2}/${todayTasks.length + 2}`}
              </div>
            </div>
          </div>
          
          <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
            <div 
              className={`h-2 rounded-full transition-all duration-1000 ${timeLeft <= 10 ? 'bg-red-500' : 'bg-blue-600'}`}
              style={{ width: `${((60 - timeLeft) / 60) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Task Review */}
        {currentStep === 'tasks' && currentTask && currentReview && (
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">{currentTask.title}</h2>
              <p className="text-gray-600">{currentTask.description}</p>
            </div>

            <div className="space-y-6">
              {/* Completion Status */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">実行状況</label>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { value: 'completed', label: '完了', icon: CheckCircle, color: 'green' },
                    { value: 'partial', label: '一部完了', icon: Circle, color: 'yellow' },
                    { value: 'not-started', label: '未実行', icon: Circle, color: 'gray' },
                    { value: 'skipped', label: 'スキップ', icon: SkipForward, color: 'red' }
                  ].map(option => (
                    <button
                      key={option.value}
                      onClick={() => updateTaskReview({ 
                        status: option.value as any,
                        completionRate: option.value === 'completed' ? 1 : 
                                       option.value === 'partial' ? 0.5 : 0
                      })}
                      className={`p-3 rounded-lg border-2 transition-colors flex items-center justify-center space-x-2 ${
                        currentReview.status === option.value
                          ? `border-${option.color}-500 bg-${option.color}-50`
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <option.icon className={`w-5 h-5 ${
                        currentReview.status === option.value 
                          ? `text-${option.color}-600` 
                          : 'text-gray-400'
                      }`} />
                      <span className={`text-sm font-medium ${
                        currentReview.status === option.value
                          ? `text-${option.color}-700`
                          : 'text-gray-600'
                      }`}>
                        {option.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Quality Rating */}
              <div>
                <RatingStars
                  value={currentReview.qualityRating}
                  onChange={(value) => updateTaskReview({ qualityRating: value })}
                  label="品質満足度"
                />
              </div>

              {/* Quick Notes */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  メモ（任意）
                </label>
                <input
                  type="text"
                  value={currentReview.notes || ''}
                  onChange={(e) => updateTaskReview({ notes: e.target.value })}
                  placeholder="簡潔なメモ..."
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  maxLength={100}
                />
              </div>
            </div>

            {/* Navigation */}
            <div className="flex justify-between items-center mt-8">
              <button
                onClick={previousTask}
                disabled={currentTaskIndex === 0}
                className="text-gray-600 hover:text-gray-900 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                前のタスク
              </button>
              
              <span className="text-sm text-gray-500">
                {currentTaskIndex + 1} / {todayTasks.length}
              </span>
              
              <button
                onClick={nextTask}
                className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors"
              >
                {currentTaskIndex === todayTasks.length - 1 ? '全体評価へ' : '次のタスク'}
              </button>
            </div>
          </div>
        )}

        {/* Overall Review */}
        {currentStep === 'overall' && (
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">今日の全体評価</h2>

            <div className="space-y-6">
              <RatingStars
                value={satisfaction}
                onChange={setSatisfaction}
                label="満足度"
              />
              
              <RatingStars
                value={productivity}
                onChange={setProductivity}
                label="生産性"
              />
              
              <RatingStars
                value={energy}
                onChange={setEnergy}
                label="エネルギー"
              />
              
              <RatingStars
                value={focus}
                onChange={setFocus}
                label="集中度"
              />
            </div>

            <div className="flex justify-between items-center mt-8">
              <button
                onClick={() => setCurrentStep('tasks')}
                className="text-gray-600 hover:text-gray-900"
              >
                タスクレビューに戻る
              </button>
              
              <button
                onClick={() => setCurrentStep('reflection')}
                className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors"
              >
                振り返りへ
              </button>
            </div>
          </div>
        )}

        {/* Reflection */}
        {currentStep === 'reflection' && (
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">今日の振り返り</h2>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  うまくいったこと
                </label>
                <input
                  type="text"
                  value={whatWentWell}
                  onChange={(e) => setWhatWentWell(e.target.value)}
                  placeholder="例：集中して作業できた"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  maxLength={100}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  改善点
                </label>
                <input
                  type="text"
                  value={whatWentWrong}
                  onChange={(e) => setWhatWentWrong(e.target.value)}
                  placeholder="例：時間管理が甘かった"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  maxLength={100}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  明日の重点項目
                </label>
                <input
                  type="text"
                  value={tomorrowFocus}
                  onChange={(e) => setTomorrowFocus(e.target.value)}
                  placeholder="例：朝一番に重要なタスクを実行"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  maxLength={100}
                />
              </div>
            </div>

            <div className="flex justify-between items-center mt-8">
              <button
                onClick={() => setCurrentStep('overall')}
                className="text-gray-600 hover:text-gray-900"
              >
                全体評価に戻る
              </button>
              
              <button
                onClick={handleSubmitReview}
                className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors"
              >
                レビュー完了
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
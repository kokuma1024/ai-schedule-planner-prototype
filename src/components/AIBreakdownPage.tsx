import React, { useState, useEffect } from 'react';
import { ArrowLeft, Check, Clock, AlertTriangle, Lightbulb, Edit, Save, X, ChevronDown, ChevronUp } from 'lucide-react';
import { Goal, Task, TaskCategory, AIAnalysisResult } from '../types';

interface AIBreakdownPageProps {
  goal: Goal;
  tasks: Task[];
  onAccept: (tasks: Task[]) => void;
  onBack: () => void;
}

export const AIBreakdownPage: React.FC<AIBreakdownPageProps> = ({
  goal,
  tasks: initialTasks,
  onAccept,
  onBack
}) => {
  const [tasks, setTasks] = useState(initialTasks);
  const [editingTask, setEditingTask] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const [editEstimatedMinutes, setEditEstimatedMinutes] = useState(0);
  const [showAllTasks, setShowAllTasks] = useState(false);
  const [currentStep, setCurrentStep] = useState<'analysis' | 'tasks'>('analysis');

  const categoryLabels: Record<TaskCategory, string> = {
    research: '調査・リサーチ',
    learning: '学習・勉強',
    creation: '制作・作成',
    communication: 'コミュニケーション',
    planning: '計画・準備',
    execution: '実行・作業',
    review: '確認・レビュー'
  };

  const difficultyLabels = {
    1: '易しい',
    2: 'やや易しい',
    3: '普通',
    4: 'やや難しい',
    5: '難しい'
  };

  useEffect(() => {
    // AI分析のアニメーション演出
    const timer = setTimeout(() => {
      setCurrentStep('tasks');
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const handleEditTask = (task: Task) => {
    setEditingTask(task.id);
    setEditTitle(task.title);
    setEditDescription(task.description);
    setEditEstimatedMinutes(task.estimatedMinutes);
  };

  const handleSaveEdit = () => {
    if (!editingTask) return;

    setTasks(prev => prev.map(task => 
      task.id === editingTask 
        ? {
            ...task,
            title: editTitle,
            description: editDescription,
            estimatedMinutes: editEstimatedMinutes
          }
        : task
    ));

    setEditingTask(null);
  };

  const handleCancelEdit = () => {
    setEditingTask(null);
    setEditTitle('');
    setEditDescription('');
    setEditEstimatedMinutes(0);
  };

  const handleRemoveTask = (taskId: string) => {
    setTasks(prev => prev.filter(task => task.id !== taskId));
  };

  const totalHours = tasks.reduce((sum, task) => sum + task.estimatedMinutes, 0) / 60;
  const averageDifficulty = tasks.reduce((sum, task) => sum + task.difficulty, 0) / tasks.length;

  if (currentStep === 'analysis') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="flex items-center mb-8">
            <button
              onClick={onBack}
              className="flex items-center text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              戻る
            </button>
          </div>

          {/* AI Processing Animation */}
          <div className="text-center">
            <div className="w-24 h-24 mx-auto mb-8 relative">
              <div className="absolute inset-0 bg-blue-100 rounded-full animate-ping"></div>
              <div className="absolute inset-2 bg-blue-200 rounded-full animate-ping animation-delay-200"></div>
              <div className="absolute inset-4 bg-blue-300 rounded-full animate-ping animation-delay-400"></div>
              <div className="absolute inset-6 bg-blue-600 rounded-full flex items-center justify-center">
                <Lightbulb className="w-8 h-8 text-white" />
              </div>
            </div>

            <h1 className="text-3xl font-bold text-gray-900 mb-4">AI分析中...</h1>
            <p className="text-xl text-gray-600 mb-8">
              あなたの目標を実行可能なタスクに分解しています
            </p>

            <div className="bg-white rounded-lg p-6 mb-8 border-l-4 border-blue-500 text-left max-w-2xl mx-auto">
              <h3 className="font-semibold text-gray-900 mb-2">分析対象の目標</h3>
              <p className="text-gray-700 text-lg">{goal.title}</p>
              {goal.description && (
                <p className="text-gray-600 mt-2">{goal.description}</p>
              )}
            </div>

            {/* Analysis Steps */}
            <div className="space-y-4 max-w-md mx-auto">
              <div className="flex items-center space-x-3 text-blue-600">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                  <Check className="w-5 h-5 text-white" />
                </div>
                <span>目標の意図を理解</span>
              </div>
              <div className="flex items-center space-x-3 text-blue-600">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                  <Check className="w-5 h-5 text-white" />
                </div>
                <span>必要なスキル・知識を特定</span>
              </div>
              <div className="flex items-center space-x-3 text-blue-600">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center animate-spin">
                  <div className="w-3 h-3 bg-white rounded-full"></div>
                </div>
                <span>実行可能なタスクに分解中...</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-400">
                <div className="w-8 h-8 border-2 border-gray-300 rounded-full"></div>
                <span>スケジュール最適化</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const visibleTasks = showAllTasks ? tasks : tasks.slice(0, 5);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={onBack}
            className="flex items-center text-gray-600 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            戻る
          </button>
          
          <div className="flex items-center space-x-4">
            <div className="text-right text-sm text-gray-600">
              <div>総タスク数: {tasks.length}個</div>
              <div>予想所要時間: {totalHours.toFixed(1)}時間</div>
            </div>
            <button
              onClick={() => onAccept(tasks)}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              この計画でスケジュール作成
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Analysis Results */}
          <div className="lg:col-span-1 space-y-6">
            {/* Goal Summary */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">目標サマリー</h2>
              <div className="space-y-4">
                <div className="border-l-4 border-blue-500 pl-4">
                  <h3 className="font-semibold text-gray-900">{goal.title}</h3>
                  {goal.description && (
                    <p className="text-gray-600 text-sm mt-1">{goal.description}</p>
                  )}
                </div>
                
                {goal.aiAnalysis && (
                  <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4 text-gray-500" />
                      <span className="text-sm text-gray-600">
                        予想期間: {goal.aiAnalysis.breakdown.suggestedTimeframe}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <AlertTriangle className="w-4 h-4 text-orange-500" />
                      <span className="text-sm text-gray-600">
                        難易度: {difficultyLabels[goal.aiAnalysis.breakdown.difficultyLevel as keyof typeof difficultyLabels]}
                      </span>
                    </div>
                    <div className="text-sm text-gray-600">
                      AI信頼度: {Math.round(goal.aiAnalysis.confidence * 100)}%
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Key Milestones */}
            {goal.aiAnalysis?.breakdown.keyMilestones && (
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">主要マイルストーン</h3>
                <div className="space-y-3">
                  {goal.aiAnalysis.breakdown.keyMilestones.map((milestone, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-semibold text-sm">
                        {index + 1}
                      </div>
                      <span className="text-gray-700">{milestone}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Recommendations & Risks */}
            {goal.aiAnalysis && (
              <div className="space-y-4">
                {goal.aiAnalysis.recommendations.length > 0 && (
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <h4 className="font-semibold text-green-800 mb-2 flex items-center">
                      <Lightbulb className="w-4 h-4 mr-2" />
                      推奨事項
                    </h4>
                    <ul className="text-sm text-green-700 space-y-1">
                      {goal.aiAnalysis.recommendations.map((rec, index) => (
                        <li key={index}>• {rec}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {goal.aiAnalysis.risks.length > 0 && (
                  <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                    <h4 className="font-semibold text-orange-800 mb-2 flex items-center">
                      <AlertTriangle className="w-4 h-4 mr-2" />
                      注意点
                    </h4>
                    <ul className="text-sm text-orange-700 space-y-1">
                      {goal.aiAnalysis.risks.map((risk, index) => (
                        <li key={index}>• {risk}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right Column - Task List */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">生成されたタスク一覧</h2>
                <div className="text-sm text-gray-600">
                  {tasks.length}個のタスクが生成されました
                </div>
              </div>

              <div className="space-y-4">
                {visibleTasks.map((task, index) => (
                  <div key={task.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-3 flex-1">
                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-semibold text-sm mt-1">
                          {index + 1}
                        </div>
                        
                        <div className="flex-1">
                          {editingTask === task.id ? (
                            <div className="space-y-3">
                              <input
                                type="text"
                                value={editTitle}
                                onChange={(e) => setEditTitle(e.target.value)}
                                className="w-full font-semibold text-gray-900 border border-gray-300 rounded px-3 py-2"
                              />
                              <textarea
                                value={editDescription}
                                onChange={(e) => setEditDescription(e.target.value)}
                                className="w-full text-gray-600 text-sm border border-gray-300 rounded px-3 py-2 resize-none"
                                rows={2}
                              />
                              <div className="flex items-center space-x-4">
                                <div className="flex items-center space-x-2">
                                  <Clock className="w-4 h-4 text-gray-500" />
                                  <input
                                    type="number"
                                    value={editEstimatedMinutes}
                                    onChange={(e) => setEditEstimatedMinutes(Number(e.target.value))}
                                    className="w-20 border border-gray-300 rounded px-2 py-1 text-sm"
                                    min="5"
                                    step="5"
                                  />
                                  <span className="text-sm text-gray-500">分</span>
                                </div>
                              </div>
                              <div className="flex items-center space-x-2">
                                <button
                                  onClick={handleSaveEdit}
                                  className="flex items-center space-x-1 text-green-600 hover:text-green-700 text-sm"
                                >
                                  <Save className="w-4 h-4" />
                                  <span>保存</span>
                                </button>
                                <button
                                  onClick={handleCancelEdit}
                                  className="flex items-center space-x-1 text-gray-600 hover:text-gray-700 text-sm"
                                >
                                  <X className="w-4 h-4" />
                                  <span>キャンセル</span>
                                </button>
                              </div>
                            </div>
                          ) : (
                            <>
                              <h3 className="font-semibold text-gray-900 mb-1">{task.title}</h3>
                              <p className="text-gray-600 text-sm mb-2">{task.description}</p>
                              
                              <div className="flex items-center space-x-4 text-sm">
                                <div className="flex items-center space-x-1">
                                  <Clock className="w-4 h-4 text-gray-500" />
                                  <span className="text-gray-600">{task.estimatedMinutes}分</span>
                                </div>
                                <div className="flex items-center space-x-1">
                                  <span className="text-gray-500">難易度:</span>
                                  <span className="text-gray-600">
                                    {difficultyLabels[task.difficulty as keyof typeof difficultyLabels]}
                                  </span>
                                </div>
                                <div className="flex items-center space-x-1">
                                  <span className="text-gray-500">カテゴリ:</span>
                                  <span className="text-gray-600">
                                    {categoryLabels[task.category]}
                                  </span>
                                </div>
                              </div>

                              {task.dependsOn.length > 0 && (
                                <div className="mt-2 text-xs text-orange-600">
                                  依存タスクあり
                                </div>
                              )}
                            </>
                          )}
                        </div>
                      </div>

                      {editingTask !== task.id && (
                        <div className="flex items-center space-x-2 ml-4">
                          <button
                            onClick={() => handleEditTask(task)}
                            className="text-gray-400 hover:text-gray-600 transition-colors"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleRemoveTask(task.id)}
                            className="text-gray-400 hover:text-red-600 transition-colors"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}

                {tasks.length > 5 && (
                  <button
                    onClick={() => setShowAllTasks(!showAllTasks)}
                    className="w-full py-3 text-blue-600 hover:text-blue-700 font-medium flex items-center justify-center space-x-2 border-t border-gray-200"
                  >
                    <span>{showAllTasks ? '表示を減らす' : `残り${tasks.length - 5}個のタスクを表示`}</span>
                    {showAllTasks ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>
                )}
              </div>

              {/* Summary Stats */}
              <div className="mt-8 pt-6 border-t border-gray-200">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">{tasks.length}</div>
                    <div className="text-sm text-gray-600">総タスク数</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">{totalHours.toFixed(1)}</div>
                    <div className="text-sm text-gray-600">予想時間（時間）</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-600">{averageDifficulty.toFixed(1)}</div>
                    <div className="text-sm text-gray-600">平均難易度</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-orange-600">
                      {goal.aiAnalysis ? Math.round(goal.aiAnalysis.confidence * 100) : '-'}%
                    </div>
                    <div className="text-sm text-gray-600">AI信頼度</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
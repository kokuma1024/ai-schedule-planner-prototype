import React, { useState } from 'react';
import { Mic, MicOff, Send, ArrowLeft, Sparkles, Target } from 'lucide-react';
import { GoalCategory } from '../types';

interface GoalInputProps {
  onSubmit: (goalData: {
    title: string;
    description: string;
    category: GoalCategory;
    priority: number;
    targetDate?: string;
  }) => void;
  onBack: () => void;
  isProcessing: boolean;
}

export const GoalInput: React.FC<GoalInputProps> = ({ onSubmit, onBack, isProcessing }) => {
  const [isRecording, setIsRecording] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<GoalCategory>('other');
  const [priority, setPriority] = useState(3);
  const [targetDate, setTargetDate] = useState('');
  const [currentStep, setCurrentStep] = useState<'input' | 'details'>('input');

  const categoryLabels: Record<GoalCategory, string> = {
    career: 'キャリア・仕事',
    skill: 'スキル習得',
    health: '健康・フィットネス',
    finance: '金融・投資',
    relationship: '人間関係',
    hobby: '趣味・娯楽',
    other: 'その他'
  };

  const priorityLabels = {
    1: '低い',
    2: 'やや低い',
    3: '普通',
    4: 'やや高い',
    5: '高い'
  };

  const handleVoiceInput = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert('音声認識はサポートされていません');
      return;
    }

    if (isRecording) {
      setIsRecording(false);
      return;
    }

    const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
    const recognition = new SpeechRecognition();
    
    recognition.lang = 'ja-JP';
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => {
      setIsRecording(true);
    };

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setTitle(prev => prev + transcript);
      setIsRecording(false);
    };

    recognition.onerror = () => {
      setIsRecording(false);
      alert('音声認識でエラーが発生しました');
    };

    recognition.onend = () => {
      setIsRecording(false);
    };

    recognition.start();
  };

  const handleNext = () => {
    if (!title.trim()) return;
    setCurrentStep('details');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      title: title.trim(),
      description: description.trim(),
      category,
      priority,
      targetDate: targetDate || undefined
    });
  };

  const suggestedGoals = [
    '副業で月10万円稼ぎたい',
    'TOEIC800点を取得したい',
    '毎日30分運動する習慣をつけたい',
    'プログラミングを学んでWebサイトを作りたい',
    '読書習慣をつけて月3冊読みたい'
  ];

  if (currentStep === 'input') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
        <div className="max-w-4xl mx-auto px-4 py-8">
          {/* Header */}
          <div className="flex items-center mb-8">
            <button
              onClick={onBack}
              className="flex items-center text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              戻る
            </button>
          </div>

          {/* Main Content */}
          <div className="text-center mb-12">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Target className="w-8 h-8 text-blue-600" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">あなたの目標を教えてください</h1>
            <p className="text-xl text-gray-600">
              AIが具体的なアクションプランに変換します
            </p>
          </div>

          {/* Goal Input */}
          <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
            <div className="flex items-start space-x-4">
              <div className="flex-1">
                <textarea
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="例：副業で月10万円稼ぎたい、TOEICで800点取りたい、毎日運動する習慣をつけたい..."
                  className="w-full h-32 p-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none resize-none text-lg"
                  maxLength={500}
                />
                <div className="flex justify-between items-center mt-4">
                  <span className="text-sm text-gray-500">
                    {title.length}/500文字
                  </span>
                  <button
                    onClick={handleNext}
                    disabled={!title.trim()}
                    className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
                  >
                    <span>次へ</span>
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>
              
              <div className="flex flex-col items-center space-y-2">
                <button
                  onClick={handleVoiceInput}
                  className={`w-16 h-16 rounded-full flex items-center justify-center transition-colors ${
                    isRecording 
                      ? 'bg-red-500 text-white animate-pulse' 
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {isRecording ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
                </button>
                <span className="text-xs text-gray-500 text-center">
                  {isRecording ? '録音中...' : '音声入力'}
                </span>
              </div>
            </div>
          </div>

          {/* Suggestions */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">💡 よくある目標例</h3>
            <div className="grid md:grid-cols-2 gap-3">
              {suggestedGoals.map((goal, index) => (
                <button
                  key={index}
                  onClick={() => setTitle(goal)}
                  className="text-left p-4 bg-white rounded-lg border border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-colors"
                >
                  <div className="flex items-start space-x-3">
                    <Sparkles className="w-5 h-5 text-blue-500 mt-0.5" />
                    <span className="text-gray-700">{goal}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Tips */}
          <div className="bg-blue-50 rounded-lg p-6">
            <h4 className="font-semibold text-blue-900 mb-2">💡 効果的な目標設定のコツ</h4>
            <ul className="text-blue-800 text-sm space-y-1">
              <li>• 具体的な数値や期限を含める（例：月10万円、TOEIC800点）</li>
              <li>• 「〜したい」「〜になりたい」など自然な言葉で表現してOK</li>
              <li>• 複数の目標がある場合は、1つずつ入力してください</li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <div className="max-w-2xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center mb-8">
          <button
            onClick={() => setCurrentStep('input')}
            className="flex items-center text-gray-600 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            戻る
          </button>
        </div>

        {/* Progress */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">ステップ 2/2</span>
            <span className="text-sm text-gray-600">詳細設定</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div className="bg-blue-600 h-2 rounded-full w-full"></div>
          </div>
        </div>

        {/* Goal Preview */}
        <div className="bg-white rounded-lg p-6 mb-6 border-l-4 border-blue-500">
          <h3 className="font-semibold text-gray-900 mb-2">あなたの目標</h3>
          <p className="text-gray-700">{title}</p>
        </div>

        {/* Details Form */}
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl p-8 space-y-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">詳細設定（任意）</h2>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              詳細説明
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="目標の背景や詳細な説明があれば記入してください..."
              className="w-full h-24 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              maxLength={1000}
            />
            <p className="text-xs text-gray-500 mt-1">{description.length}/1000文字</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              カテゴリ
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as GoalCategory)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {Object.entries(categoryLabels).map(([key, label]) => (
                <option key={key} value={key}>{label}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              優先度: {priorityLabels[priority as keyof typeof priorityLabels]}
            </label>
            <input
              type="range"
              min="1"
              max="5"
              value={priority}
              onChange={(e) => setPriority(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>低い</span>
              <span>普通</span>
              <span>高い</span>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              達成希望日（任意）
            </label>
            <input
              type="date"
              value={targetDate}
              onChange={(e) => setTargetDate(e.target.value)}
              min={new Date().toISOString().split('T')[0]}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <button
            type="submit"
            disabled={isProcessing}
            className="w-full bg-blue-600 text-white py-4 rounded-lg font-semibold text-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
          >
            <Sparkles className="w-5 h-5" />
            <span>{isProcessing ? 'AI分析中...' : 'AI分析を開始'}</span>
          </button>

          <p className="text-xs text-gray-500 text-center">
            AIがあなたの目標を分析し、実行可能なタスクに分解します（通常30秒程度）
          </p>
        </form>
      </div>
    </div>
  );
};
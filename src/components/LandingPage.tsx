import React from 'react';
import { Calendar, Target, BarChart3, Zap, ArrowRight, CheckCircle } from 'lucide-react';

interface LandingPageProps {
  onLogin: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onLogin }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200/50 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <Target className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">TaskFlow AI</span>
            </div>
            <button
              onClick={onLogin}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              ログイン
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              目標を<span className="text-blue-600">AIが自動で</span><br />
              実行計画に変換
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              「副業で月10万稼ぎたい」「TOEICで800点取りたい」<br />
              そんな願望をAIが具体的なタスクに分解し、あなたの生活に最適化されたスケジュールを自動生成。
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={onLogin}
                className="bg-blue-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
              >
                <span>無料で始める</span>
                <ArrowRight className="w-5 h-5" />
              </button>
              <button className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-xl font-semibold text-lg hover:border-gray-400 transition-colors">
                デモを見る
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">なぜTaskFlow AIなのか？</h2>
            <p className="text-xl text-gray-600">3つのステップで目標達成を自動化</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">1. 目標を自然言語で入力</h3>
              <p className="text-gray-600">
                「副業で稼ぎたい」「英語を上達させたい」など、思いついたままを音声やテキストで入力するだけ。
              </p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">2. AIが自動でタスク分解</h3>
              <p className="text-gray-600">
                最新のAIがあなたの目標を分析し、実行可能な具体的なタスクに自動分解。優先度や所要時間も推定。
              </p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">3. 最適スケジュールを自動生成</h3>
              <p className="text-gray-600">
                あなたの空き時間とタスクの依存関係を考慮し、Googleカレンダーと連携した最適なスケジュールを生成。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">他サービスとの比較</h2>
            <p className="text-xl text-gray-600">市場で最もコストパフォーマンスに優れたAI計画ツール</p>
          </div>
          
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="grid md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-gray-200">
              <div className="p-6">
                <h3 className="font-semibold text-gray-900 mb-4">機能</h3>
                <div className="space-y-3">
                  <div className="text-sm text-gray-600">自然言語目標入力</div>
                  <div className="text-sm text-gray-600">AI自動タスク分解</div>
                  <div className="text-sm text-gray-600">スケジュール最適化</div>
                  <div className="text-sm text-gray-600">日本語完全対応</div>
                  <div className="text-sm text-gray-600">60秒レビューシステム</div>
                  <div className="text-sm text-gray-600">月額料金</div>
                </div>
              </div>
              
              <div className="p-6 bg-blue-50 border-2 border-blue-200">
                <h3 className="font-semibold text-blue-900 mb-4">
                  TaskFlow AI
                  <span className="ml-2 text-xs bg-blue-600 text-white px-2 py-1 rounded-full">推奨</span>
                </h3>
                <div className="space-y-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <div className="text-sm font-semibold text-blue-900">¥980</div>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="font-semibold text-gray-900 mb-4">Motion</h3>
                <div className="space-y-3">
                  <div className="w-5 h-5 text-red-400">×</div>
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <div className="w-5 h-5 text-red-400">×</div>
                  <div className="w-5 h-5 text-red-400">×</div>
                  <div className="text-sm text-gray-600">$29</div>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="font-semibold text-gray-900 mb-4">Todoist</h3>
                <div className="space-y-3">
                  <div className="w-5 h-5 text-red-400">×</div>
                  <div className="w-5 h-5 text-red-400">×</div>
                  <div className="w-5 h-5 text-orange-400">△</div>
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <div className="w-5 h-5 text-red-400">×</div>
                  <div className="text-sm text-gray-600">$4</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-4">今すぐ始めて、目標達成を自動化しよう</h2>
          <p className="text-xl text-blue-100 mb-8">
            無料プランで基本機能をお試しいただけます。クレジットカード不要。
          </p>
          <button
            onClick={onLogin}
            className="bg-white text-blue-600 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-gray-50 transition-colors inline-flex items-center space-x-2"
          >
            <span>無料で始める</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <Target className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold text-white">TaskFlow AI</span>
              </div>
              <p className="text-gray-400">
                AIの力で目標達成を自動化する、次世代スケジュール管理アプリ
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold text-white mb-4">製品</h4>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-white transition-colors">機能一覧</a></li>
                <li><a href="#" className="hover:text-white transition-colors">料金プラン</a></li>
                <li><a href="#" className="hover:text-white transition-colors">API</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold text-white mb-4">サポート</h4>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-white transition-colors">ヘルプセンター</a></li>
                <li><a href="#" className="hover:text-white transition-colors">お問い合わせ</a></li>
                <li><a href="#" className="hover:text-white transition-colors">ステータス</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold text-white mb-4">会社情報</h4>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-white transition-colors">私たちについて</a></li>
                <li><a href="#" className="hover:text-white transition-colors">プライバシーポリシー</a></li>
                <li><a href="#" className="hover:text-white transition-colors">利用規約</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center">
            <p className="text-gray-400">
              © 2024 TaskFlow AI. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};
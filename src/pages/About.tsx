import { Link } from 'react-router-dom';

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-sm border-b border-gray-100 z-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between">
          <h1 className="text-lg sm:text-xl font-semibold tracking-tight text-gray-900">
            QuickCal
          </h1>
          <Link
            to="/"
            className="px-4 sm:px-5 py-2 bg-gray-900 text-white text-sm font-medium rounded-full hover:bg-gray-800 transition-colors"
          >
            アプリを使う
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-24 sm:pt-32 pb-12 sm:pb-20 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-gray-900 mb-4 sm:mb-6">
            テキストを貼るだけ。
            <br />
            <span className="text-gray-400">予定登録、完了。</span>
          </h2>
          <p className="text-base sm:text-xl text-gray-600 mb-8 sm:mb-10 leading-relaxed">
            SlackやLINEのメッセージをコピペするだけで
            <br className="hidden sm:block" />
            日時を自動解析してGoogleカレンダーに登録
          </p>
          <Link
            to="/"
            className="inline-flex items-center px-6 sm:px-8 py-3 sm:py-4 bg-gray-900 text-white font-medium rounded-full hover:bg-gray-800 transition-colors text-base sm:text-lg"
          >
            今すぐ始める
            <svg
              className="ml-2 w-4 h-4 sm:w-5 sm:h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 7l5 5m0 0l-5 5m5-5H6"
              />
            </svg>
          </Link>
        </div>
      </section>

      {/* Demo Section */}
      <section className="py-12 sm:py-20 px-4 sm:px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-xl sm:rounded-2xl shadow-sm border border-gray-200 p-4 sm:p-8">
            <div className="text-sm text-gray-500 mb-3">入力例</div>
            <div className="space-y-2 sm:space-y-3 font-mono text-sm sm:text-base text-gray-700">
              <div className="p-3 sm:p-4 bg-gray-50 rounded-lg">
                明日の14時から会議よろしく
              </div>
              <div className="p-3 sm:p-4 bg-gray-50 rounded-lg">
                1/25 15:00-16:00 打ち合わせ
              </div>
              <div className="p-3 sm:p-4 bg-gray-50 rounded-lg">
                来週月曜10時 MTG @田中さん
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12 sm:py-20 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <h3 className="text-2xl sm:text-3xl font-bold text-center text-gray-900 mb-10 sm:mb-16">
            シンプルな3ステップ
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-12">
            <div className="text-center">
              <div className="w-14 h-14 sm:w-16 sm:h-16 bg-gray-100 rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-6">
                <span className="text-xl sm:text-2xl font-bold text-gray-400">1</span>
              </div>
              <h4 className="text-base sm:text-lg font-semibold text-gray-900 mb-2 sm:mb-3">
                テキストを貼り付け
              </h4>
              <p className="text-sm sm:text-base text-gray-600">
                Slackやメールの文章をそのままコピペ
              </p>
            </div>
            <div className="text-center">
              <div className="w-14 h-14 sm:w-16 sm:h-16 bg-gray-100 rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-6">
                <span className="text-xl sm:text-2xl font-bold text-gray-400">2</span>
              </div>
              <h4 className="text-base sm:text-lg font-semibold text-gray-900 mb-2 sm:mb-3">
                自動で日時を解析
              </h4>
              <p className="text-sm sm:text-base text-gray-600">
                日本語の日時表現を賢く認識
              </p>
            </div>
            <div className="text-center">
              <div className="w-14 h-14 sm:w-16 sm:h-16 bg-gray-100 rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-6">
                <span className="text-xl sm:text-2xl font-bold text-gray-400">3</span>
              </div>
              <h4 className="text-base sm:text-lg font-semibold text-gray-900 mb-2 sm:mb-3">
                ワンクリックで登録
              </h4>
              <p className="text-sm sm:text-base text-gray-600">
                Googleカレンダーに即座に追加
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-12 sm:py-20 px-4 sm:px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-2xl sm:text-3xl font-bold text-center text-gray-900 mb-10 sm:mb-16">
            対応フォーマット
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            {[
              { label: '相対日時', examples: ['明日', '来週月曜', '明後日'] },
              { label: '絶対日時', examples: ['1/25', '1月25日', '2024/1/25'] },
              { label: '時刻', examples: ['14時', '15:30', '14時30分'] },
              { label: '時刻範囲', examples: ['14:00-15:00', '10時〜12時'] },
            ].map((item) => (
              <div
                key={item.label}
                className="bg-white rounded-xl p-4 sm:p-6 border border-gray-200"
              >
                <h4 className="font-semibold text-gray-900 mb-2 sm:mb-3 text-sm sm:text-base">
                  {item.label}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {item.examples.map((ex) => (
                    <span
                      key={ex}
                      className="px-2.5 sm:px-3 py-1 bg-gray-100 rounded-full text-xs sm:text-sm text-gray-600"
                    >
                      {ex}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-24 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4 sm:mb-6">
            予定登録をもっとシンプルに
          </h3>
          <p className="text-sm sm:text-base text-gray-600 mb-8 sm:mb-10">
            無料で使えます。アカウント作成も不要です。
          </p>
          <Link
            to="/"
            className="inline-flex items-center px-6 sm:px-8 py-3 sm:py-4 bg-gray-900 text-white font-medium rounded-full hover:bg-gray-800 transition-colors text-base sm:text-lg"
          >
            QuickCalを使ってみる
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-6 sm:py-8 px-4 sm:px-6 border-t border-gray-100">
        <div className="max-w-5xl mx-auto text-center text-xs sm:text-sm text-gray-500">
          <p>QuickCal - テキストからカレンダー登録</p>
        </div>
      </footer>
    </div>
  );
}

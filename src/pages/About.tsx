import { Link } from 'react-router-dom';

export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-white/70 backdrop-blur-md border-b border-slate-200/50 z-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between">
          <h1 className="text-lg sm:text-xl font-bold tracking-tight bg-gradient-to-r from-slate-900 to-slate-600 bg-clip-text text-transparent">
            QuickCal
          </h1>
          <Link
            to="/"
            className="px-4 sm:px-5 py-2 bg-slate-900 text-white text-sm font-medium rounded-full hover:bg-slate-800 transition-all hover:shadow-lg hover:shadow-slate-900/20 hover:-translate-y-0.5"
          >
            アプリを使う
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-28 sm:pt-40 pb-16 sm:pb-24 px-4 sm:px-6 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-20 left-1/4 w-72 h-72 bg-blue-100 rounded-full blur-3xl opacity-40"></div>
          <div className="absolute top-40 right-1/4 w-96 h-96 bg-purple-100 rounded-full blur-3xl opacity-30"></div>
        </div>

        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-sm font-medium mb-6 sm:mb-8">
            <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
            無料で使える
          </div>
          <h2 className="text-4xl sm:text-6xl font-bold tracking-tight text-slate-900 mb-4 sm:mb-6 leading-tight">
            テキストを貼るだけ。
            <br />
            <span className="bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">予定登録、完了。</span>
          </h2>
          <p className="text-lg sm:text-xl text-slate-600 mb-10 sm:mb-12 leading-relaxed max-w-2xl mx-auto">
            SlackやLINEのメッセージをコピペするだけで
            <br className="hidden sm:block" />
            日時を自動解析してGoogleカレンダーに登録
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/"
              className="inline-flex items-center justify-center px-8 py-4 bg-slate-900 text-white font-semibold rounded-2xl hover:bg-slate-800 transition-all text-lg shadow-xl shadow-slate-900/20 hover:shadow-2xl hover:shadow-slate-900/30 hover:-translate-y-0.5"
            >
              今すぐ始める
              <svg
                className="ml-2 w-5 h-5"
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
            <a
              href="#demo"
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-slate-700 font-semibold rounded-2xl hover:bg-slate-50 transition-all text-lg border border-slate-200 hover:border-slate-300"
            >
              使い方を見る
            </a>
          </div>
        </div>
      </section>

      {/* Demo Section */}
      <section id="demo" className="py-16 sm:py-24 px-4 sm:px-6 bg-gradient-to-b from-white to-slate-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10 sm:mb-14">
            <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3">
              こんなテキストがそのまま予定に
            </h3>
            <p className="text-slate-600">SlackやLINEからコピペするだけ</p>
          </div>
          <div className="bg-white rounded-3xl shadow-2xl shadow-slate-200/50 border border-slate-200/50 p-6 sm:p-10 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-blue-50 to-violet-50 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2"></div>
            <div className="relative space-y-4 sm:space-y-5">
              {[
                { text: '明日の14時から会議よろしく', icon: (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                ), gradient: 'from-blue-500 to-cyan-500' },
                { text: '1/25 15:00-16:00 打ち合わせ', icon: (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                ), gradient: 'from-violet-500 to-purple-500' },
                { text: '来週月曜10時 MTG @田中さん', icon: (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                ), gradient: 'from-emerald-500 to-teal-500' },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-4 p-4 sm:p-5 bg-gradient-to-r from-slate-50 to-slate-100/50 rounded-2xl border border-slate-100 hover:border-slate-200 transition-all hover:shadow-md group"
                >
                  <div className={`w-10 h-10 bg-gradient-to-br ${item.gradient} rounded-xl flex items-center justify-center text-white flex-shrink-0`}>
                    {item.icon}
                  </div>
                  <span className="font-mono text-sm sm:text-base text-slate-700 flex-1">{item.text}</span>
                  <svg className="w-5 h-5 text-slate-400 group-hover:text-blue-500 group-hover:translate-x-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 bg-slate-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3">
              シンプルな3ステップ
            </h3>
            <p className="text-slate-600">複雑な操作は一切なし</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
            {[
              {
                step: '1',
                title: 'テキストを貼り付け',
                desc: 'Slackやメールの文章をそのままコピペ',
                icon: (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                ),
                gradient: 'from-blue-500 to-cyan-500',
              },
              {
                step: '2',
                title: '自動で日時を解析',
                desc: '日本語の日時表現を賢く認識',
                icon: (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                ),
                gradient: 'from-violet-500 to-purple-500',
              },
              {
                step: '3',
                title: 'ワンクリックで登録',
                desc: 'Googleカレンダーに即座に追加',
                icon: (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                ),
                gradient: 'from-emerald-500 to-teal-500',
              },
            ].map((item, i) => (
              <div
                key={i}
                className="relative bg-white rounded-3xl p-6 sm:p-8 shadow-lg shadow-slate-200/50 border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all group"
              >
                <div className={`w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br ${item.gradient} rounded-2xl flex items-center justify-center mb-5 text-white shadow-lg`}>
                  {item.icon}
                </div>
                <div className="absolute top-6 right-6 text-4xl font-bold text-slate-100 group-hover:text-slate-200 transition-colors">
                  {item.step}
                </div>
                <h4 className="text-lg sm:text-xl font-bold text-slate-900 mb-2">
                  {item.title}
                </h4>
                <p className="text-sm sm:text-base text-slate-600">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 sm:py-24 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3">
              対応フォーマット
            </h3>
            <p className="text-slate-600">様々な日時表現を自動認識</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            {[
              { label: '相対日時', examples: ['明日', '来週月曜', '明後日'], icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              ), gradient: 'from-blue-500 to-cyan-500' },
              { label: '絶対日時', examples: ['1/25', '1月25日', '2024/1/25'], icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                </svg>
              ), gradient: 'from-violet-500 to-purple-500' },
              { label: '時刻', examples: ['14時', '15:30', '14時30分'], icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              ), gradient: 'from-emerald-500 to-teal-500' },
              { label: '時刻範囲', examples: ['14:00-15:00', '10時〜12時'], icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4-4m0 0l-4-4m4 4H3" />
                </svg>
              ), gradient: 'from-orange-500 to-amber-500' },
            ].map((item) => (
              <div
                key={item.label}
                className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200 hover:border-slate-300 hover:shadow-lg transition-all group"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-10 h-10 bg-gradient-to-br ${item.gradient} rounded-xl flex items-center justify-center text-white`}>
                    {item.icon}
                  </div>
                  <h4 className="font-bold text-slate-900 text-base sm:text-lg">
                    {item.label}
                  </h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  {item.examples.map((ex) => (
                    <span
                      key={ex}
                      className="px-3 py-1.5 bg-slate-100 rounded-lg text-sm text-slate-700 font-mono"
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
      <section className="py-20 sm:py-32 px-4 sm:px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900"></div>
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500 rounded-full blur-3xl opacity-10"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-violet-500 rounded-full blur-3xl opacity-10"></div>
        </div>
        <div className="max-w-3xl mx-auto text-center relative">
          <h3 className="text-3xl sm:text-4xl font-bold text-white mb-4 sm:mb-6">
            予定登録をもっとシンプルに
          </h3>
          <p className="text-lg text-slate-400 mb-10 sm:mb-12">
            無料で使えます。アカウント作成も不要。
          </p>
          <Link
            to="/"
            className="inline-flex items-center px-8 py-4 bg-white text-slate-900 font-semibold rounded-2xl hover:bg-slate-100 transition-all text-lg shadow-2xl hover:shadow-white/20 hover:-translate-y-0.5"
          >
            QuickCalを使ってみる
            <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 sm:py-10 px-4 sm:px-6 bg-slate-50 border-t border-slate-200">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500">
            QuickCal - テキストからカレンダー登録
          </p>
          <div className="flex items-center gap-6">
            <Link to="/" className="text-sm text-slate-500 hover:text-slate-700 transition-colors">
              アプリを使う
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

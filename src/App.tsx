import { useState } from 'react';
import { Link } from 'react-router-dom';
import { parseEventText } from './lib/parser';
import { useGoogleAuth } from './hooks/useGoogleAuth';
import { useCalendar } from './hooks/useCalendar';
import { useHistory } from './hooks/useHistory';
import { formatDateTime, formatDateTimeForInput } from './lib/parser';
import type { HistoryItem, ParsedEvent } from './types/event';

function App() {
  const [text, setText] = useState('');
  const [parsedEvent, setParsedEvent] = useState<ParsedEvent | null>(null);

  const {
    isSignedIn,
    isLoading,
    isConfigured,
    error: authError,
    signIn,
    signOut,
  } = useGoogleAuth();
  const {
    isCreating,
    error: calendarError,
    success,
    createEvent,
    reset,
  } = useCalendar();
  const { history, addToHistory, removeFromHistory, clearHistory } =
    useHistory();

  const handleParse = () => {
    if (!text.trim()) return;
    const result = parseEventText(text);
    setParsedEvent(result);
  };

  const updateEvent = (updates: Partial<ParsedEvent>) => {
    if (parsedEvent) {
      setParsedEvent({ ...parsedEvent, ...updates });
    }
  };

  const handleSubmit = async () => {
    if (!parsedEvent) return;

    if (!isSignedIn) {
      await signIn();
      return;
    }

    await createEvent(parsedEvent);
    addToHistory(text, parsedEvent);
    setText('');
    setParsedEvent(null);
    reset();
  };

  const handleHistorySelect = (item: HistoryItem) => {
    setText(item.rawText);
    setParsedEvent(item.parsedEvent);
  };

  const handleClear = () => {
    setText('');
    setParsedEvent(null);
    reset();
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white flex flex-col">
      {/* Header */}
      <header className="border-b border-slate-200/50 sticky top-0 bg-white/70 backdrop-blur-md z-50">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between">
          <Link to="/" className="text-lg sm:text-xl font-bold tracking-tight bg-gradient-to-r from-slate-900 to-slate-600 bg-clip-text text-transparent">
            QuickCal
          </Link>
          <div className="flex items-center gap-2 sm:gap-4">
            <Link
              to="/about"
              className="text-sm text-slate-500 hover:text-slate-900 transition-colors hidden sm:block"
            >
              About
            </Link>
            {isConfigured && (
              isSignedIn ? (
                <button
                  onClick={signOut}
                  className="text-sm text-slate-500 hover:text-slate-900 transition-colors"
                >
                  ログアウト
                </button>
              ) : (
                <button
                  onClick={signIn}
                  disabled={isLoading}
                  className="px-4 py-2 bg-slate-900 text-white text-sm font-medium rounded-full hover:bg-slate-800 transition-all hover:shadow-lg hover:shadow-slate-900/20 disabled:opacity-50"
                >
                  {isLoading ? '...' : 'ログイン'}
                </button>
              )
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-2xl mx-auto w-full px-4 sm:px-6 py-6 sm:py-12">
        {/* Input Section */}
        <div className="mb-6 sm:mb-8">
          <div className="relative">
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="予定テキストを入力...&#10;&#10;例: 明日の14時から会議&#10;    1/25 15:00-16:00 打ち合わせ"
              className="w-full h-36 sm:h-40 px-5 sm:px-6 py-4 sm:py-5 text-base sm:text-lg bg-white border-2 border-slate-200 rounded-2xl sm:rounded-3xl focus:border-slate-400 focus:ring-4 focus:ring-slate-100 resize-none placeholder:text-slate-400 transition-all shadow-sm"
              autoFocus
            />
            <div className="absolute bottom-4 right-4 flex items-center gap-2 text-slate-400">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
              <span className="text-xs">ペースト可</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 mb-6 sm:mb-8">
          <button
            onClick={handleParse}
            disabled={!text.trim()}
            className="flex-1 py-3.5 px-6 bg-slate-900 text-white font-semibold rounded-2xl hover:bg-slate-800 disabled:bg-slate-200 disabled:text-slate-400 transition-all text-sm sm:text-base shadow-lg shadow-slate-900/10 hover:shadow-xl hover:shadow-slate-900/20 disabled:shadow-none hover:-translate-y-0.5 disabled:translate-y-0"
          >
            <span className="flex items-center justify-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
              解析する
            </span>
          </button>
          {(text || parsedEvent) && (
            <button
              onClick={handleClear}
              className="py-3.5 px-6 text-slate-600 font-medium rounded-2xl hover:bg-slate-100 transition-all text-sm sm:text-base"
            >
              クリア
            </button>
          )}
        </div>

        {/* Error Messages */}
        {(authError || calendarError) && (
          <div className="mb-4 sm:mb-6 p-4 bg-red-50 border border-red-100 text-red-600 text-sm rounded-2xl flex items-start gap-3">
            <svg className="w-5 h-5 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>{authError || calendarError}</span>
          </div>
        )}

        {/* Success Message */}
        {success && (
          <div className="mb-4 sm:mb-6 p-4 bg-emerald-50 border border-emerald-100 text-emerald-600 text-sm rounded-2xl flex items-center gap-3">
            <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>カレンダーに追加しました</span>
          </div>
        )}

        {/* Parsed Result */}
        {parsedEvent && (
          <div className="mb-6 sm:mb-8 p-5 sm:p-8 bg-white border-2 border-slate-200 rounded-2xl sm:rounded-3xl shadow-lg shadow-slate-200/50">
            <div className="flex items-center gap-2 mb-5 sm:mb-6">
              <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-lg flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span className="text-sm font-medium text-slate-600">解析完了</span>
            </div>

            <div className="space-y-5 sm:space-y-6">
              {/* Title */}
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                  タイトル
                </label>
                <input
                  type="text"
                  value={parsedEvent.title}
                  onChange={(e) => updateEvent({ title: e.target.value })}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:ring-2 focus:ring-slate-200 focus:border-slate-300 text-base font-medium transition-all"
                />
              </div>

              {/* Date Time */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                    開始
                  </label>
                  <input
                    type="datetime-local"
                    value={formatDateTimeForInput(parsedEvent.startDate)}
                    onChange={(e) =>
                      updateEvent({ startDate: new Date(e.target.value) })
                    }
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:ring-2 focus:ring-slate-200 focus:border-slate-300 text-sm transition-all"
                  />
                  <p className="mt-1.5 text-xs text-slate-400 hidden sm:block">
                    {formatDateTime(parsedEvent.startDate)}
                  </p>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                    終了
                  </label>
                  <input
                    type="datetime-local"
                    value={formatDateTimeForInput(parsedEvent.endDate)}
                    onChange={(e) =>
                      updateEvent({ endDate: new Date(e.target.value) })
                    }
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:ring-2 focus:ring-slate-200 focus:border-slate-300 text-sm transition-all"
                  />
                  <p className="mt-1.5 text-xs text-slate-400 hidden sm:block">
                    {formatDateTime(parsedEvent.endDate)}
                  </p>
                </div>
              </div>

              {/* Location */}
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                  場所
                </label>
                <input
                  type="text"
                  value={parsedEvent.location || ''}
                  onChange={(e) =>
                    updateEvent({ location: e.target.value || undefined })
                  }
                  placeholder="任意"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-slate-200 focus:border-slate-300 text-sm transition-all"
                />
              </div>

              {/* Attendees */}
              {parsedEvent.attendees && parsedEvent.attendees.length > 0 && (
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                    参加者
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {parsedEvent.attendees.map((attendee, i) => (
                      <span
                        key={i}
                        className="px-3 py-1.5 bg-slate-100 rounded-lg text-sm text-slate-700 font-medium"
                      >
                        @{attendee}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Submit Button */}
            <button
              onClick={handleSubmit}
              disabled={isCreating}
              className="w-full mt-6 sm:mt-8 py-4 bg-gradient-to-r from-slate-900 to-slate-800 text-white font-semibold rounded-2xl hover:from-slate-800 hover:to-slate-700 disabled:opacity-50 transition-all shadow-lg shadow-slate-900/20 hover:shadow-xl hover:shadow-slate-900/30 hover:-translate-y-0.5 disabled:translate-y-0 text-base"
            >
              {isCreating ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  登録中...
                </span>
              ) : isSignedIn ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  カレンダーに追加
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                  </svg>
                  ログインして追加
                </span>
              )}
            </button>
          </div>
        )}

        {/* History */}
        {history.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                履歴
              </h3>
              <button
                onClick={clearHistory}
                className="text-xs text-slate-400 hover:text-slate-600 transition-colors"
              >
                クリア
              </button>
            </div>
            <div className="space-y-2">
              {history.slice(0, 5).map((item) => (
                <div
                  key={item.id}
                  className="group flex items-center gap-4 p-4 bg-white border border-slate-200 rounded-2xl hover:border-slate-300 hover:shadow-md transition-all cursor-pointer"
                  onClick={() => handleHistorySelect(item)}
                >
                  <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-slate-900 truncate text-sm sm:text-base">
                      {item.parsedEvent.title}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-400">
                      {formatDateTime(item.parsedEvent.startDate)}
                    </p>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      removeFromHistory(item.id);
                    }}
                    className="p-2 text-slate-300 hover:text-slate-500 sm:opacity-0 sm:group-hover:opacity-100 transition-all"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {!parsedEvent && history.length === 0 && (
          <div className="text-center py-12 sm:py-16">
            <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
            <p className="text-slate-500 text-sm sm:text-base mb-1">
              テキストを入力して「解析する」をクリック
            </p>
            <p className="text-slate-400 text-xs sm:text-sm">
              SlackやLINEのメッセージをそのまま貼り付けできます
            </p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="py-6 text-center border-t border-slate-100">
        <Link
          to="/about"
          className="text-sm text-slate-400 hover:text-slate-600 transition-colors"
        >
          QuickCalについて
        </Link>
      </footer>
    </div>
  );
}

export default App;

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
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <header className="border-b border-gray-100 sticky top-0 bg-white/80 backdrop-blur-sm z-50">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between">
          <Link to="/" className="text-lg sm:text-xl font-semibold tracking-tight text-gray-900">
            QuickCal
          </Link>
          <div className="flex items-center gap-2 sm:gap-4">
            <Link
              to="/about"
              className="text-sm text-gray-500 hover:text-gray-900 transition-colors hidden sm:block"
            >
              About
            </Link>
            {isConfigured && (
              isSignedIn ? (
                <button
                  onClick={signOut}
                  className="text-sm text-gray-500 hover:text-gray-900 transition-colors"
                >
                  ログアウト
                </button>
              ) : (
                <button
                  onClick={signIn}
                  disabled={isLoading}
                  className="px-3 sm:px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-full hover:bg-gray-800 transition-colors disabled:opacity-50"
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
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="予定テキストを入力...&#10;&#10;例: 明日の14時から会議&#10;    1/25 15:00-16:00 打ち合わせ"
            className="w-full h-32 sm:h-36 px-4 sm:px-5 py-3 sm:py-4 text-base sm:text-lg bg-gray-50 border-0 rounded-xl sm:rounded-2xl focus:ring-2 focus:ring-gray-200 focus:bg-white resize-none placeholder:text-gray-400 transition-all"
            autoFocus
          />
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2 sm:gap-3 mb-6 sm:mb-8">
          <button
            onClick={handleParse}
            disabled={!text.trim()}
            className="flex-1 py-3 px-4 sm:px-6 bg-gray-900 text-white font-medium rounded-full hover:bg-gray-800 disabled:bg-gray-200 disabled:text-gray-400 transition-colors text-sm sm:text-base"
          >
            解析する
          </button>
          {(text || parsedEvent) && (
            <button
              onClick={handleClear}
              className="py-3 px-4 sm:px-6 text-gray-500 font-medium rounded-full hover:bg-gray-100 transition-colors text-sm sm:text-base"
            >
              クリア
            </button>
          )}
        </div>

        {/* Error Messages */}
        {(authError || calendarError) && (
          <div className="mb-4 sm:mb-6 p-3 sm:p-4 bg-red-50 text-red-600 text-sm rounded-xl">
            {authError || calendarError}
          </div>
        )}

        {/* Success Message */}
        {success && (
          <div className="mb-4 sm:mb-6 p-3 sm:p-4 bg-green-50 text-green-600 text-sm rounded-xl">
            カレンダーに追加しました
          </div>
        )}

        {/* Parsed Result */}
        {parsedEvent && (
          <div className="mb-6 sm:mb-8 p-4 sm:p-6 bg-gray-50 rounded-xl sm:rounded-2xl">
            <div className="space-y-4 sm:space-y-5">
              {/* Title */}
              <div>
                <label className="block text-xs font-medium text-gray-400 uppercase tracking-wide mb-1.5 sm:mb-2">
                  タイトル
                </label>
                <input
                  type="text"
                  value={parsedEvent.title}
                  onChange={(e) => updateEvent({ title: e.target.value })}
                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-white border-0 rounded-lg sm:rounded-xl text-gray-900 focus:ring-2 focus:ring-gray-200 text-sm sm:text-base"
                />
              </div>

              {/* Date Time - スマホでは縦並び */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-gray-400 uppercase tracking-wide mb-1.5 sm:mb-2">
                    開始
                  </label>
                  <input
                    type="datetime-local"
                    value={formatDateTimeForInput(parsedEvent.startDate)}
                    onChange={(e) =>
                      updateEvent({ startDate: new Date(e.target.value) })
                    }
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-white border-0 rounded-lg sm:rounded-xl text-gray-900 focus:ring-2 focus:ring-gray-200 text-sm sm:text-base"
                  />
                  <p className="mt-1 text-xs text-gray-400 hidden sm:block">
                    {formatDateTime(parsedEvent.startDate)}
                  </p>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-400 uppercase tracking-wide mb-1.5 sm:mb-2">
                    終了
                  </label>
                  <input
                    type="datetime-local"
                    value={formatDateTimeForInput(parsedEvent.endDate)}
                    onChange={(e) =>
                      updateEvent({ endDate: new Date(e.target.value) })
                    }
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-white border-0 rounded-lg sm:rounded-xl text-gray-900 focus:ring-2 focus:ring-gray-200 text-sm sm:text-base"
                  />
                  <p className="mt-1 text-xs text-gray-400 hidden sm:block">
                    {formatDateTime(parsedEvent.endDate)}
                  </p>
                </div>
              </div>

              {/* Location */}
              <div>
                <label className="block text-xs font-medium text-gray-400 uppercase tracking-wide mb-1.5 sm:mb-2">
                  場所
                </label>
                <input
                  type="text"
                  value={parsedEvent.location || ''}
                  onChange={(e) =>
                    updateEvent({ location: e.target.value || undefined })
                  }
                  placeholder="任意"
                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-white border-0 rounded-lg sm:rounded-xl text-gray-900 placeholder:text-gray-300 focus:ring-2 focus:ring-gray-200 text-sm sm:text-base"
                />
              </div>

              {/* Attendees */}
              {parsedEvent.attendees && parsedEvent.attendees.length > 0 && (
                <div>
                  <label className="block text-xs font-medium text-gray-400 uppercase tracking-wide mb-1.5 sm:mb-2">
                    参加者
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {parsedEvent.attendees.map((attendee, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-white rounded-full text-sm text-gray-600"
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
              className="w-full mt-5 sm:mt-6 py-3.5 sm:py-4 bg-gray-900 text-white font-medium rounded-full hover:bg-gray-800 disabled:opacity-50 transition-colors text-sm sm:text-base"
            >
              {isCreating
                ? '登録中...'
                : isSignedIn
                  ? 'カレンダーに追加'
                  : 'ログインして追加'}
            </button>
          </div>
        )}

        {/* History */}
        {history.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-3 sm:mb-4">
              <h3 className="text-xs font-medium text-gray-400 uppercase tracking-wide">
                履歴
              </h3>
              <button
                onClick={clearHistory}
                className="text-xs text-gray-400 hover:text-gray-600 transition-colors"
              >
                クリア
              </button>
            </div>
            <div className="space-y-2">
              {history.slice(0, 5).map((item) => (
                <div
                  key={item.id}
                  className="group flex items-center gap-3 sm:gap-4 p-3 sm:p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors cursor-pointer active:bg-gray-100"
                  onClick={() => handleHistorySelect(item)}
                >
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-900 truncate text-sm sm:text-base">
                      {item.parsedEvent.title}
                    </p>
                    <p className="text-xs sm:text-sm text-gray-400">
                      {formatDateTime(item.parsedEvent.startDate)}
                    </p>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      removeFromHistory(item.id);
                    }}
                    className="p-2 text-gray-300 hover:text-gray-500 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity"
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
          <div className="text-center py-8 sm:py-12">
            <p className="text-gray-400 text-sm sm:text-base">
              テキストを入力して「解析する」をクリック
            </p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="py-4 sm:py-6 text-center">
        <Link
          to="/about"
          className="text-sm text-gray-400 hover:text-gray-600 transition-colors"
        >
          QuickCalについて
        </Link>
      </footer>
    </div>
  );
}

export default App;

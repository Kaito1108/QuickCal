import { useState, useEffect, useCallback } from 'react';
import type { HistoryItem, ParsedEvent } from '../types/event';

const STORAGE_KEY = 'quickcal_history';
const MAX_HISTORY_ITEMS = 20;

export function useHistory() {
  const [history, setHistory] = useState<HistoryItem[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored) as HistoryItem[];
        const hydrated = parsed.map((item) => ({
          ...item,
          createdAt: new Date(item.createdAt),
          parsedEvent: {
            ...item.parsedEvent,
            startDate: new Date(item.parsedEvent.startDate),
            endDate: new Date(item.parsedEvent.endDate),
          },
        }));
        setHistory(hydrated);
      } catch {
        localStorage.removeItem(STORAGE_KEY);
      }
    }
  }, []);

  const saveHistory = useCallback((items: HistoryItem[]) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    setHistory(items);
  }, []);

  const addToHistory = useCallback(
    (rawText: string, parsedEvent: ParsedEvent) => {
      const newItem: HistoryItem = {
        id: crypto.randomUUID(),
        rawText,
        parsedEvent,
        createdAt: new Date(),
      };

      const filtered = history.filter((item) => item.rawText !== rawText);
      const newHistory = [newItem, ...filtered].slice(0, MAX_HISTORY_ITEMS);
      saveHistory(newHistory);
    },
    [history, saveHistory]
  );

  const removeFromHistory = useCallback(
    (id: string) => {
      const newHistory = history.filter((item) => item.id !== id);
      saveHistory(newHistory);
    },
    [history, saveHistory]
  );

  const clearHistory = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setHistory([]);
  }, []);

  return {
    history,
    addToHistory,
    removeFromHistory,
    clearHistory,
  };
}

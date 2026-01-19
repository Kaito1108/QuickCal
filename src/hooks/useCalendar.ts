import { useState, useCallback } from 'react';
import { createCalendarEvent, type CalendarEvent } from '../lib/googleApi';
import { toRFC3339 } from '../lib/parser';
import type { ParsedEvent } from '../types/event';

interface UseCalendarReturn {
  isCreating: boolean;
  error: string | null;
  success: boolean;
  createEvent: (event: ParsedEvent) => Promise<void>;
  reset: () => void;
}

export function useCalendar(): UseCalendarReturn {
  const [isCreating, setIsCreating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const createEvent = useCallback(async (event: ParsedEvent) => {
    setIsCreating(true);
    setError(null);
    setSuccess(false);

    const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;

    const calendarEvent: CalendarEvent = {
      summary: event.title,
      start: {
        dateTime: toRFC3339(event.startDate),
        timeZone,
      },
      end: {
        dateTime: toRFC3339(event.endDate),
        timeZone,
      },
    };

    if (event.location) {
      calendarEvent.location = event.location;
    }

    if (event.attendees && event.attendees.length > 0) {
      calendarEvent.attendees = event.attendees.map((email) => ({ email }));
    }

    try {
      await createCalendarEvent(calendarEvent);
      setSuccess(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create event');
    } finally {
      setIsCreating(false);
    }
  }, []);

  const reset = useCallback(() => {
    setError(null);
    setSuccess(false);
  }, []);

  return {
    isCreating,
    error,
    success,
    createEvent,
    reset,
  };
}

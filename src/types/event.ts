export interface ParsedEvent {
  title: string;
  startDate: Date;
  endDate: Date;
  location?: string;
  attendees?: string[];
  rawText: string;
}

export interface HistoryItem {
  id: string;
  rawText: string;
  parsedEvent: ParsedEvent;
  createdAt: Date;
}

export interface GoogleAuthState {
  isSignedIn: boolean;
  user: {
    name: string;
    email: string;
    imageUrl: string;
  } | null;
}

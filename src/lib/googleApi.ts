declare const gapi: {
  load: (api: string, callback: () => void) => void;
  client: {
    init: (config: {
      apiKey?: string;
      discoveryDocs?: string[];
    }) => Promise<void>;
    getToken: () => { access_token: string } | null;
    setToken: (token: { access_token: string } | null) => void;
    calendar: {
      events: {
        insert: (params: {
          calendarId: string;
          resource: CalendarEvent;
        }) => Promise<{ result: CalendarEvent }>;
      };
    };
  };
};

declare const google: {
  accounts: {
    oauth2: {
      initTokenClient: (config: {
        client_id: string;
        scope: string;
        callback: (response: TokenResponse) => void;
      }) => TokenClient;
      revoke: (token: string, callback: () => void) => void;
    };
  };
};

interface TokenResponse {
  access_token: string;
  error?: string;
  expires_in?: number;
}

interface TokenClient {
  requestAccessToken: (options?: { prompt?: string }) => void;
}

export interface CalendarEvent {
  summary: string;
  location?: string;
  description?: string;
  start: {
    dateTime: string;
    timeZone: string;
  };
  end: {
    dateTime: string;
    timeZone: string;
  };
  attendees?: Array<{ email: string }>;
}

const CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID || '';
const SCOPES = 'https://www.googleapis.com/auth/calendar.events';
const DISCOVERY_DOC =
  'https://www.googleapis.com/discovery/v1/apis/calendar/v3/rest';
const TOKEN_STORAGE_KEY = 'quickcal_google_token';

let tokenClient: TokenClient | null = null;
let gapiInited = false;
let gisInited = false;

interface StoredToken {
  access_token: string;
  expires_at: number;
}

function saveToken(accessToken: string, expiresIn: number): void {
  const token: StoredToken = {
    access_token: accessToken,
    expires_at: Date.now() + expiresIn * 1000,
  };
  localStorage.setItem(TOKEN_STORAGE_KEY, JSON.stringify(token));
}

function loadToken(): StoredToken | null {
  const stored = localStorage.getItem(TOKEN_STORAGE_KEY);
  if (!stored) return null;

  try {
    const token: StoredToken = JSON.parse(stored);
    if (token.expires_at > Date.now()) {
      return token;
    }
    localStorage.removeItem(TOKEN_STORAGE_KEY);
  } catch {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
  }
  return null;
}

function clearToken(): void {
  localStorage.removeItem(TOKEN_STORAGE_KEY);
}

export function isConfigured(): boolean {
  return CLIENT_ID !== '';
}

export async function initGoogleApi(): Promise<boolean> {
  if (!isConfigured()) {
    console.warn(
      'Google Client ID not configured. Set VITE_GOOGLE_CLIENT_ID in .env.local'
    );
    return false;
  }

  await new Promise<void>((resolve) => {
    gapi.load('client', async () => {
      await gapi.client.init({
        discoveryDocs: [DISCOVERY_DOC],
      });
      gapiInited = true;
      resolve();
    });
  });

  await new Promise<void>((resolve) => {
    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.onload = () => {
      tokenClient = google.accounts.oauth2.initTokenClient({
        client_id: CLIENT_ID,
        scope: SCOPES,
        callback: () => {},
      });
      gisInited = true;
      resolve();
    };
    document.body.appendChild(script);
  });

  // 保存されたトークンを復元
  const savedToken = loadToken();
  if (savedToken) {
    gapi.client.setToken({ access_token: savedToken.access_token });
    return true;
  }

  return false;
}

export function isReady(): boolean {
  return gapiInited && gisInited;
}

export function signIn(): Promise<string> {
  return new Promise((resolve, reject) => {
    if (!tokenClient) {
      reject(new Error('Google API not initialized'));
      return;
    }

    tokenClient = google.accounts.oauth2.initTokenClient({
      client_id: CLIENT_ID,
      scope: SCOPES,
      callback: (response: TokenResponse) => {
        if (response.error) {
          reject(new Error(response.error));
          return;
        }
        // トークンを保存（デフォルト1時間）
        saveToken(response.access_token, response.expires_in || 3600);
        resolve(response.access_token);
      },
    });

    const token = gapi.client.getToken();
    if (token === null) {
      tokenClient.requestAccessToken({ prompt: 'consent' });
    } else {
      tokenClient.requestAccessToken({ prompt: '' });
    }
  });
}

export function signOut(): void {
  const token = gapi.client.getToken();
  if (token !== null) {
    google.accounts.oauth2.revoke(token.access_token, () => {
      gapi.client.setToken(null);
      clearToken();
    });
  } else {
    clearToken();
  }
}

export function isSignedIn(): boolean {
  const token = gapi.client?.getToken();
  if (token) return true;

  // LocalStorageから復元を試みる
  const savedToken = loadToken();
  if (savedToken && gapi.client) {
    gapi.client.setToken({ access_token: savedToken.access_token });
    return true;
  }

  return false;
}

export async function createCalendarEvent(
  event: CalendarEvent
): Promise<CalendarEvent> {
  const response = await gapi.client.calendar.events.insert({
    calendarId: 'primary',
    resource: event,
  });
  return response.result;
}

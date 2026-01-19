import * as chrono from 'chrono-node';
import type { ParsedEvent } from '../types/event';

export function parseEventText(text: string): ParsedEvent | null {
  if (!text.trim()) {
    return null;
  }

  const customResult = parseWithCustomPatterns(text);
  if (customResult) {
    return customResult;
  }

  const chronoResult = parseWithChrono(text);
  if (chronoResult) {
    return chronoResult;
  }

  return null;
}

function parseWithCustomPatterns(text: string): ParsedEvent | null {
  const now = new Date();
  let startDate: Date | null = null;
  let endDate: Date | null = null;
  let matchedDateText = '';

  // 日付パターン
  const datePatterns = [
    // 明日、今日、明後日
    { pattern: /明後日/, getDate: () => addDays(now, 2) },
    { pattern: /明日/, getDate: () => addDays(now, 1) },
    { pattern: /今日/, getDate: () => now },
    // 来週X曜日
    { pattern: /来週(月|火|水|木|金|土|日)曜日?/, getDate: (m: RegExpMatchArray) => getNextWeekday(now, m[1], true) },
    // X曜日
    { pattern: /(月|火|水|木|金|土|日)曜日?/, getDate: (m: RegExpMatchArray) => getNextWeekday(now, m[1], false) },
    // MM/DD or M/D
    { pattern: /(\d{1,2})\/(\d{1,2})/, getDate: (m: RegExpMatchArray) => createDate(now.getFullYear(), parseInt(m[1]), parseInt(m[2])) },
    // MM月DD日
    { pattern: /(\d{1,2})月(\d{1,2})日/, getDate: (m: RegExpMatchArray) => createDate(now.getFullYear(), parseInt(m[1]), parseInt(m[2])) },
  ];

  // 時刻範囲パターン（優先度高）
  const timeRangePatterns = [
    // HH:MM-HH:MM or HH:MM〜HH:MM
    /(\d{1,2}):(\d{2})\s*[-~〜～]\s*(\d{1,2}):(\d{2})/,
    // HH時MM分-HH時MM分
    /(\d{1,2})時(\d{1,2})分?\s*[-~〜～から]\s*(\d{1,2})時(\d{1,2})分?/,
    // HH時-HH時
    /(\d{1,2})時\s*[-~〜～から]\s*(\d{1,2})時/,
  ];

  // 単一時刻パターン
  const singleTimePatterns = [
    // HH:MM
    /(\d{1,2}):(\d{2})/,
    // HH時MM分
    /(\d{1,2})時(\d{1,2})分/,
    // HH時
    /(\d{1,2})時/,
  ];

  // 日付を抽出
  let baseDate = now;
  for (const { pattern, getDate } of datePatterns) {
    const match = text.match(pattern);
    if (match) {
      baseDate = getDate(match);
      matchedDateText = match[0];
      break;
    }
  }

  // 時刻範囲を抽出
  let timeMatched = false;
  for (const pattern of timeRangePatterns) {
    const match = text.match(pattern);
    if (match) {
      if (match.length === 5) {
        // HH:MM-HH:MM形式
        const startHour = parseInt(match[1]);
        const startMin = parseInt(match[2]);
        const endHour = parseInt(match[3]);
        const endMin = parseInt(match[4]);
        startDate = setTime(baseDate, startHour, startMin);
        endDate = setTime(baseDate, endHour, endMin);
      } else if (match.length === 3) {
        // HH時-HH時形式
        const startHour = parseInt(match[1]);
        const endHour = parseInt(match[2]);
        startDate = setTime(baseDate, startHour, 0);
        endDate = setTime(baseDate, endHour, 0);
      }
      matchedDateText += ' ' + match[0];
      timeMatched = true;
      break;
    }
  }

  // 時刻範囲がなければ単一時刻を抽出
  if (!timeMatched) {
    for (const pattern of singleTimePatterns) {
      const match = text.match(pattern);
      if (match) {
        const hour = parseInt(match[1]);
        const min = match[2] ? parseInt(match[2]) : 0;
        startDate = setTime(baseDate, hour, min);
        endDate = new Date(startDate.getTime() + 60 * 60 * 1000); // +1時間
        matchedDateText += ' ' + match[0];
        break;
      }
    }
  }

  if (!startDate) {
    return null;
  }

  if (!endDate) {
    endDate = new Date(startDate.getTime() + 60 * 60 * 1000);
  }

  const attendees = extractAttendees(text);
  const title = extractTitle(text, matchedDateText, attendees);
  const location = extractLocation(text);

  return {
    title: title || 'イベント',
    startDate,
    endDate,
    location,
    attendees: attendees.length > 0 ? attendees : undefined,
    rawText: text,
  };
}

function parseWithChrono(text: string): ParsedEvent | null {
  const results = chrono.ja.parse(text, new Date(), { forwardDate: true });

  if (results.length === 0) {
    return null;
  }

  const result = results[0];
  const startDate = result.start.date();

  let endDate: Date;
  if (result.end) {
    endDate = result.end.date();
  } else {
    endDate = new Date(startDate.getTime() + 60 * 60 * 1000);
  }

  const attendees = extractAttendees(text);
  const title = extractTitle(text, result.text, attendees);
  const location = extractLocation(text);

  return {
    title: title || 'イベント',
    startDate,
    endDate,
    location,
    attendees: attendees.length > 0 ? attendees : undefined,
    rawText: text,
  };
}

// ユーティリティ関数
function addDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

function setTime(date: Date, hours: number, minutes: number): Date {
  const result = new Date(date);
  result.setHours(hours, minutes, 0, 0);
  return result;
}

function createDate(year: number, month: number, day: number): Date {
  const date = new Date(year, month - 1, day);
  // 過去の日付なら来年に
  if (date < new Date()) {
    date.setFullYear(date.getFullYear() + 1);
  }
  return date;
}

function getNextWeekday(from: Date, dayName: string, nextWeek: boolean): Date {
  const days: Record<string, number> = {
    '日': 0, '月': 1, '火': 2, '水': 3, '木': 4, '金': 5, '土': 6
  };
  const targetDay = days[dayName];
  const currentDay = from.getDay();
  let daysToAdd = targetDay - currentDay;

  if (nextWeek) {
    daysToAdd += 7;
  } else if (daysToAdd <= 0) {
    daysToAdd += 7;
  }

  return addDays(from, daysToAdd);
}

function extractAttendees(text: string): string[] {
  const attendeePattern = /@([^\s@]+)/g;
  const matches = text.matchAll(attendeePattern);
  return Array.from(matches, (m) => m[1]);
}

function extractTitle(
  text: string,
  _dateTimeText: string,
  attendees: string[]
): string {
  let title = text;

  // 参加者を削除
  for (const attendee of attendees) {
    title = title.replace(new RegExp(`@${attendee}\\s*`, 'g'), '');
  }

  // @で始まる参加者表記を全て削除
  title = title.replace(/@[\w\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FFF]+\s*/g, '');

  // 日時表現を一括で削除（順序が重要）
  const dateTimePatterns = [
    // 本日、週末などの表現
    /(?:本日|週末|今週|先週|来月|今月)[のに]?/g,

    // 日付(曜日) 形式 例: 3/1(金)
    /\d{1,2}[\/月]\d{1,2}日?\s*[（(][月火水木金土日][）)]/g,

    // 日付 + 時刻範囲
    /(?:明後日|明日|今日|来週|再来週)?[のに]?(?:[月火水木金土日]曜日?)?[のに]?(?:午前|午後|朝|昼|夕方|夜)?[のに]?\d{1,2}[:時]\d{0,2}分?半?\s*[-~〜～]\s*\d{1,2}[:時]\d{0,2}分?半?(?:に|で|は|も|へ|と|から|まで|ころ|頃)?/g,

    // 日付 + 単一時刻
    /(?:明後日|明日|今日|来週|再来週)?[のに]?(?:[月火水木金土日]曜日?)?[のに]?(?:午前|午後|朝|昼|夕方|夜)?[のに]?\d{1,2}[:時]\d{0,2}分?半?(?:に|で|は|も|へ|と|から|まで|より|ころ|頃)?/g,

    // MM/DD or MM月DD日 + 時刻範囲
    /\d{1,2}[\/月]\d{1,2}日?\s*(?:午前|午後|朝|昼|夕方|夜)?[のに]?\d{1,2}[:時]\d{0,2}分?半?\s*[-~〜～]\s*\d{1,2}[:時]\d{0,2}分?半?(?:に|で|は|も|へ|と|から|まで)?/g,

    // MM/DD or MM月DD日 + 単一時刻
    /\d{1,2}[\/月]\d{1,2}日?\s*(?:午前|午後|朝|昼|夕方|夜)?[のに]?\d{1,2}[:時]\d{0,2}分?半?(?:に|で|は|も|へ|と|から|まで|より)?/g,

    // 時刻範囲のみ
    /\d{1,2}[:時]\d{0,2}分?半?\s*[-~〜～]\s*\d{1,2}[:時]\d{0,2}分?半?(?:に|で|は|も|へ|と|から|まで)?/g,
    /\d{1,2}[:時]\d{0,2}分?半?\s*[-~〜～]\s*(?:に|で|は|も|へ|と|から|まで)?/g,

    // 単一時刻
    /(?:午前|午後|朝|昼|夕方|夜)?[のに]?\d{1,2}[:時]\d{0,2}分?半?(?:に|で|は|も|へ|と|から|まで|より|ころ|頃)?/g,

    // 日付のみ
    /(?:明後日|明日|今日|来週|再来週)[のに]?/g,
    /[月火水木金土日]曜日?[のに]?/g,
    /\d{1,2}[\/月]\d{1,2}日?[のに]?/g,

    // 午前、午後、朝、夕方など単独
    /(?:午前|午後|朝|昼|夕方|夜)[のに]?/g,

    // 〜分程度、約〜分など
    /(?:約)?\d+分(?:程度|ほど|くらい)?/g,
  ];

  for (const pattern of dateTimePatterns) {
    title = title.replace(pattern, ' ');
  }

  // よくある不要フレーズを削除
  const removePatterns = [
    /よろしく(?:お願いします|お願い致します|ね|です|だね)?[!！ー]*$/g,
    /よろしく[!！ー]*/g,
    /お願い(?:します|いたします|致します)?[!！。]*/g,
    /参加(?:よろしく)?[!！。]*/g,
    /があります[。]?$/g,
    /です[ね]?[。!！]*$/g,
  ];

  for (const pattern of removePatterns) {
    title = title.replace(pattern, '');
  }

  // 口語的な終助詞を削除（名詞+さ/ね/よ などのパターン）
  const colloquialPatterns = [
    // 漢字 + さ/ね/よ/わ/な + 句読点や記号（文末）
    /([\u4E00-\u9FFF]+)[さねよわな][!！〜～。、]*(?=\s|$)/g,
    // カタカナ（長音含む） + さ/ね/よ/わ（文末のみ）
    /([\u30A0-\u30FFー]+)[さねよわな][!！〜～。、]*$/g,
  ];

  for (const pattern of colloquialPatterns) {
    title = title.replace(pattern, '$1');
  }

  // 単独で残った「ね」「さ」「よ」を削除（スペースの前後）
  title = title.replace(/\s+[ねさよわな][!！]*(?=\s|$)/g, '');
  title = title.replace(/^[ねさよわな]\s+/g, '');

  // 連続する空白を1つに
  title = title.replace(/\s+/g, ' ');

  // 前後の不要な文字を削除（？と長音ーは残す）
  title = title.replace(/^[\s、。・!！\-\~〜～]+/, '');
  title = title.replace(/[\s、。・!！\-\~〜～]+$/, '');

  // 単独で残った助詞や接続詞を削除
  title = title.replace(/^(?:の|に|で|は|も|へ|と|が|を|より)\s*/g, '');
  title = title.replace(/\s*(?:の|に|で|は|も|へ|と|を)$/g, '');

  // 括弧内の曜日を削除 例: (金)
  title = title.replace(/[（(][月火水木金土日][）)]\s*/g, '');

  // 【】の後のスペースを削除
  title = title.replace(/】\s+/g, '】');

  title = title.trim();

  return title || 'イベント';
}

function extractLocation(text: string): string | undefined {
  const locationPatterns = [
    /場所[:：]?\s*([^\s]+)/,
    /at\s+([^\s]+)/i,
    /＠([^\s@]+)/,
  ];

  for (const pattern of locationPatterns) {
    const match = text.match(pattern);
    if (match) {
      return match[1];
    }
  }

  return undefined;
}

export function formatDateTime(date: Date): string {
  return date.toLocaleString('ja-JP', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function formatDateTimeForInput(date: Date): string {
  const pad = (n: number) => n.toString().padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

export function toRFC3339(date: Date): string {
  return date.toISOString();
}

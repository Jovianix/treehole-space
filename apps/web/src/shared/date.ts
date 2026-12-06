export function formatDateTime(value: string): string {
  if (!value) {
    return '未知时间';
  }

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return '未知时间';
  }

  const pad = (part: number) => String(part).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(
    date.getHours(),
  )}:${pad(date.getMinutes())}`;
}

export function formatDateOnly(value: string): string {
  const formatted = formatDateTime(value);
  return formatted === '未知时间' ? '未知' : formatted.slice(0, 10);
}

const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;
const WEEK = 7 * DAY;

/**
 * Relative labels stay short so lists remain scannable; anything older than a
 * week falls back to the absolute date, which is what people compare against.
 */
export function formatRelativeTime(value: string, now: number = Date.now()): string {
  if (!value) {
    return '未知时间';
  }

  const time = new Date(value).getTime();
  if (Number.isNaN(time)) {
    return '未知时间';
  }

  const elapsed = Math.max(0, now - time);
  if (elapsed < MINUTE) return '刚刚';
  if (elapsed < HOUR) return `${Math.floor(elapsed / MINUTE)} 分钟前`;
  if (elapsed < DAY) return `${Math.floor(elapsed / HOUR)} 小时前`;
  if (elapsed < WEEK) return `${Math.floor(elapsed / DAY)} 天前`;
  return formatDateOnly(value);
}

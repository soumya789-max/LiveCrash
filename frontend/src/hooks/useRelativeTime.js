import { useMemo } from 'react';

function formatRelativeTime(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return 'Unknown';

  const diff = date.getTime() - Date.now();
  const absSeconds = Math.round(Math.abs(diff) / 1000);
  const rtf = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });

  if (absSeconds < 60) return rtf.format(Math.round(diff / 1000), 'second');
  if (absSeconds < 3600) return rtf.format(Math.round(diff / 60000), 'minute');
  if (absSeconds < 86400) return rtf.format(Math.round(diff / 3600000), 'hour');
  return rtf.format(Math.round(diff / 86400000), 'day');
}

export function useRelativeTime(value) {
  return useMemo(() => formatRelativeTime(value), [value]);
}

import { CeremonySession, weddingData } from '../data/wedding';

function pad(n: number): string {
  return String(n).padStart(2, '0');
}

// Convert IST (+05:30) date + local hour/min into UTC YYYYMMDDTHHMMSSZ
function toUtcIcsTimestamp(
  dateStr: string,
  hourIst: number,
  minuteIst: number
): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  const istMs =
    Date.UTC(y, m - 1, d, hourIst, minuteIst, 0) - 5.5 * 3600 * 1000;
  const dt = new Date(istMs);
  return (
    dt.getUTCFullYear() +
    pad(dt.getUTCMonth() + 1) +
    pad(dt.getUTCDate()) +
    'T' +
    pad(dt.getUTCHours()) +
    pad(dt.getUTCMinutes()) +
    pad(dt.getUTCSeconds()) +
    'Z'
  );
}

export function buildGoogleCalendarUrl(
  dateStr: string,
  session: CeremonySession
): string {
  const start = toUtcIcsTimestamp(
    dateStr,
    session.startHour24,
    session.startMinute
  );
  const totalStartMinutes =
    session.startHour24 * 60 +
    session.startMinute +
    Math.round(session.durationHours * 60);
  const endHour = Math.floor(totalStartMinutes / 60);
  const endMin = totalStartMinutes % 60;
  const end = toUtcIcsTimestamp(dateStr, endHour, endMin);

  const title = `${session.name} — પ્રિયાંશી & દર્શિતકુમાર શુભ વિવાહ`;
  const details = `${session.timeDisplay}\n${session.verse}\n\nનકશો: ${weddingData.venue.mapsUrl}`;
  const location = weddingData.venue.addressGu;

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    dates: `${start}/${end}`,
    details,
    location,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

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
  const istMs = Date.UTC(y, m - 1, d, hourIst, minuteIst, 0) - 5.5 * 3600 * 1000;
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
  const end = toUtcIcsTimestamp(
    dateStr,
    session.startHour24 + session.durationHours,
    session.startMinute
  );

  const title = `${session.name} — Priyanshi & Darshit's Wedding`;
  const details = `${session.subtitle} (${session.timeOfDay} Session)\n\n${session.description}\n\nAttire: ${session.attire}\nMap: ${weddingData.venue.mapsUrl}`;
  const location = `${weddingData.venue.name}, ${weddingData.venue.address}`;

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    dates: `${start}/${end}`,
    details,
    location,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function downloadSessionIcs(
  dateStr: string,
  session: CeremonySession
): void {
  const start = toUtcIcsTimestamp(
    dateStr,
    session.startHour24,
    session.startMinute
  );
  const end = toUtcIcsTimestamp(
    dateStr,
    session.startHour24 + session.durationHours,
    session.startMinute
  );
  const nowStamp = toUtcIcsTimestamp(
    new Date().toISOString().slice(0, 10),
    12,
    0
  );

  const summary = `${session.name} - Priyanshi & Darshit Wedding`;
  const description = `${session.subtitle} (${session.timeOfDay} Session)\\n${session.description}\\nMaps: ${weddingData.venue.mapsUrl}`;
  const location = `${weddingData.venue.name}, ${weddingData.venue.address}`;

  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Priyanshi & Darshit//Royal Wedding Invitation//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:${dateStr}-${session.name.toLowerCase()}@priyanshi-darshit-wedding`,
    `DTSTAMP:${nowStamp}`,
    `DTSTART:${start}`,
    `DTEND:${end}`,
    `SUMMARY:${summary}`,
    `DESCRIPTION:${description}`,
    `LOCATION:${location}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `Priyanshi-Darshit-${session.name}.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

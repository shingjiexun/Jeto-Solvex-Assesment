export function parseDateTime(str) {
  const fail = error => ({ ok: false, error });
  if (typeof str !== 'string') return fail('Expected a date string');
  const match = /^(\d{4})-(\d{2})-(\d{2}) (\d{2}):(\d{2})$/.exec(str);
  if (!match || match[0] !== str) return fail('Expected YYYY-MM-DD HH:MM');
  const [year, month, day, hour, minute] = match.slice(1).map(Number);
  const leap = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
  const days = [31, leap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  if (month < 1 || month > 12 || day < 1 || day > days[month - 1] || hour > 23 || minute > 59) {
    return fail('Date or time out of range');
  }
  // Date.UTC treats years 0–99 as 1900–1999; a 400-year shift avoids that.
  const date = new Date(Date.UTC(year < 100 ? year + 400 : year, month - 1, day, hour, minute));
  if (year < 100) date.setUTCFullYear(year);
  if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 ||
      date.getUTCDate() !== day || date.getUTCHours() !== hour || date.getUTCMinutes() !== minute) {
    return fail('Date failed round-trip check');
  }
  return { ok: true, value: date.getTime() };
}

export function normalizeVisit(raw) {
  const { id, staff, client, city, start, end } = raw && typeof raw === 'object' && [Object.prototype, null].includes(Object.getPrototypeOf(raw)) ? raw : {};
  const issues = [];
  const a = parseDateTime(start);
  const b = parseDateTime(end);
  if (!a.ok) issues.push(`start: ${a.error}`);
  if (!b.ok) issues.push(`end: ${b.error}`);
  return { raw, id, staff, client, city, start, end,
    startTs: a.ok ? a.value : null, endTs: b.ok ? b.value : null, issues };
}

export function parseVisitsJson(text) {
  if (typeof text !== 'string' || !text.trim()) return { ok: false, error: 'JSON is empty' };
  let data;
  try { data = JSON.parse(text); }
  catch { return { ok: false, error: 'Malformed JSON' }; }
  if (!Array.isArray(data)) return { ok: false, error: 'JSON root must be an array' };
  return { ok: true, visits: data.map(normalizeVisit) };
}

// Embedded sample is the default for offline browser startup.
const SAMPLE_JSON = `
[
  {"id": 1, "staff": "Ali", "client": "Kedai Maju", "city": "Ipoh", "start": "2026-12-08 09:00", "end": "2026-12-08 10:30"},
  {"id": 2, "staff": "Ali", "client": "Syarikat Jaya", "city": "Ipoh", "start": "2026-12-08 10:00", "end": "2026-12-08 11:00"},
  {"id": 3, "staff": "Ali", "client": "Pusat Rawatan Cahaya", "city": "Kampar", "start": "2026-12-08 11:30", "end": "2026-12-08 12:30"},
  {"id": 4, "staff": "Mei Ling", "client": "Bengkel Sinar", "city": "Kuala Lumpur", "start": "2026-12-08 09:00", "end": "2026-12-08 10:00"},
  {"id": 5, "staff": "Mei Ling", "client": "Kafe Pagi", "city": "Kuala Lumpur", "start": "2026-12-08 10:00", "end": "2026-12-08 11:00"},
  {"id": 6, "staff": "Mei Ling", "client": "Klinik Sejahtera", "city": "Shah Alam", "start": "2026-12-08 14:00", "end": "2026-12-08 15:00"},
  {"id": 7, "staff": "Ravi", "client": "Gudang Timur", "city": "Penang", "start": "2026-12-09 08:30", "end": "2026-12-08 09:30"},
  {"id": 8, "staff": "Ravi", "client": "Kedai Maju", "city": "Ipoh", "start": "2026-12-09 15:00", "end": "2026-12-09 16:00"}
]
`;

export async function loadVisits(fetcher) {
  if (!fetcher) return { ...parseVisitsJson(SAMPLE_JSON), source: 'embedded sample' };
  let text;
  try {
    const response = await fetcher('data/visits.json');
    if (!response.ok) throw new Error('HTTP failure');
    text = await response.text();
  } catch {
    return { ...parseVisitsJson(SAMPLE_JSON), source: 'embedded fallback' };
  }
  return { ...parseVisitsJson(text), source: 'fetched' };
}

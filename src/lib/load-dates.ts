/**
 * Load show dates from the Google Sheet CSV at build time.
 * - Throws if DATES_CSV_URL is missing or fetch fails (build fails intentionally).
 * - Skips invalid rows with a console warning (other rows still rendered).
 */

export type DateEntry = {
  date: string;             // YYYY-MM-DD (normalized from ISO or DD/MM/YYYY)
  ville: string;
  lieu: string;
  heure: string;            // empty string if absent
  prix: string;             // empty string if absent
  reservation_url: string;  // booking link (https:// normalized); empty if none given
  reservation_note: string; // free-text reservation info; empty if a URL was given
};

const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const FR_DATE_RE = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/;
const URL_RE = /^https?:\/\//i;
// Bare domain without scheme, e.g. "www.smart-cabaret.fr" — single token with a TLD.
const BARE_DOMAIN_RE = /^(www\.)?[a-z0-9-]+(\.[a-z0-9-]+)+(\/\S*)?$/i;

/** Accept ISO (YYYY-MM-DD) or French (DD/MM/YYYY); return ISO, or null if neither. */
function normalizeDate(raw: string): string | null {
  const s = raw.trim();
  if (ISO_DATE_RE.test(s)) return s;
  const m = FR_DATE_RE.exec(s);
  if (!m) return null;
  const [, d, mo, y] = m;
  return `${y}-${mo.padStart(2, '0')}-${d.padStart(2, '0')}`;
}

/**
 * The `lien_reservation` column is filled either with a booking URL or with
 * free-text info ("Sans réservation", "Possibilité de repas, Tél…"). Classify
 * the two so a non-URL value never drops the row: URL → button, else → note.
 */
function classifyReservation(raw: string): { url: string; note: string } {
  const s = raw.trim();
  if (!s) return { url: '', note: '' };
  if (URL_RE.test(s)) return { url: s, note: '' };
  if (!/\s/.test(s) && BARE_DOMAIN_RE.test(s)) return { url: `https://${s}`, note: '' };
  return { url: '', note: s };
}

/** Minimal RFC 4180 CSV parser (handles quoted fields with commas/quotes/newlines). */
function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = '';
  let inQuotes = false;
  let i = 0;
  while (i < text.length) {
    const c = text[i];
    if (inQuotes) {
      if (c === '"') {
        if (text[i + 1] === '"') { field += '"'; i += 2; continue; }
        inQuotes = false; i++; continue;
      }
      field += c; i++;
      continue;
    }
    if (c === '"') { inQuotes = true; i++; continue; }
    if (c === ',') { row.push(field); field = ''; i++; continue; }
    if (c === '\n' || c === '\r') {
      row.push(field); field = '';
      if (row.length > 1 || row[0] !== '') rows.push(row);
      row = [];
      if (c === '\r' && text[i + 1] === '\n') i += 2; else i++;
      continue;
    }
    field += c; i++;
  }
  if (field !== '' || row.length > 0) { row.push(field); rows.push(row); }
  return rows;
}

function validate(row: Record<string, string>): DateEntry | null {
  const date = normalizeDate(row.date ?? '');
  if (!date) return null;
  if (Number.isNaN(new Date(date).getTime())) return null;
  const ville = (row.ville ?? '').trim();
  const lieu = (row.lieu ?? '').trim();
  if (!ville || !lieu) return null;
  const { url, note } = classifyReservation(row.lien_reservation ?? '');
  return {
    date,
    ville,
    lieu,
    heure: (row.heure ?? '').trim(),
    prix: (row.prix ?? '').trim(),
    reservation_url: url,
    reservation_note: note,
  };
}

export async function loadDates(): Promise<{ upcoming: DateEntry[]; past: DateEntry[] }> {
  // Vite (astro dev) injects via import.meta.env from .env file.
  // CI build (npm run build) gets it from the shell env via process.env.
  const url = import.meta.env.DATES_CSV_URL ?? process.env.DATES_CSV_URL;
  if (!url) throw new Error('DATES_CSV_URL not set');

  const res = await fetch(url);
  if (!res.ok) throw new Error(`CSV fetch failed: ${res.status} ${res.statusText}`);

  const text = await res.text();
  const rows = parseCsv(text);
  if (rows.length === 0) throw new Error('CSV is empty');

  const [header, ...dataRows] = rows;
  const fields = header.map(h => h.trim());

  const valid: DateEntry[] = [];
  for (const cells of dataRows) {
    const obj = Object.fromEntries(fields.map((k, i) => [k, cells[i] ?? '']));
    const entry = validate(obj);
    if (entry) valid.push(entry);
    else console.warn('[dates] skipped invalid row:', obj);
  }

  // Date du jour J = upcoming jusqu'à minuit inclus (decision verrouillée)
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const upcoming = valid
    .filter(d => new Date(d.date) >= today)
    .sort((a, b) => a.date.localeCompare(b.date));

  const past = valid
    .filter(d => new Date(d.date) < today)
    .sort((a, b) => b.date.localeCompare(a.date));

  return { upcoming, past };
}

export function formatDate(iso: string): string {
  const [y, m, d] = iso.split('-');
  return `${d}.${m}.${y}`;
}

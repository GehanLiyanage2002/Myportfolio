import type { Education, ExperienceItem } from '../types';

const MONTH_MAP: Record<string, number> = {
  jan: 1,
  january: 1,
  feb: 2,
  february: 2,
  mar: 3,
  march: 3,
  apr: 4,
  april: 4,
  may: 5,
  jun: 6,
  june: 6,
  jul: 7,
  july: 7,
  aug: 8,
  august: 8,
  sep: 9,
  sept: 9,
  september: 9,
  oct: 10,
  october: 10,
  nov: 11,
  november: 11,
  dec: 12,
  december: 12,
};

/**
 * Parses a date string like "Nov 2025", "2024", "2025-11", or "Present"
 * into a comparable numeric timestamp (YYYYMM) for reliable chronological sorting.
 */
export const parsePeriodDate = (raw: string, isEndDate = false): number => {
  const value = raw.trim().toLowerCase();
  if (!value) return 0;

  if (value.includes('present') || value.includes('current') || value.includes('now')) {
    return 999912;
  }

  // ISO format: YYYY-MM or YYYY-MM-DD
  const isoMatch = value.match(/^(\d{4})-(\d{1,2})/);
  if (isoMatch) {
    const year = Number(isoMatch[1]);
    const month = Number(isoMatch[2]);
    return year * 100 + month;
  }

  // Month Name + Year: "Nov 2025", "September 2024"
  const monthYearMatch = value.match(/([a-z]+)\s+(\d{4})/);
  if (monthYearMatch) {
    const month = MONTH_MAP[monthYearMatch[1]] ?? (isEndDate ? 12 : 1);
    const year = Number(monthYearMatch[2]);
    return year * 100 + month;
  }

  // Year only: "2024"
  const yearMatch = value.match(/(\d{4})/);
  if (yearMatch) {
    const year = Number(yearMatch[1]);
    return year * 100 + (isEndDate ? 12 : 1);
  }

  return 0;
};

export interface ParsedPeriodRange {
  start: number;
  end: number;
  isCurrent: boolean;
}

/**
 * Extracts start and end date numbers from either explicit startDate/endDate fields
 * or a human-readable period string like "Nov 2025 – Present" or "Dec 2024 – Oct 2025".
 */
export const parsePeriodRange = (
  period: string,
  startDate?: string,
  endDate?: string
): ParsedPeriodRange => {
  const parts = period.split(/\s*[–—-]\s*/).map((p) => p.trim()).filter(Boolean);

  const rawStart = startDate || parts[0] || '';
  const rawEnd = endDate || parts[1] || parts[0] || '';

  const start = parsePeriodDate(rawStart, false);
  const end = parsePeriodDate(rawEnd, true);
  const isCurrent = end === 999912 || /present|current/i.test(rawEnd);

  return { start, end, isCurrent };
};

/**
 * Orders leadership & experience roles chronologically by date (most recent start date first,
 * breaking ties with most recent / ongoing end date first).
 */
export const sortRolesByDate = (roles: ExperienceItem[]): ExperienceItem[] => {
  return [...roles].sort((a, b) => {
    const rangeA = parsePeriodRange(a.period, a.startDate, a.endDate);
    const rangeB = parsePeriodRange(b.period, b.startDate, b.endDate);

    if (rangeB.start !== rangeA.start) {
      return rangeB.start - rangeA.start;
    }
    return rangeB.end - rangeA.end;
  });
};

/**
 * Orders education entries chronologically (ongoing/most recent end date first, then start date).
 */
export const sortEducationByDate = (items: Education[]): Education[] => {
  return [...items].sort((a, b) => {
    const rangeA = parsePeriodRange(a.period, a.startDate, a.endDate);
    const rangeB = parsePeriodRange(b.period, b.startDate, b.endDate);

    if (rangeB.end !== rangeA.end) {
      return rangeB.end - rangeA.end;
    }
    return rangeB.start - rangeA.start;
  });
};

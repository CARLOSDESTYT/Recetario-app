/**
 * Formats a preparation duration in minutes into a readable label.
 * Converts to hours (and remaining minutes) when duration is 60 minutes or more.
 *
 * @param {number|string} minutes
 * @returns {string}
 */
export function formatDuration(minutes) {
  const parsed = Number.parseInt(String(minutes), 10);
  if (Number.isNaN(parsed) || parsed <= 0) {
    return '0 min';
  }

  if (parsed < 60) {
    return `${parsed} min`;
  }

  const hours = Math.floor(parsed / 60);
  const remainingMinutes = parsed % 60;

  if (remainingMinutes === 0) {
    return `${hours} h`;
  }

  return `${hours} h ${remainingMinutes} min`;
}

/**
 * Splits multiline text into clean non-empty items, stripping leading bullet characters.
 *
 * @param {string} text
 * @returns {string[]}
 */
export function parseMultilineItems(text) {
  if (typeof text !== 'string') {
    return [];
  }

  return text
    .split('\n')
    .map((line) => line.replace(/^[•\-*]\s*/, '').trim())
    .filter(Boolean);
}

/**
 * Strips any non-digit characters so time inputs only accept integer minutes.
 *
 * @param {string} value
 * @returns {string}
 */
export function sanitizeMinutesInput(value) {
  return String(value ?? '').replace(/[^0-9]/g, '');
}

/**
 * Normalizes a category name to sentence case (first letter uppercase, rest lowercase).
 *
 * @param {string} value
 * @returns {string}
 */
export function formatCategoryName(value) {
  const cleaned = String(value ?? '').trim().replace(/\s+/g, ' ');
  if (!cleaned) {
    return '';
  }

  return (
    cleaned.charAt(0).toLocaleUpperCase('es') +
    cleaned.slice(1).toLocaleLowerCase('es')
  );
}

/**
 * Normalizes text for accent- and case-insensitive search filtering.
 *
 * @param {string} value
 * @returns {string}
 */
export function normalizeSearchText(value) {
  return String(value ?? '')
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

import { CalculationResults } from '../types';

/**
 * Convert a "HH:MM" time string to total minutes since midnight.
 * @param timeStr - Time string in "HH:MM" format
 * @returns Total minutes
 */
export function toMinutes(timeStr: string): number {
  const [hours, minutes] = timeStr.split(':').map(Number);
  return hours * 60 + minutes;
}

/**
 * Format decimal hours into a human-readable "Xh Ym" string.
 * @param decimalHours - Hours as decimal (e.g., 7.5)
 * @returns Formatted string like "7h 30m" or "-1h 15m"
 */
export function formatHoursMinutes(decimalHours: number): string {
  const sign = decimalHours < 0 ? '-' : '';
  const absolute = Math.abs(decimalHours);
  const hours = Math.floor(absolute);
  const minutes = Math.round((absolute - hours) * 60);
  return `${sign}${hours}h ${minutes}m`;
}

/**
 * Convert a date from "DD.MM.YYYY" format to "YYYY-MM-DD" (HTML input format).
 * @param dateStr - Date in "DD.MM.YYYY" format
 * @returns Date in "YYYY-MM-DD" format
 */
export function toInputDate(dateStr: string): string {
  const [day, month, year] = dateStr.split('.');
  return `${year}-${month}-${day}`;
}

/**
 * Convert a date from "YYYY-MM-DD" (HTML input format) to "DD.MM.YYYY".
 * @param dateStr - Date in "YYYY-MM-DD" format
 * @returns Date in "DD.MM.YYYY" format
 */
export function fromInputDate(dateStr: string): string {
  const [year, month, day] = dateStr.split('-');
  return `${day}.${month}.${year}`;
}

/**
 * Get today's date in "DD.MM.YYYY" format.
 * @returns Today's date formatted as "DD.MM.YYYY"
 */
export function getTodayFormatted(): string {
  const d = new Date();
  const day = String(d.getDate()).padStart(2, '0');
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const year = d.getFullYear();
  return `${day}.${month}.${year}`;
}

/**
 * Calculate work time, automatic pause, and Gleitzeit.
 *
 * Pause rules (German labor law):
 * - After 4h 15m (255 min): +15 min pause
 * - After 6h 15m (375 min): +15 min pause
 * - After 9h 45m (585 min): +15 min pause
 *
 * @param startTime - Start time "HH:MM"
 * @param endTime - End time "HH:MM"
 * @param targetHours - Target work hours (Soll-Arbeitszeit)
 * @returns Calculation results
 */
export function calculateWorkTime(
  startTime: string,
  endTime: string,
  targetHours: number
): CalculationResults {
  let startMinutes = toMinutes(startTime);
  let endMinutes = toMinutes(endTime);

  // Handle overnight shifts
  if (endMinutes < startMinutes) {
    endMinutes += 1440;
  }

  const totalMinutes = endMinutes - startMinutes;

  // Calculate automatic pause based on total time
  let pause = 0;
  if (totalMinutes >= 255) pause += 15;
  if (totalMinutes >= 375) pause += 15;
  if (totalMinutes >= 585) pause += 15;

  const worked = (totalMinutes - pause) / 60;
  const gleit = worked - targetHours;

  return { pause, worked, gleit };
}

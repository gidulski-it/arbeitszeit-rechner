import { CalculationResults, PauseRule } from '../types';

// ... (existing code helpers)

export function toMinutes(timeStr: string): number {
  const [hours, minutes] = timeStr.split(':').map(Number);
  return hours * 60 + minutes;
}

export function formatHoursMinutes(decimalHours: number): string {
  const sign = decimalHours < 0 ? '-' : '';
  const absolute = Math.abs(decimalHours);
  const hours = Math.floor(absolute);
  const minutes = Math.round((absolute - hours) * 60);
  return `${sign}${hours}h ${minutes}m`;
}

export function toInputDate(dateStr: string): string {
  const [day, month, year] = dateStr.split('.');
  return `${year}-${month}-${day}`;
}

export function fromInputDate(dateStr: string): string {
  const [year, month, day] = dateStr.split('-');
  return `${day}.${month}.${year}`;
}

export function getTodayFormatted(): string {
  const d = new Date();
  const day = String(d.getDate()).padStart(2, '0');
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const year = d.getFullYear();
  return `${day}.${month}.${year}`;
}

/**
 * Calculate work time, automatic pause, and Gleitzeit based on custom rules.
 *
 * @param startTime - Start time "HH:MM"
 * @param endTime - End time "HH:MM"
 * @param targetHours - Target work hours (Soll-Arbeitszeit)
 * @param pauseRules - Custom pause rules
 * @returns Calculation results
 */
export function calculateWorkTime(
  startTime: string,
  endTime: string,
  targetHours: number,
  pauseRules: PauseRule[]
): CalculationResults {
  let startMinutes = toMinutes(startTime);
  let endMinutes = toMinutes(endTime);

  // Handle overnight shifts
  if (endMinutes < startMinutes) {
    endMinutes += 1440;
  }

  const totalMinutes = endMinutes - startMinutes;

  // Calculate automatic pause based on sorted rules (ascending by threshold)
  let pause = 0;
  const sortedRules = [...pauseRules].sort((a, b) => a.thresholdMinutes - b.thresholdMinutes);
  
  for (const rule of sortedRules) {
    if (totalMinutes >= rule.thresholdMinutes) {
      pause += rule.pauseMinutes;
    }
  }

  const worked = (totalMinutes - pause) / 60;
  const gleit = worked - targetHours;

  return { pause, worked, gleit };
}


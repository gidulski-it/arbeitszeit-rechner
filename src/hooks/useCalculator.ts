import { useState, useCallback, useMemo } from 'react';
import { calculateWorkTime, getTodayFormatted, fromInputDate } from '../utils/timeUtils';
import { useLocalStorage } from './useLocalStorage';
import { TimeEntry, CalculationResults } from '../types';

const STORAGE_KEY = 'time_entries';

/**
 * Custom hook encapsulating the work time calculator business logic.
 */
export function useCalculator() {
  // Input state
  const [startTime, setStartTime] = useState<string>('');
  const [endTime, setEndTime] = useState<string>('');
  const [targetHours, setTargetHours] = useState<number>(5);

  // Persisted history
  const [entries, setEntries] = useLocalStorage<TimeEntry[]>(STORAGE_KEY, []);

  // Derived calculation results (recomputed only when inputs change)
  const results = useMemo<CalculationResults>(() => {
    if (!startTime || !endTime) {
      return { pause: 0, worked: 0, gleit: 0 };
    }
    return calculateWorkTime(startTime, endTime, targetHours);
  }, [startTime, endTime, targetHours]);

  // Add a new entry to history
  const addEntry = useCallback((): boolean => {
    if (!startTime || !endTime) return false;

    const newEntry: TimeEntry = {
      date: getTodayFormatted(),
      start: startTime,
      end: endTime,
      pause: results.pause,
      worked: results.worked,
      gleit: results.gleit,
      target: targetHours,
    };

    setEntries((prev) => [...prev, newEntry]);
    return true;
  }, [startTime, endTime, targetHours, results, setEntries]);

  // Update the date of an entry by its index
  const updateEntryDate = useCallback((index: number, inputDateValue: string): void => {
    setEntries((prev) => {
      if (!prev[index]) return prev;
      const updated = [...prev];
      updated[index] = { ...updated[index], date: fromInputDate(inputDateValue) };
      return updated;
    });
  }, [setEntries]);

  // Delete an entry by its index
  const deleteEntry = useCallback((index: number): void => {
    setEntries((prev) => {
      if (!prev[index]) return prev;
      return prev.filter((_, i) => i !== index);
    });
  }, [setEntries]);

  // Reset all entries
  const resetAll = useCallback((): void => {
    setEntries([]);
  }, [setEntries]);

  // Total Gleitzeit across all entries
  const totalGleit = useMemo<number>(() => {
    return entries.reduce((sum, entry) => sum + entry.gleit, 0);
  }, [entries]);

  return {
    startTime,
    setStartTime,
    endTime,
    setEndTime,
    targetHours,
    setTargetHours,
    results,
    entries,
    totalGleit,
    addEntry,
    updateEntryDate,
    deleteEntry,
    resetAll,
  };
}

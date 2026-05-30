import { useState, useCallback, useMemo } from 'react';
import { calculateWorkTime, getTodayFormatted, fromInputDate } from '../utils/timeUtils';
import { useLocalStorage } from './useLocalStorage';
import { TimeEntry, CalculationResults, PauseRule } from '../types';

const STORAGE_KEY = 'time_entries';
const RULES_STORAGE_KEY = 'pause_rules';

const DEFAULT_RULES: PauseRule[] = [
  { id: '1', thresholdMinutes: 255, pauseMinutes: 15 }, // 4h 15m -> 15m
  { id: '2', thresholdMinutes: 375, pauseMinutes: 15 }, // 6h 15m -> +15m
  { id: '3', thresholdMinutes: 585, pauseMinutes: 15 }, // 9h 45m -> +15m
];

/**
 * Custom hook encapsulating the work time calculator business logic.
 */
export function useCalculator() {
  // Input state
  const [startTime, setStartTime] = useState<string>('');
  const [endTime, setEndTime] = useState<string>('');
  const [targetHours, setTargetHours] = useState<number>(5);

  // Persisted rules
  const [pauseRules, setPauseRules] = useLocalStorage<PauseRule[]>(RULES_STORAGE_KEY, DEFAULT_RULES);

  // Persisted history
  const [entries, setEntries] = useLocalStorage<TimeEntry[]>(STORAGE_KEY, []);

  // Derived calculation results (recomputed only when inputs change)
  const results = useMemo<CalculationResults>(() => {
    if (!startTime || !endTime) {
      return { pause: 0, worked: 0, gleit: 0 };
    }
    return calculateWorkTime(startTime, endTime, targetHours, pauseRules);
  }, [startTime, endTime, targetHours, pauseRules]);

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

  // Pause rule operations
  const addPauseRule = useCallback((rule: Omit<PauseRule, 'id'>) => {
    const newRule: PauseRule = {
      ...rule,
      id: Math.random().toString(36).substring(2, 9),
    };
    setPauseRules((prev) => [...prev, newRule].sort((a, b) => a.thresholdMinutes - b.thresholdMinutes));
  }, [setPauseRules]);

  const deletePauseRule = useCallback((id: string) => {
    setPauseRules((prev) => prev.filter((rule) => rule.id !== id));
  }, [setPauseRules]);

  const resetPauseRules = useCallback(() => {
    setPauseRules(DEFAULT_RULES);
  }, [setPauseRules]);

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
    
    // Pause rules state and actions
    pauseRules,
    addPauseRule,
    deletePauseRule,
    resetPauseRules,
  };
}

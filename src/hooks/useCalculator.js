import { useState, useCallback, useMemo } from 'react';
import { calculateWorkTime, getTodayFormatted, fromInputDate } from '../utils/timeUtils';
import { useLocalStorage } from './useLocalStorage';

const STORAGE_KEY = 'time_entries';

/**
 * Custom hook encapsulating the work time calculator business logic.
 *
 * Manages:
 * - Input state (start, end, target hours)
 * - Real-time calculation results
 * - CRUD operations for history entries (with localStorage persistence)
 *
 * @returns {Object} Calculator state and actions
 */
export function useCalculator() {
  // Input state
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [targetHours, setTargetHours] = useState(5);

  // Persisted history
  const [entries, setEntries] = useLocalStorage(STORAGE_KEY, []);

  // Derived calculation results (recomputed only when inputs change)
  const results = useMemo(() => {
    if (!startTime || !endTime) {
      return { pause: 0, worked: 0, gleit: 0 };
    }
    return calculateWorkTime(startTime, endTime, targetHours);
  }, [startTime, endTime, targetHours]);

  // Add a new entry to history
  const addEntry = useCallback(() => {
    if (!startTime || !endTime) return false;

    const newEntry = {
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
  const updateEntryDate = useCallback((index, inputDateValue) => {
    setEntries((prev) => {
      if (!prev[index]) return prev;
      const updated = [...prev];
      updated[index] = { ...updated[index], date: fromInputDate(inputDateValue) };
      return updated;
    });
  }, [setEntries]);

  // Delete an entry by its index
  const deleteEntry = useCallback((index) => {
    setEntries((prev) => {
      if (!prev[index]) return prev;
      return prev.filter((_, i) => i !== index);
    });
  }, [setEntries]);

  // Reset all entries
  const resetAll = useCallback(() => {
    setEntries([]);
  }, [setEntries]);

  // Total Gleitzeit across all entries
  const totalGleit = useMemo(() => {
    return entries.reduce((sum, entry) => sum + entry.gleit, 0);
  }, [entries]);

  return {
    // Input state
    startTime,
    setStartTime,
    endTime,
    setEndTime,
    targetHours,
    setTargetHours,

    // Calculation results
    results,

    // History
    entries,
    totalGleit,

    // Actions
    addEntry,
    updateEntryDate,
    deleteEntry,
    resetAll,
  };
}

import { useState, useCallback } from 'react';
import AppLayout from './components/Layout/AppLayout';
import Calculator from './components/Calculator/Calculator';
import HistoryPanel from './components/History/HistoryPanel';
import ConfirmDialog from './components/UI/ConfirmDialog';
import Toast from './components/UI/Toast';
import { useCalculator } from './hooks/useCalculator';
import { useToast } from './hooks/useToast';
import { exportAsTXT, exportAsCSV, printHistory } from './utils/exportUtils';
import { ConfirmState } from './types';

export default function App() {
  const {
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
    
    // Pause rules hooks elements
    pauseRules,
    addPauseRule,
    deletePauseRule,
    resetPauseRules,
  } = useCalculator();

  const { toasts, showToast } = useToast();

  // Dialog State
  const [confirmState, setConfirmState] = useState<ConfirmState>({
    isOpen: false,
    title: '',
    message: '',
    onConfirm: () => {},
  });

  const closeConfirm = useCallback((): void => {
    setConfirmState((prev) => ({ ...prev, isOpen: false }));
  }, []);

  const triggerConfirm = useCallback((title: string, message: string, onConfirm: () => void): void => {
    setConfirmState({
      isOpen: true,
      title,
      message,
      onConfirm: () => {
        onConfirm();
        closeConfirm();
      },
    });
  }, [closeConfirm]);

  const handleAddEntry = useCallback((): void => {
    const success = addEntry();
    if (success) {
      showToast('Записът е добавен успешно!', 'success');
      setStartTime('');
      setEndTime('');
    } else {
      showToast('Въведете валидно начало и край!', 'error');
    }
  }, [addEntry, showToast, setStartTime, setEndTime]);

  const handleDeleteEntry = useCallback((index: number): void => {
    triggerConfirm(
      'Изтриване на запис',
      'Сигурни ли сте, че искате да изтриете този запис?',
      () => {
        deleteEntry(index);
        showToast('Записът беше изтрит.', 'info');
      }
    );
  }, [deleteEntry, triggerConfirm, showToast]);

  const handleResetAll = useCallback((): void => {
    triggerConfirm(
      'Рестартиране',
      'Сигурни ли сте, че искате да изтриете цялата история? Това действие е необратимо.',
      () => {
        resetAll();
        showToast('Историята беше изчистена.', 'info');
      }
    );
  }, [resetAll, triggerConfirm, showToast]);

  const handlePrint = useCallback((): void => {
    printHistory(entries);
    showToast('Подготовка за принтиране...', 'info');
  }, [entries, showToast]);

  const handleExportTXT = useCallback((): void => {
    exportAsTXT(entries);
    showToast('Файлът се изтегля...', 'success');
  }, [entries, showToast]);

  const handleExportCSV = useCallback((): void => {
    exportAsCSV(entries);
    showToast('CSV файлът се изтегля...', 'success');
  }, [entries, showToast]);

  const handleResetPauseRules = useCallback((): void => {
    triggerConfirm(
      'Възстановяване на настройките',
      'Сигурни ли сте, че искате да възстановите стандартните правила за паузи?',
      () => {
        resetPauseRules();
        showToast('Стандартните правила бяха възстановени.', 'info');
      }
    );
  }, [resetPauseRules, triggerConfirm, showToast]);

  return (
    <AppLayout>
      <Calculator
        startTime={startTime}
        endTime={endTime}
        targetHours={targetHours}
        results={results}
        onStartChange={setStartTime}
        onEndChange={setEndTime}
        onTargetChange={setTargetHours}
        onAddEntry={handleAddEntry}
        
        pauseRules={pauseRules}
        onAddPauseRule={addPauseRule}
        onDeletePauseRule={deletePauseRule}
        onResetPauseRules={handleResetPauseRules}
      />

      <HistoryPanel
        entries={entries}
        totalGleit={totalGleit}
        onDateChange={updateEntryDate}
        onDelete={handleDeleteEntry}
        onPrint={handlePrint}
        onExportTXT={handleExportTXT}
        onExportCSV={handleExportCSV}
        onReset={handleResetAll}
      />

      <ConfirmDialog
        isOpen={confirmState.isOpen}
        title={confirmState.title}
        message={confirmState.message}
        onConfirm={confirmState.onConfirm}
        onCancel={closeConfirm}
      />

      <Toast toasts={toasts} />
    </AppLayout>
  );
}

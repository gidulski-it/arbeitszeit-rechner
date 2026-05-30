import { useState, useCallback } from 'react';
import AppLayout from './components/Layout/AppLayout';
import Calculator from './components/Calculator/Calculator';
import HistoryPanel from './components/History/HistoryPanel';
import ConfirmDialog from './components/UI/ConfirmDialog';
import Toast from './components/UI/Toast';
import { useCalculator } from './hooks/useCalculator';
import { useToast } from './hooks/useToast';
import { exportAsTXT, exportAsCSV, printHistory } from './utils/exportUtils';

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
  } = useCalculator();

  const { toasts, showToast } = useToast();

  // Dialog State
  const [confirmState, setConfirmState] = useState({
    isOpen: false,
    title: '',
    message: '',
    onConfirm: () => {},
  });

  const closeConfirm = useCallback(() => {
    setConfirmState((prev) => ({ ...prev, isOpen: false }));
  }, []);

  const triggerConfirm = useCallback((title, message, onConfirm) => {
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

  const handleAddEntry = useCallback(() => {
    const success = addEntry();
    if (success) {
      showToast('Записът е добавен успешно!', 'success');
      // Reset inputs after adding
      setStartTime('');
      setEndTime('');
    } else {
      showToast('Въведете валидно начало и край!', 'error');
    }
  }, [addEntry, showToast, setStartTime, setEndTime]);

  const handleDeleteEntry = useCallback((index) => {
    triggerConfirm(
      'Изтриване на запис',
      'Сигурни ли сте, че искате да изтриете този запис?',
      () => {
        deleteEntry(index);
        showToast('Записът беше изтрит.', 'info');
      }
    );
  }, [deleteEntry, triggerConfirm, showToast]);

  const handleResetAll = useCallback(() => {
    triggerConfirm(
      'Рестартиране',
      'Сигурни ли сте, че искате да изтриете цялата история? Това действие е необратимо.',
      () => {
        resetAll();
        showToast('Историята беше изчистена.', 'info');
      }
    );
  }, [resetAll, triggerConfirm, showToast]);

  const handlePrint = useCallback(() => {
    printHistory(entries);
    showToast('Подготовка за принтиране...', 'info');
  }, [entries, showToast]);

  const handleExportTXT = useCallback(() => {
    exportAsTXT(entries);
    showToast('Файлът се изтегля...', 'success');
  }, [entries, showToast]);

  const handleExportCSV = useCallback(() => {
    exportAsCSV(entries);
    showToast('CSV файлът се изтегля...', 'success');
  }, [entries, showToast]);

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

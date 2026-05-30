interface HistoryActionsProps {
  hasEntries: boolean;
  onPrint: () => void;
  onExportTXT: () => void;
  onExportCSV: () => void;
  onReset: () => void;
}

/**
 * History action buttons — Print, Export TXT, Export CSV, Reset.
 */
export default function HistoryActions({
  hasEntries,
  onPrint,
  onExportTXT,
  onExportCSV,
  onReset,
}: HistoryActionsProps) {
  if (!hasEntries) return null;

  return (
    <div className="history-actions">
      <button className="btn btn-secondary btn-sm" onClick={onPrint} id="btn-print">
        🖨 Принтирай
      </button>
      <button className="btn btn-secondary btn-sm" onClick={onExportTXT} id="btn-export-txt">
        📄 TXT
      </button>
      <button className="btn btn-secondary btn-sm" onClick={onExportCSV} id="btn-export-csv">
        📊 CSV
      </button>
      <div className="history-actions-spacer" />
      <button className="btn btn-danger btn-sm" onClick={onReset} id="btn-reset">
        🔄 Рестартиране
      </button>
    </div>
  );
}

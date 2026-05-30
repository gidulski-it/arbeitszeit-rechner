import { formatHoursMinutes } from '../../utils/timeUtils';
import HistoryItem from './HistoryItem';
import HistoryActions from './HistoryActions';
import { TimeEntry } from '../../types';

interface HistoryPanelProps {
  entries: TimeEntry[];
  totalGleit: number;
  onDateChange: (index: number, value: string) => void;
  onDelete: (index: number) => void;
  onPrint: () => void;
  onExportTXT: () => void;
  onExportCSV: () => void;
  onReset: () => void;
}

/**
 * History panel — displays all saved entries with totals and action buttons.
 */
export default function HistoryPanel({
  entries,
  totalGleit,
  onDateChange,
  onDelete,
  onPrint,
  onExportTXT,
  onExportCSV,
  onReset,
}: HistoryPanelProps) {
  const reversedEntries = [...entries].reverse();
  const totalClass = totalGleit > 0 ? 'positive' : totalGleit < 0 ? 'negative' : '';

  return (
    <div className="history-panel">
      <div className="card">
        <div className="card-body" style={{ paddingBottom: 0 }}>
          <div className="history-header">
            <h2 className="history-title">
              📋 История
              {entries.length > 0 && (
                <span className="history-count">{entries.length}</span>
              )}
            </h2>
          </div>
        </div>

        {entries.length === 0 ? (
          <div className="history-empty">
            <div className="history-empty-icon">📭</div>
            <div className="history-empty-text">Няма записи</div>
            <div className="history-empty-sub">
              Въведи начало и край на работния ден и добави запис
            </div>
          </div>
        ) : (
          <>
            <div className="history-scroll">
              {reversedEntries.map((entry, displayIndex) => {
                // Map reversed index back to original index
                const originalIndex = entries.length - 1 - displayIndex;
                return (
                  <HistoryItem
                    key={`${originalIndex}-${entry.date}`}
                    entry={entry}
                    index={originalIndex}
                    onDateChange={onDateChange}
                    onDelete={onDelete}
                  />
                );
              })}
            </div>

            <div className="history-total">
              <span className="history-total-label">Общо Gleitzeit</span>
              <span className={`history-total-value ${totalClass}`}>
                {formatHoursMinutes(totalGleit)}
                <span className="history-total-detail">
                  ({totalGleit.toFixed(2)} h)
                </span>
              </span>
            </div>
          </>
        )}

        <HistoryActions
          hasEntries={entries.length > 0}
          onPrint={onPrint}
          onExportTXT={onExportTXT}
          onExportCSV={onExportCSV}
          onReset={onReset}
        />
      </div>
    </div>
  );
}

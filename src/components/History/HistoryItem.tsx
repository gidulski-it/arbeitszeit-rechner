import { formatHoursMinutes, toInputDate } from '../../utils/timeUtils';
import { TimeEntry } from '../../types';

interface HistoryItemProps {
  entry: TimeEntry;
  index: number;
  onDateChange: (index: number, value: string) => void;
  onDelete: (index: number) => void;
}

/**
 * Individual history item displaying one work time entry.
 */
export default function HistoryItem({ entry, index, onDateChange, onDelete }: HistoryItemProps) {
  const gleitClass = entry.gleit > 0 ? 'positive' : entry.gleit < 0 ? 'negative' : '';

  return (
    <div className="history-item" style={{ animationDelay: `${index * 0.04}s` }}>
      <div className="history-item-header">
        <input
          type="date"
          className="history-item-date"
          value={toInputDate(entry.date)}
          onChange={(e) => onDateChange(index, e.target.value)}
          id={`entry-date-${index}`}
        />
        <button
          className="btn btn-danger btn-sm"
          onClick={() => onDelete(index)}
          id={`btn-delete-${index}`}
        >
          🗑 Изтрий
        </button>
      </div>

      <div className="history-item-details">
        <div className="history-item-detail">
          <span className="history-item-detail-label">Начало</span>
          <span className="history-item-detail-value">{entry.start}</span>
        </div>

        <div className="history-item-detail">
          <span className="history-item-detail-label">Край</span>
          <span className="history-item-detail-value">{entry.end}</span>
        </div>

        <div className="history-item-detail">
          <span className="history-item-detail-label">Пауза</span>
          <span className="history-item-detail-value">{entry.pause} min</span>
        </div>

        <div className="history-item-detail">
          <span className="history-item-detail-label">Изработено</span>
          <span className="history-item-detail-value">
            {formatHoursMinutes(entry.worked)}
            <span style={{ opacity: 0.5, fontSize: '0.75rem', marginLeft: '4px' }}>
              ({entry.worked.toFixed(2)}h)
            </span>
          </span>
        </div>

        <div className="history-item-detail">
          <span className="history-item-detail-label">Gleitzeit</span>
          <span className={`history-item-detail-value ${gleitClass}`} style={{
            color: entry.gleit > 0 ? 'var(--color-success)' : entry.gleit < 0 ? 'var(--color-danger)' : 'inherit'
          }}>
            {formatHoursMinutes(entry.gleit)}
            <span style={{ opacity: 0.5, fontSize: '0.75rem', marginLeft: '4px' }}>
              ({entry.gleit.toFixed(2)}h)
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}

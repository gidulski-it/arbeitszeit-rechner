import { formatHoursMinutes } from '../../utils/timeUtils';
import { CalculationResults } from '../../types';

interface ResultsPanelProps {
  results: CalculationResults;
  hasInput: boolean;
  onAddEntry: () => void;
}

/**
 * Results panel showing calculated pause, worked hours, and Gleitzeit.
 */
export default function ResultsPanel({ results, hasInput, onAddEntry }: ResultsPanelProps) {
  const { pause, worked, gleit } = results;

  const gleitClass = gleit > 0 ? 'positive' : gleit < 0 ? 'negative' : 'neutral';

  return (
    <div className="results-panel">
      <div className="results-row">
        <div>
          <div className="results-label">⏸ Пауза</div>
        </div>
        <div className="results-value">
          {pause} min
        </div>
      </div>

      <div className="results-row">
        <div>
          <div className="results-label">💼 Изработено</div>
          {hasInput && (
            <div className="results-sublabel">
              Нето работно време след приспадане на паузите
            </div>
          )}
        </div>
        <div className="results-value">
          {formatHoursMinutes(worked)}
          {hasInput && (
            <span className="results-value-detail">
              ({worked.toFixed(2)} h)
            </span>
          )}
        </div>
      </div>

      <div className="results-row">
        <div>
          <div className="results-label">📊 Плаващо време (Gleitzeit)</div>
          {hasInput && (
            <div className="results-sublabel">
              {gleit > 0 ? 'Преработено' : gleit < 0 ? 'Недоработено' : 'Точно по норма'}
            </div>
          )}
        </div>
        <div className={`results-value ${gleitClass}`}>
          {formatHoursMinutes(gleit)}
          {hasInput && (
            <span className="results-value-detail">
              ({gleit.toFixed(2)} h)
            </span>
          )}
        </div>
      </div>

      <button
        className="btn btn-primary btn-full btn-lg"
        onClick={onAddEntry}
        disabled={!hasInput}
        id="btn-add-entry"
        style={{ opacity: hasInput ? 1 : 0.5, cursor: hasInput ? 'pointer' : 'not-allowed' }}
      >
        ➕ Добави запис
      </button>
    </div>
  );
}

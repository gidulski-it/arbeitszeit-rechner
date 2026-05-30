import TimeInputGroup from './TimeInputGroup';
import ResultsPanel from './ResultsPanel';
import { CalculationResults } from '../../types';

interface CalculatorProps {
  startTime: string;
  endTime: string;
  targetHours: number;
  results: CalculationResults;
  onStartChange: (value: string) => void;
  onEndChange: (value: string) => void;
  onTargetChange: (value: number) => void;
  onAddEntry: () => void;
}

/**
 * Main calculator component.
 */
export default function Calculator({
  startTime,
  endTime,
  targetHours,
  results,
  onStartChange,
  onEndChange,
  onTargetChange,
  onAddEntry,
}: CalculatorProps) {
  const hasInput = Boolean(startTime && endTime);

  return (
    <div className="card" style={{ animation: 'slideUp 0.4s ease-out' }}>
      <div className="card-body">
        <div className="card-section-title">Въведи работно време</div>

        <TimeInputGroup
          startTime={startTime}
          endTime={endTime}
          targetHours={targetHours}
          onStartChange={onStartChange}
          onEndChange={onEndChange}
          onTargetChange={onTargetChange}
        />

        <ResultsPanel
          results={results}
          hasInput={hasInput}
          onAddEntry={onAddEntry}
        />
      </div>
    </div>
  );
}

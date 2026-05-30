import TimeInputGroup from './TimeInputGroup';
import ResultsPanel from './ResultsPanel';
import PauseRulesConfig from './PauseRulesConfig';
import { CalculationResults, PauseRule } from '../../types';

interface CalculatorProps {
  startTime: string;
  endTime: string;
  targetHours: number;
  results: CalculationResults;
  onStartChange: (value: string) => void;
  onEndChange: (value: string) => void;
  onTargetChange: (value: number) => void;
  onAddEntry: () => void;
  
  // Pause rules configuration props
  pauseRules: PauseRule[];
  onAddPauseRule: (rule: { thresholdMinutes: number; pauseMinutes: number }) => void;
  onDeletePauseRule: (id: string) => void;
  onResetPauseRules: () => void;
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
  
  pauseRules,
  onAddPauseRule,
  onDeletePauseRule,
  onResetPauseRules,
}: CalculatorProps) {
  const hasInput = Boolean(startTime && endTime);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)', animation: 'slideUp 0.4s ease-out' }}>
      <div className="card">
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

      <PauseRulesConfig
        rules={pauseRules}
        onAddRule={onAddPauseRule}
        onDeleteRule={onDeletePauseRule}
        onResetRules={onResetPauseRules}
      />
    </div>
  );
}

interface TimeInputGroupProps {
  startTime: string;
  endTime: string;
  targetHours: number;
  onStartChange: (value: string) => void;
  onEndChange: (value: string) => void;
  onTargetChange: (value: number) => void;
}

/**
 * Time input group — three fields: Start, End, Target hours.
 */
export default function TimeInputGroup({
  startTime,
  endTime,
  targetHours,
  onStartChange,
  onEndChange,
  onTargetChange,
}: TimeInputGroupProps) {
  return (
    <div className="input-grid">
      <div className="field">
        <label className="field-label" htmlFor="input-start">
          <span className="icon">🕐</span>
          Начало
        </label>
        <input
          type="time"
          id="input-start"
          className="field-input"
          value={startTime}
          onChange={(e) => onStartChange(e.target.value)}
        />
      </div>

      <div className="field">
        <label className="field-label" htmlFor="input-end">
          <span className="icon">🕕</span>
          Край
        </label>
        <input
          type="time"
          id="input-end"
          className="field-input"
          value={endTime}
          onChange={(e) => onEndChange(e.target.value)}
        />
      </div>

      <div className="field">
        <label className="field-label" htmlFor="input-target">
          <span className="icon">🎯</span>
          Норма (часове)
        </label>
        <input
          type="number"
          id="input-target"
          className="field-input"
          value={targetHours}
          step="0.1"
          min="0"
          max="24"
          onChange={(e) => onTargetChange(Number(e.target.value) || 0)}
        />
      </div>
    </div>
  );
}

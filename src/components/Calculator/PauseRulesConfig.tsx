import { useState } from 'react';
import { PauseRule } from '../../types';

interface PauseRulesConfigProps {
  rules: PauseRule[];
  onAddRule: (rule: { thresholdMinutes: number; pauseMinutes: number }) => void;
  onDeleteRule: (id: string) => void;
  onResetRules: () => void;
}

export default function PauseRulesConfig({
  rules,
  onAddRule,
  onDeleteRule,
  onResetRules,
}: PauseRulesConfigProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [thresholdHours, setThresholdHours] = useState('');
  const [thresholdMins, setThresholdMins] = useState('');
  const [pauseMinutes, setPauseMinutes] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const hours = Number(thresholdHours) || 0;
    const mins = Number(thresholdMins) || 0;
    const totalThreshold = hours * 60 + mins;
    const pause = Number(pauseMinutes) || 0;

    if (totalThreshold > 0 && pause > 0) {
      onAddRule({ thresholdMinutes: totalThreshold, pauseMinutes: pause });
      setThresholdHours('');
      setThresholdMins('');
      setPauseMinutes('');
    }
  };

  const formatRuleMinutes = (mins: number) => {
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    if (h === 0) return `${m}м`;
    if (m === 0) return `${h}ч`;
    return `${h}ч ${m}м`;
  };

  return (
    <div className="card" style={{ marginTop: 'var(--space-md)', border: '1px solid var(--color-border)' }}>
      <div className="card-body" style={{ padding: 'var(--space-md)' }}>
        <button
          className="btn btn-ghost btn-full"
          onClick={() => setIsOpen(!isOpen)}
          style={{ justifyContent: 'space-between', display: 'flex', width: '100%', border: 'none', background: 'transparent' }}
          id="btn-toggle-pause-config"
        >
          <span style={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
            ⚙️ Настройки за автоматични паузи
          </span>
          <span>{isOpen ? '▲' : '▼'}</span>
        </button>

        {isOpen && (
          <div style={{ marginTop: 'var(--space-md)', animation: 'slideDown 0.25s ease-out' }}>
            <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)', marginBottom: 'var(--space-md)' }}>
              Конфигурирайте колко минути пауза да се начисляват автоматично след определено време на работен ден.
            </p>

            {/* List of rules */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-xs)', marginBottom: 'var(--space-md)' }}>
              {rules.map((rule) => (
                <div
                  key={rule.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '8px 12px',
                    background: 'var(--color-bg-tertiary)',
                    borderRadius: 'var(--radius-sm)',
                    fontSize: 'var(--font-size-sm)',
                  }}
                >
                  <span>
                    След <strong>{formatRuleMinutes(rule.thresholdMinutes)}</strong> общо време ➔ <strong>+{rule.pauseMinutes} мин</strong> пауза
                  </span>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => onDeleteRule(rule.id)}
                    style={{ padding: '4px 8px' }}
                  >
                    Изтрий
                  </button>
                </div>
              ))}
              {rules.length === 0 && (
                <div style={{ textAlign: 'center', padding: 'var(--space-md)', color: 'var(--color-text-tertiary)', fontSize: 'var(--font-size-xs)' }}>
                  Няма активни правила. Няма да се начисляват паузи.
                </div>
              )}
            </div>

            {/* Form to add a new rule */}
            <form onSubmit={handleSubmit} style={{ borderTop: '1px solid var(--color-border)', paddingTop: 'var(--space-md)' }}>
              <div className="card-section-title" style={{ fontSize: 'var(--font-size-xs)', marginBottom: 'var(--space-sm)' }}>
                Добави ново правило
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 'var(--space-sm)', alignItems: 'end' }}>
                <div className="field">
                  <label className="field-label" style={{ fontSize: 'var(--font-size-xs)' }}>След (Часа)</label>
                  <input
                    type="number"
                    className="field-input"
                    placeholder="Часа"
                    value={thresholdHours}
                    onChange={(e) => setThresholdHours(e.target.value)}
                    min="0"
                    max="24"
                    style={{ padding: '8px 10px', fontSize: 'var(--font-size-sm)' }}
                  />
                </div>
                <div className="field">
                  <label className="field-label" style={{ fontSize: 'var(--font-size-xs)' }}>(Минути)</label>
                  <input
                    type="number"
                    className="field-input"
                    placeholder="Минути"
                    value={thresholdMins}
                    onChange={(e) => setThresholdMins(e.target.value)}
                    min="0"
                    max="59"
                    style={{ padding: '8px 10px', fontSize: 'var(--font-size-sm)' }}
                  />
                </div>
                <div className="field">
                  <label className="field-label" style={{ fontSize: 'var(--font-size-xs)' }}>Добави пауза</label>
                  <input
                    type="number"
                    className="field-input"
                    placeholder="Минути"
                    value={pauseMinutes}
                    onChange={(e) => setPauseMinutes(e.target.value)}
                    min="1"
                    required
                    style={{ padding: '8px 10px', fontSize: 'var(--font-size-sm)' }}
                  />
                </div>
              </div>
              
              <div style={{ display: 'flex', gap: 'var(--space-sm)', marginTop: 'var(--space-md)' }}>
                <button type="submit" className="btn btn-primary btn-sm" style={{ flex: 1 }}>
                  ➕ Добави правило
                </button>
                <button type="button" className="btn btn-ghost btn-sm" onClick={onResetRules}>
                  🔄 По подразбиране
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

interface ProgressBarProps {
  value: number;
  max?: number;
  label: string;
  /** Texto visible junto a la barra (por ejemplo, "3 de 8"). */
  valueText?: string;
  tone?: 'primary' | 'green' | 'orange';
}

export function ProgressBar({ value, max = 100, label, valueText, tone = 'primary' }: ProgressBarProps) {
  const percent = max === 0 ? 0 : Math.max(0, Math.min(100, Math.round((value / max) * 100)));
  return (
    <div className="progress">
      <div className="progress-head">
        <span>{label}</span>
        <span className="progress-value">{valueText ?? `${percent}%`}</span>
      </div>
      <div
        className="progress-track"
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={value}
        aria-valuetext={valueText ?? `${percent}%`}
      >
        <div className={`progress-fill tone-fill-${tone}`} style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}

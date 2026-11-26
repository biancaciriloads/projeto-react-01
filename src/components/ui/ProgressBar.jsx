export default function ProgressBar({ label, value, max, id }) {
  const percentage = max > 0 ? Math.min(100, Math.max(0, (value / max) * 100)) : 0;

  return (
    <div className="progress-group">
      <div className="progress-caption">
        <span id={`${id}-label`}>{label}</span>
        <span>{Math.round(percentage)}%</span>
      </div>
      <div
        className="progress-track"
        role="progressbar"
        aria-labelledby={`${id}-label`}
        aria-valuemin="0"
        aria-valuemax={max}
        aria-valuenow={value}
      >
        <div className="progress-fill" style={{ width: `${percentage}%` }} />
      </div>
    </div>
  );
}

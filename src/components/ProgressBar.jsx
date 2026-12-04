export default function ProgressBar({ current, total }) {
  const percent = Math.round((current / total) * 100);

  return (
    <div className="quiz-progress-wrap">
      <div className="quiz-progress-meta">
        <span>
          Question <span className="quiz-progress-step">{String(current).padStart(2, '0')}</span> of{' '}
          {String(total).padStart(2, '0')}
        </span>
        <span>{percent}%</span>
      </div>
      <div
        className="quiz-progress-track"
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`Quiz progress: ${percent}%`}
      >
        <div className="quiz-progress-fill" style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}


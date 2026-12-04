import { ATTRIBUTE_KEYS, ATTRIBUTE_LABELS } from '../data/characters.js';

export default function CardStats({ attributes }) {
  return (
    <div className="card-stats-grid" aria-label="Character Attribute Statistics">
      {ATTRIBUTE_KEYS.map((key) => {
        const value = attributes[key] ?? 50;
        return (
          <div key={key} className="card-stat-item">
            <div className="card-stat-top">
              <span>{ATTRIBUTE_LABELS[key]}</span>
              <span>{value}</span>
            </div>
            <div className="card-stat-bar">
              <div className="card-stat-fill" style={{ width: `${value}%` }} />
            </div>
          </div>
        );
      })}
    </div>
  );
}


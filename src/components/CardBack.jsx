import CardStats from './CardStats.jsx';

export default function CardBack({ character, explanation }) {
  return (
    <div className="card-face card-face-back">
      <div className="card-face-inner card-back-inner">
        <div className="card-metallic-rim" aria-hidden="true" />
        <div className="card-holo-overlay" aria-hidden="true" />

        <div className="card-back-header">
          <h3 className="card-back-name">{character.name}</h3>
          <span className="card-number">#{character.number}</span>
        </div>

        <div className="card-back-scroll">
          <div>
            <p className="card-back-section-label">Personality Match</p>
            <p className="card-back-copy">{explanation}</p>
          </div>

          <div>
            <p className="card-back-section-label">Profile</p>
            <p className="card-back-copy">{character.description}</p>
          </div>

          <div>
            <p className="card-back-section-label">Origin Essence</p>
            <p className="card-back-copy">{character.biography}</p>
          </div>

          <div>
            <p className="card-back-section-label">Strengths</p>
            <div className="card-tags-row">
              {character.strengths.map((item) => (
                <span key={item} className="card-tag-pill">
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div>
            <p className="card-back-section-label">Abilities</p>
            <div className="card-tags-row">
              {character.abilities.map((item) => (
                <span key={item} className="card-tag-pill">
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div>
            <p className="card-back-section-label">Attributes</p>
            <CardStats attributes={character.attributes} />
          </div>
        </div>

        <p className="card-back-tagline">“{character.tagline}”</p>
      </div>
    </div>
  );
}


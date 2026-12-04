import CharacterImage from './CharacterImage.jsx';

export default function CardFront({ character, similarity }) {
  return (
    <div className="card-face card-face-front">
      <div className="card-face-inner">
        <div className="card-metallic-rim" aria-hidden="true" />
        <div className="card-holo-overlay" aria-hidden="true" />

        <div className="card-front-top">
          <span className="card-number">NO. {character.number} / 30</span>
          <span className="card-rarity-badge">{character.rarity}</span>
        </div>

        <div className="card-artwork-box">
          <CharacterImage
            src={character.artwork}
            alt={`${character.name} collectible card artwork`}
            className="card-artwork-img"
            accentColor={character.accentColor}
            name={character.name}
          />
          <span className="card-symbol-badge" aria-hidden="true">
            {character.symbol}
          </span>
        </div>

        <div className="card-front-footer">
          <div>
            <h2 className="card-char-name">{character.name}</h2>
            <p className="card-char-title">{character.title}</p>
          </div>

          <div className="card-match-box">
            <div className="card-match-value">{similarity}%</div>
            <div className="card-match-label">Match</div>
          </div>
        </div>
      </div>
    </div>
  );
}


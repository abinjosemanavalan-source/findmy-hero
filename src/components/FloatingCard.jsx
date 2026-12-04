import { RotateCw } from 'lucide-react';
import CardFront from './CardFront.jsx';
import CardBack from './CardBack.jsx';

export default function FloatingCard({
  cardRef,
  character,
  similarity,
  explanation,
  dragState,
}) {
  const { rotation, glare, isDragging, isFlipped, flipCard, handlers } = dragState;

  return (
    <div className="card-stage-wrapper">
      <div
        className="card-perspective"
        style={{
          '--card-accent': character.accentColor,
          '--glare-x': `${glare.x}%`,
          '--glare-y': `${glare.y}%`,
        }}
        {...handlers}
      >
        <div className="card-idle-float">
          <div
            ref={cardRef}
            className={`card-3d-body ${isDragging ? 'is-dragging' : ''}`}
            style={{
              transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
            }}
          >
            <CardFront character={character} similarity={similarity} />
            <CardBack character={character} explanation={explanation} />
          </div>
        </div>
      </div>

      <div className="card-hint-row">
        <span className="card-drag-hint">Drag to Explore</span>
        <button
          type="button"
          className="btn-luxury-secondary"
          onClick={flipCard}
          aria-label={isFlipped ? 'Show card front' : 'Show card back'}
        >
          <RotateCw size={14} aria-hidden="true" />
          <span>{isFlipped ? 'View Front' : 'Flip Card'}</span>
        </button>
      </div>
    </div>
  );
}


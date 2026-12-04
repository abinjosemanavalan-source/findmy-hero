import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import CharacterImage from './CharacterImage.jsx';

export default function CharacterReveal({ result, onContinue }) {
  const { character, similarity } = result;

  return (
    <section
      className="reveal-section"
      aria-label="Character Reveal"
      style={{ '--card-accent': character.accentColor }}
    >
      <motion.div
        className="reveal-card-stage"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="reveal-kicker">Your Hero Has Been Found.</p>

        <h1 className="reveal-name">{character.name}</h1>
        <p className="reveal-title-sub">{character.title}</p>

        <motion.div
          className="reveal-portrait-frame"
          initial={{ scale: 0.92, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.15, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="reveal-portrait-inner">
            <CharacterImage
              src={character.artwork}
              alt={`${character.name} stylized portrait`}
              className="card-artwork-img"
              accentColor={character.accentColor}
              name={character.name}
            />
          </div>
        </motion.div>

        <div className="reveal-match-pill">
          <Sparkles size={14} aria-hidden="true" />
          <span>{similarity}% Personality Match</span>
        </div>

        <button
          type="button"
          className="btn-luxury-primary"
          onClick={onContinue}
        >
          <span>Inspect 3D Collectible Card</span>
        </button>
      </motion.div>
    </section>
  );
}


import AudioControls from './AudioControls.jsx';

export default function Navbar({ isMuted, onToggleAudio, onGoHome, showRestart }) {
  return (
    <header className="mv-navbar">
      <button
        type="button"
        className="mv-wordmark"
        onClick={onGoHome}
        aria-label="MULTIVERSE Home"
      >
        <span className="mv-wordmark-mark" aria-hidden="true" />
        <span>MULTIVERSE</span>
      </button>

      <div className="mv-nav-actions">
        {showRestart && (
          <button
            type="button"
            className="btn-luxury-secondary"
            onClick={onGoHome}
          >
            Start Over
          </button>
        )}
        <AudioControls isMuted={isMuted} onToggle={onToggleAudio} />
      </div>
    </header>
  );
}


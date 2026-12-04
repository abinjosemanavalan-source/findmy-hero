import { Volume2, VolumeX } from 'lucide-react';

export default function AudioControls({ isMuted, onToggle }) {
  return (
    <button
      type="button"
      className={`audio-toggle ${!isMuted ? 'is-active' : ''}`}
      onClick={onToggle}
      aria-label={isMuted ? 'Unmute sound' : 'Mute sound'}
      aria-pressed={!isMuted}
    >
      {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
      <span>{isMuted ? 'Sound Off' : 'Sound On'}</span>
    </button>
  );
}


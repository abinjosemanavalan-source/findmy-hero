import { useEffect, useState } from 'react';

function fallbackAlt(name) {
  return name ? `${name} artwork` : 'Character artwork';
}

/**
 * Reusable lazy-loading character artwork with graceful fallback.
 * If the image fails to load (404, decode error, CORS), renders an
 * original gradient + silhouette placeholder drawn in DOM/SVG instead
 * of a broken-image icon — and it works inside html-to-image exports.
 */
export default function CharacterImage({ src, alt, className, accentColor = '#398BFF', name = '' }) {
  const [status, setStatus] = useState('loading'); // loading | ok | failed

  useEffect(() => {
    setStatus('loading');
  }, [src]);

  if (!src || status === 'failed') {
    return <ImageFallback name={name} accent={accentColor} className={className} />;
  }

  return (
    <img
      src={src}
      alt={alt}
      className={`${className ?? ''} ${status === 'loading' ? 'character-img-loading' : ''}`}
      loading="lazy"
      decoding="async"
      draggable={false}
      onLoad={() => setStatus('ok')}
      onError={() => setStatus('failed')}
      data-status={status}
    />
  );
}

/**
 * Pure-SVG fallback: gradient background, neutral head-and-shoulders
 * silhouette, soft glow. No text (name is rendered by the card chrome).
 */
function ImageFallback({ name, accent, className }) {
  const gid = `cfb-${(name || 'x').replace(/[^a-z0-9]/gi, '')}`;
  return (
    <svg
      className={className}
      viewBox="0 0 400 600"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label={fallbackAlt(name)}
    >
      <defs>
        <radialGradient id={`${gid}-bg`} cx="50%" cy="32%" r="78%">
          <stop offset="0%" stopColor={accent} stopOpacity="0.5" />
          <stop offset="100%" stopColor="#0A0B10" />
        </radialGradient>
        <radialGradient id={`${gid}-glow`} cx="50%" cy="34%" r="45%">
          <stop offset="0%" stopColor={accent} stopOpacity="0.55" />
          <stop offset="100%" stopColor={accent} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${gid}-sil`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F5F5F7" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#0A0B10" stopOpacity="0.96" />
        </linearGradient>
      </defs>
      <rect width="400" height="600" fill={`url(#${gid}-bg)`} />
      <circle cx="200" cy="205" r="150" fill={`url(#${gid}-glow)`} />
      <circle cx="200" cy="205" r="128" fill="none" stroke={accent} strokeOpacity="0.35" strokeWidth="1.5" />
      <path
        d="M200 118 C233 118 258 146 258 182 C258 208 246 229 229 240 L272 268 C300 288 315 322 318 395 L324 470 L76 470 L82 395 C85 322 100 288 128 268 L171 240 C154 229 142 208 142 182 C142 146 167 118 200 118 Z"
        fill={`url(#${gid}-sil)`}
        stroke={accent}
        strokeOpacity="0.4"
        strokeWidth="1.5"
      />
    </svg>
  );
}



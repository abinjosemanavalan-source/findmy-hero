import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';

export default function Analysis({ onComplete, reducedMotion, isMobile }) {
  const [progress, setProgress] = useState(0);

  const particles = useMemo(() => {
    const count = reducedMotion ? 0 : isMobile ? 10 : 22;
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: `${(i * 37 + 11) % 94 + 3}%`,
      top: `${(i * 53 + 17) % 86 + 7}%`,
      delay: `${(i % 7) * 0.45}s`,
    }));
  }, [isMobile, reducedMotion]);

  useEffect(() => {
    const duration = reducedMotion ? 600 : 2100;
    const start = performance.now();
    let frameId = null;

    const tick = (now) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        frameId = requestAnimationFrame(tick);
      } else {
        setTimeout(onComplete, 260);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => {
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, [onComplete, reducedMotion]);

  const statusText =
    progress < 35
      ? 'Mapping core personality attributes...'
      : progress < 72
        ? 'Comparing against 30 multiverse profiles...'
        : 'Synthesizing resonance signature...';

  return (
    <section className="reveal-section" aria-label="Analyzing Personality">
      <div className="reveal-particles" aria-hidden="true">
        {particles.map((p) => (
          <span
            key={p.id}
            className="reveal-particle"
            style={{ left: p.left, top: p.top, animationDelay: p.delay }}
          />
        ))}
      </div>

      <motion.div
        className="analysis-stage"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="scanner-core">
          <div className="scanner-ring scanner-ring-outer" aria-hidden="true" />
          <div className="scanner-ring scanner-ring-inner" aria-hidden="true" />
          <div className="scanner-silhouette">
            <span className="scanner-percentage">{progress}%</span>
            <span className="scanner-sub">Syncing</span>
          </div>
        </div>

        <h2 className="analysis-title">Analyzing Your Personality</h2>
        <p className="analysis-status">{statusText}</p>
      </motion.div>
    </section>
  );
}


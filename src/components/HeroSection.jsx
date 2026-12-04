import { lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const PortalScene = lazy(() => import('./PortalScene.jsx'));

export default function HeroSection({
  onStart,
  isTransitioning,
  sceneConfig,
}) {
  return (
    <section className="landing-section" aria-label="Multiverse Entrance">
      <Suspense fallback={<div className="portal-fallback" aria-hidden="true"><div className="portal-fallback-ring" /></div>}>
        <PortalScene
          supportsWebGL={sceneConfig.supportsWebGL}
          reducedMotion={sceneConfig.reducedMotion}
          particleCount={sceneConfig.particleCount}
          isTransitioning={isTransitioning}
        />
      </Suspense>

      <motion.div
        className="hero-content"
        initial={{ opacity: 0, y: 18 }}
        animate={{
          opacity: isTransitioning ? 0 : 1,
          y: isTransitioning ? -12 : 0,
          scale: isTransitioning ? 0.96 : 1,
        }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="hero-eyebrow">
          <span className="hero-eyebrow-dot" aria-hidden="true" />
          <span>Your Personality. Your Universe.</span>
        </div>

        <h1 className="hero-headline">
          Every Hero Has
          <span className="hero-headline-accent">A Story.</span>
        </h1>

        <p className="hero-subtitle">Discover the character within you.</p>

        <div className="hero-cta-wrap">
          <button
            type="button"
            className="btn-luxury-primary"
            onClick={onStart}
            disabled={isTransitioning}
          >
            <span>Find Your Hero</span>
            <ArrowRight size={17} aria-hidden="true" />
          </button>

          <div className="hero-meta-row" aria-label="Experience highlights">
            <span>Adaptive Quiz</span>
            <span className="hero-meta-divider" aria-hidden="true" />
            <span>30 Characters</span>
            <span className="hero-meta-divider" aria-hidden="true" />
            <span>3D Collectible Card</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}


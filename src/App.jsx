import { useCallback, useRef, useState } from 'react';
import { ENVIRONMENT_THEMES } from './data/characters.js';
import { calculatePersonalityProfile } from './engine/personalityEngine.js';
import { matchCharacter } from './engine/matchingEngine.js';
import { useResponsiveScene } from './hooks/useResponsiveScene.js';
import { useAudio } from './hooks/useAudio.js';
import { useCardDrag } from './hooks/useCardDrag.js';
import { downloadCardAsPng } from './utils/cardExport.js';
import { copyResultText, shareResult } from './utils/shareResult.js';
import Navbar from './components/Navbar.jsx';
import HeroSection from './components/HeroSection.jsx';
import QuizEngine from './components/QuizEngine.jsx';
import Analysis from './components/Analysis.jsx';
import CharacterReveal from './components/CharacterReveal.jsx';
import FloatingCard from './components/FloatingCard.jsx';
import ResultActions from './components/ResultActions.jsx';

export default function App() {
  const [stage, setStage] = useState('landing'); // landing | quiz | analysis | reveal | card
  const [isPortalTransitioning, setIsPortalTransitioning] = useState(false);
  const [result, setResult] = useState(null);
  const [isExporting, setIsExporting] = useState(false);
  const [feedback, setFeedback] = useState('');

  const cardRef = useRef(null);
  const sceneConfig = useResponsiveScene();
  const audio = useAudio();
  const dragState = useCardDrag({ onFlipSound: audio.playFlip });

  const showFeedback = useCallback((msg) => {
    setFeedback(msg);
    setTimeout(() => setFeedback(''), 3200);
  }, []);

  const handleStartQuiz = useCallback(() => {
    audio.playClick();
    setIsPortalTransitioning(true);
    const delay = sceneConfig.reducedMotion ? 200 : 850;
    setTimeout(() => {
      setIsPortalTransitioning(false);
      setStage('quiz');
    }, delay);
  }, [audio, sceneConfig.reducedMotion]);

  const handleQuizComplete = useCallback((answers) => {
    const profile = calculatePersonalityProfile(answers);
    const matched = matchCharacter(profile);
    setResult(matched);
    setStage('analysis');
  }, []);

  const handleAnalysisComplete = useCallback(() => {
    audio.playReveal();
    setStage('reveal');
  }, [audio]);

  const handleEnterCardStage = useCallback(() => {
    audio.playClick();
    setStage('card');
  }, [audio]);

  const handleRetake = useCallback(() => {
    audio.playClick();
    setResult(null);
    setFeedback('');
    dragState.setFace('front');
    setStage('quiz');
  }, [audio, dragState]);

  const handleGoHome = useCallback(() => {
    audio.playClick();
    setIsPortalTransitioning(false);
    setResult(null);
    setFeedback('');
    dragState.setFace('front');
    setStage('landing');
  }, [audio, dragState]);

  const handleDownload = useCallback(async () => {
    if (!result) return;
    audio.playClick();
    setIsExporting(true);
    try {
      await downloadCardAsPng(
        cardRef.current,
        result.character.name,
        dragState.isFlipped
      );
      showFeedback('Collectible card PNG saved.');
    } catch {
      showFeedback('Unable to export PNG in this browser.');
    } finally {
      setIsExporting(false);
    }
  }, [audio, dragState.isFlipped, result, showFeedback]);

  const handleShare = useCallback(async () => {
    if (!result) return;
    audio.playClick();
    try {
      const outcome = await shareResult(result.character, result.similarity);
      showFeedback(
        outcome === 'shared'
          ? 'Result shared!'
          : 'Share unavailable — result copied to clipboard.'
      );
    } catch {
      showFeedback('Share cancelled.');
    }
  }, [audio, result, showFeedback]);

  const handleCopy = useCallback(async () => {
    if (!result) return;
    audio.playClick();
    try {
      await copyResultText(result.character, result.similarity);
      showFeedback('Result copied to clipboard.');
    } catch {
      showFeedback('Could not copy to clipboard.');
    }
  }, [audio, result, showFeedback]);

  const envTheme = result
    ? ENVIRONMENT_THEMES[result.character.environmentTheme] ||
      ENVIRONMENT_THEMES.cosmic
    : null;

  return (
    <div className="app-shell">
      <Navbar
        isMuted={audio.isMuted}
        onToggleAudio={audio.toggleMute}
        onGoHome={handleGoHome}
        showRestart={stage !== 'landing'}
      />

      <main className="app-stage">
        {stage === 'landing' && (
          <HeroSection
            onStart={handleStartQuiz}
            isTransitioning={isPortalTransitioning}
            sceneConfig={sceneConfig}
          />
        )}

        {stage === 'quiz' && (
          <QuizEngine
            onComplete={handleQuizComplete}
            onSelectSound={audio.playQuizSelect}
            onClickSound={audio.playClick}
          />
        )}

        {stage === 'analysis' && (
          <Analysis
            onComplete={handleAnalysisComplete}
            reducedMotion={sceneConfig.reducedMotion}
            isMobile={sceneConfig.isMobile}
          />
        )}

        {stage === 'reveal' && result && (
          <CharacterReveal
            result={result}
            onContinue={handleEnterCardStage}
          />
        )}

        {stage === 'card' && result && (
          <section className="result-section" aria-label="Collectible Character Card">
            <div
              className="character-environment"
              aria-hidden="true"
              style={{ background: envTheme.gradient }}
            >
              <div
                className="character-environment-glow"
                style={{
                  background: `radial-gradient(circle at 50% 45%, ${envTheme.glow}22, transparent 60%)`,
                }}
              />
              <img
                src={result.character.environment}
                alt=""
                className="character-environment-art"
                loading="eager"
                onError={(e) => { e.currentTarget.style.display = 'none'; }}
              />
            </div>

            <div className="result-layout">
              <div className="result-header">
                <p className="result-eyebrow">{envTheme.label}</p>
                <h1 className="result-heading">
                  {result.character.name} — {result.similarity}% Match
                </h1>
              </div>

              <FloatingCard
                cardRef={cardRef}
                character={result.character}
                similarity={result.similarity}
                explanation={result.explanation}
                dragState={dragState}
              />

              <ResultActions
                onDownload={handleDownload}
                onShare={handleShare}
                onCopy={handleCopy}
                onRetake={handleRetake}
                onToggleFace={dragState.flipCard}
                isFlipped={dragState.isFlipped}
                isExporting={isExporting}
                feedback={feedback}
              />
            </div>
          </section>
        )}
      </main>

      <footer className="app-footer">
        Unofficial fan project, not affiliated with or endorsed by Marvel or Disney.
      </footer>
    </div>
  );
}

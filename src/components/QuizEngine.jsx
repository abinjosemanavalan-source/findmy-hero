import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { QUESTIONS } from '../data/questions.js';
import { FIRST_QUESTION_ID } from '../data/questionBranches.js';
import {
  getNextQuestionId,
  SESSION_QUESTION_COUNT,
} from '../engine/adaptiveEngine.js';
import ProgressBar from './ProgressBar.jsx';
import AdaptiveQuestion from './AdaptiveQuestion.jsx';

export default function QuizEngine({ onComplete, onSelectSound, onClickSound }) {
  // Each entry: { questionId, selectedIndex }
  const [history, setHistory] = useState([
    { questionId: FIRST_QUESTION_ID, selectedIndex: null },
  ]);
  const [stepIndex, setStepIndex] = useState(0);

  const currentEntry = history[stepIndex];
  const currentQuestion = QUESTIONS[currentEntry.questionId];
  const selectedIndex = currentEntry.selectedIndex;
  const isLastStep = stepIndex === SESSION_QUESTION_COUNT - 1;

  const handleSelectOption = (optionIndex) => {
    onSelectSound?.();
    setHistory((prev) => {
      const updated = prev.slice(0, stepIndex + 1);
      updated[stepIndex] = { ...updated[stepIndex], selectedIndex: optionIndex };
      return updated;
    });
  };

  const handleNext = () => {
    if (selectedIndex === null) return;
    onClickSound?.();

    if (isLastStep) {
      const chosenAnswers = history.map(
        (entry) => QUESTIONS[entry.questionId].options[entry.selectedIndex]
      );
      onComplete(chosenAnswers);
      return;
    }

    // Reuse existing next step if already computed and valid
    if (history[stepIndex + 1]) {
      setStepIndex(stepIndex + 1);
      return;
    }

    const visitedIds = history.map((entry) => entry.questionId);
    const nextId = getNextQuestionId(
      currentEntry.questionId,
      selectedIndex,
      visitedIds,
      stepIndex
    );

    if (!nextId) {
      const chosenAnswers = history.map(
        (entry) => QUESTIONS[entry.questionId].options[entry.selectedIndex]
      );
      onComplete(chosenAnswers);
      return;
    }

    setHistory((prev) => [...prev, { questionId: nextId, selectedIndex: null }]);
    setStepIndex(stepIndex + 1);
  };

  const handlePrevious = () => {
    if (stepIndex === 0) return;
    onClickSound?.();
    setStepIndex(stepIndex - 1);
  };

  return (
    <section className="quiz-section" aria-label="Adaptive Personality Quiz">
      <div className="quiz-container">
        <ProgressBar current={stepIndex + 1} total={SESSION_QUESTION_COUNT} />

        <AdaptiveQuestion
          question={currentQuestion}
          selectedIndex={selectedIndex}
          onSelect={handleSelectOption}
        />

        <div className="quiz-nav-row">
          <button
            type="button"
            className="btn-luxury-secondary"
            onClick={handlePrevious}
            disabled={stepIndex === 0}
          >
            <ArrowLeft size={15} aria-hidden="true" />
            <span>Previous</span>
          </button>

          <button
            type="button"
            className="btn-luxury-secondary"
            onClick={handleNext}
            disabled={selectedIndex === null}
          >
            <span>{isLastStep ? 'Reveal Hero' : 'Next'}</span>
            <ArrowRight size={15} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}


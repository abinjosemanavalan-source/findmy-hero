import { AnimatePresence, motion } from 'framer-motion';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export default function AdaptiveQuestion({
  question,
  selectedIndex,
  onSelect,
}) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={question.id}
        className="quiz-panel"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -12 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="quiz-question-kicker">{question.kicker}</p>
        <h2 className="quiz-question-text">{question.text}</h2>

        <div className="quiz-options-grid" role="radiogroup" aria-label={question.text}>
          {question.options.map((option, index) => {
            const isSelected = selectedIndex === index;
            return (
              <motion.button
                key={option.label}
                type="button"
                role="radio"
                aria-checked={isSelected}
                className={`quiz-option-btn ${isSelected ? 'is-selected' : ''}`}
                onClick={() => onSelect(index)}
                whileTap={{ scale: 0.99 }}
              >
                <span className="quiz-option-index" aria-hidden="true">
                  {OPTION_LETTERS[index]}
                </span>
                <span className="quiz-option-label">{option.label}</span>
              </motion.button>
            );
          })}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}


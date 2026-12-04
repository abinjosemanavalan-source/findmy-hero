import { Copy, Download, RotateCcw, Share2, Repeat } from 'lucide-react';

export default function ResultActions({
  onDownload,
  onShare,
  onCopy,
  onRetake,
  onToggleFace,
  isFlipped,
  isExporting,
  feedback,
}) {
  return (
    <>
      <div className="result-actions-bar" role="group" aria-label="Result Actions">
        <button
          type="button"
          className="btn-luxury-secondary"
          onClick={onDownload}
          disabled={isExporting}
        >
          <Download size={14} aria-hidden="true" />
          <span>{isExporting ? 'Exporting...' : 'Download PNG'}</span>
        </button>

        <button type="button" className="btn-luxury-secondary" onClick={onShare}>
          <Share2 size={14} aria-hidden="true" />
          <span>Share Result</span>
        </button>

        <button type="button" className="btn-luxury-secondary" onClick={onCopy}>
          <Copy size={14} aria-hidden="true" />
          <span>Copy Text</span>
        </button>

        <button type="button" className="btn-luxury-secondary" onClick={onToggleFace}>
          <Repeat size={14} aria-hidden="true" />
          <span>{isFlipped ? 'Card Front' : 'Card Back'}</span>
        </button>

        <button type="button" className="btn-luxury-secondary" onClick={onRetake}>
          <RotateCcw size={14} aria-hidden="true" />
          <span>Retake Quiz</span>
        </button>
      </div>

      <p className="result-feedback-msg" role="status" aria-live="polite">
        {feedback}
      </p>
    </>
  );
}


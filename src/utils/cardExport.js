import { toPng } from 'html-to-image';

/**
 * Captures the active card face as a high-resolution PNG and triggers download.
 */
export async function downloadCardAsPng(cardElement, characterName, isFlipped) {
  if (!cardElement) {
    throw new Error('Card element is not available for export.');
  }

  const faceSelector = isFlipped ? '.card-face-back' : '.card-face-front';
  const targetFace = cardElement.querySelector(faceSelector) || cardElement;

  const previousTransform = targetFace.style.transform;
  const previousBackface = targetFace.style.backfaceVisibility;

  try {
    // Temporarily flatten transform so back-face exports upright & readable
    targetFace.style.transform = 'none';
    targetFace.style.backfaceVisibility = 'visible';

    const dataUrl = await toPng(targetFace, {
      pixelRatio: 2.5,
      cacheBust: true,
      backgroundColor: '#07080C',
    });

    const slug = characterName.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const side = isFlipped ? 'back' : 'front';
    const link = document.createElement('a');
    link.download = `multiverse-${slug}-${side}.png`;
    link.href = dataUrl;
    link.click();
  } finally {
    targetFace.style.transform = previousTransform;
    targetFace.style.backfaceVisibility = previousBackface;
  }
}


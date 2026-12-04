export function buildShareText(character, similarity) {
  return `I discovered my MULTIVERSE match: ${character.name} (${character.title}) — ${similarity}% personality match! "${character.tagline}"`;
}

export async function copyResultText(character, similarity) {
  const text = buildShareText(character, similarity);
  if (navigator.clipboard && navigator.clipboard.writeText) {
    await navigator.clipboard.writeText(text);
    return true;
  }

  // Fallback for older browsers
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'absolute';
  textarea.style.left = '-9999px';
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand('copy');
  document.body.removeChild(textarea);
  return true;
}

export async function shareResult(character, similarity) {
  const text = buildShareText(character, similarity);
  const url = typeof window !== 'undefined' ? window.location.href : '';

  if (navigator.share) {
    await navigator.share({
      title: `MULTIVERSE — ${character.name}`,
      text,
      url,
    });
    return 'shared';
  }

  await copyResultText(character, similarity);
  return 'copied';
}


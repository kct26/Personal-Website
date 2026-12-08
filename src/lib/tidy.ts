// Keep the last two words of a sentence together so a line never ends
// with a single word on its own. Hyphens in the last word become
// non-breaking too, so "problem-solving." can't split either.
export function tidy(text: string): string {
  const i = text.lastIndexOf(' ');
  if (i < 0) return text;
  const last = text.slice(i + 1).replace(/-/g, '‑');
  return `${text.slice(0, i)} ${last}`;
}

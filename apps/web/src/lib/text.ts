/**
 * The opening sentences of a text, enough to make at least `min` characters:
 * a card's summary without a second copy to keep in step. "Dr. Sahu" and
 * "No. 20407A" don't end a sentence.
 */
export function opening(text: string, min = 90) {
  const sentences = text.split(/(?<=[.?!])(?<!\b(?:Dr|No|vs)\.)\s+/);
  let out = "";
  for (const s of sentences) {
    out = out ? `${out} ${s}` : s;
    if (out.length >= min) break;
  }
  return out;
}

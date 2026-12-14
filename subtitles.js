export function speechTokens(text, lang) {
  const pattern = lang === 'zh' ? /\p{Script=Han}[，。！？、；：…）”]*|[^\s\p{Script=Han}]+/gu : /\S+/g;
  return [...text.matchAll(pattern)];
}

// Substitute only after alignment so narration and scene boundaries stay intact.
export function subtitleWords(words, scenes, lang) {
  if (!scenes.some(s => s.subtitle)) return words;
  const out = [];
  for (let i = 0; i < scenes.length; i++) {
    const original = words.filter(w => w.scene === i);
    const text = scenes[i].subtitle || '';
    const tokens = speechTokens(text, lang);
    const corrected = tokens.map(match => match[0]);
    const spaceBefore = j => /\s/.test(text[tokens[j].index - 1] || '');
    if (!original.length || !corrected.length) { out.push(...original); continue; }
    if (original.length === corrected.length) {
      out.push(...original.map((word,j) => ({...word,w:corrected[j],spaceBefore:spaceBefore(j)})));
      continue;
    }
    let first = 0, tail = 0;
    while (first < Math.min(original.length, corrected.length) && original[first].w === corrected[first]) first++;
    while (first+tail < Math.min(original.length, corrected.length) && original.at(-1-tail).w === corrected.at(-1-tail)) tail++;
    // Include an adjacent word for pure insertions and deletions.
    if (first+tail === Math.min(original.length,corrected.length)) {
      if (first) first--; else tail--;
    }
    const start = original[first].start, end = original.at(-1-tail).end;
    const changed = corrected.slice(first,corrected.length-tail);
    const step = (end-start)/changed.length;
    out.push(...original.slice(0,first), ...changed.map((w,j) => ({
      scene:i, w, start:start+j*step, end:start+(j+1)*step, spaceBefore:spaceBefore(first+j)
    })), ...original.slice(original.length-tail));
  }
  return out;
}

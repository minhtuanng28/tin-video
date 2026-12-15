// Fit the entire source. Motion only uses spare space, never scale or crop.
export function photoRect(iw, ih, x, y, w, h, progress = 0.5, direction = 1) {
  const scale = Math.min(w / iw, h / ih);
  const width = iw * scale, height = ih * scale;
  const dx = Math.max(0, w - width), dy = Math.max(0, h - height);
  const phase = -Math.cos(Math.PI * Math.max(0, Math.min(1, progress))) * direction;
  const travel = Math.min(Math.max(dx, dy) / 4, Math.min(w, h, width, height) * 0.018);
  return {
    x: x + dx / 2 + (dx > dy ? travel * phase : 0),
    y: y + dy / 2 + (dy >= dx ? travel * phase : 0),
    width, height
  };
}

// Use the widest advertised candidate, even when src is a tiny placeholder.
export function bestSource(srcset, fallback) {
  if (!srcset || /data:/i.test(srcset)) return fallback;
  let best = fallback, score = 0;
  for (const match of srcset.trim().matchAll(/(?:^|,\s*)([^\s]+)\s+([\d.]+)(w|x)(?=\s*(?:,|$))/g)) {
    const [, url, size] = match;
    if (+size > score && !/^(?!https?:)[a-z][\w+.-]*:/i.test(url)) {
      best = url;
      score = +size;
    }
  }
  return best;
}

// Mild edge enhancement before enlargement. Leave alpha and the outer border intact.
export function sharpenEdges(pixels, w, h) {
  const input = pixels.slice(), stride = w * 4;
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const i = y * stride + 4 * x;
      if (input[i+3] !== 255) continue;
      for (let j = i; j < i + 3; j++) {
        const avg = (input[j-4] + input[j+4] + input[j-stride] + input[j+stride]) / 4;
        pixels[j] = input[j] + Math.max(-14, Math.min(14, (input[j] - avg) * 0.45));
      }
    }
  }
}

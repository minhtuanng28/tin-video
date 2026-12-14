// Fit the entire source. Motion only uses spare space, never scale or crop.
export function photoRect(iw, ih, x, y, w, h, progress = 0.5, direction = 1) {
  const scale = Math.min(1, w / iw, h / ih);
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

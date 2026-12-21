const ZOOM_STEPS = [3.0, 2.2, 1.5, 1.0];

export function applyZoom(imgEl, attemptIndex) {
  if (!imgEl) return;
  const scale = ZOOM_STEPS[Math.min(attemptIndex, ZOOM_STEPS.length - 1)];
  imgEl.style.transform = `scale(${scale})`;
}

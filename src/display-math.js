/** Fit a complete frame inside a viewport without stretching faces. */
export function containRect(sourceWidth, sourceHeight, x, y, width, height, zoom = 1) {
  const scale = Math.min(width / sourceWidth, height / sourceHeight) * zoom;
  const drawWidth = sourceWidth * scale;
  const drawHeight = sourceHeight * scale;
  return { x: x + (width - drawWidth) / 2, y: y + (height - drawHeight) / 2, width: drawWidth, height: drawHeight };
}

/** Two identical monocular viewports; spacing changes placement, never perspective. */
export function eyeViewports(width, height, spacing = 0) {
  const half = width / 2;
  const offset = half * spacing / 100;
  return [
    { x: offset, y: 0, width: half, height },
    { x: half - offset, y: 0, width: half, height },
  ];
}

/** Normalized MediaPipe face-oval indices, ordered around the outline. */
export const FACE_OVAL_INDICES = [10,338,297,332,284,251,389,356,454,323,361,288,397,365,379,378,400,377,152,148,176,149,150,136,172,58,132,93,234,127,162,21,54,103,67,109];
const OUTLINE = new Set(FACE_OVAL_INDICES);

export function landmarkBounds(landmarks) {
  const points = FACE_OVAL_INDICES.map(index => landmarks[index]);
  const minX = Math.min(...points.map(point => point.x));
  const minY = Math.min(...points.map(point => point.y));
  const maxX = Math.max(...points.map(point => point.x));
  const maxY = Math.max(...points.map(point => point.y));
  return { x: minX, y: minY, width: maxX - minX, height: maxY - minY, minX, minY, maxX, maxY };
}

/** Image coordinates start at top-left; WebGL clip coordinates start bottom-left. */
export function toClipCoordinates(point) {
  return [point.x * 2 - 1, 1 - point.y * 2];
}

/** Interleaved target position, source UV and feather alpha; never mirrors either image. */
export function createVertexData(source, target) {
  const data = new Float32Array(468 * 5);
  for (let index = 0; index < 468; index++) {
    const offset = index * 5;
    const [x, y] = toClipCoordinates(target[index]);
    data[offset] = x;
    data[offset + 1] = y;
    data[offset + 2] = source[index].x;
    data[offset + 3] = source[index].y;
    data[offset + 4] = OUTLINE.has(index) ? 0 : 1;
  }
  return data;
}

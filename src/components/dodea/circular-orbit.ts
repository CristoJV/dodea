export const center = 96;
export const orbitRadius = 64;

export function orbitPoint(index: number, segments: number, radius = orbitRadius) {
  const angle = 2 * Math.PI * index / segments - Math.PI / 2;
  return {
    x: center + radius * Math.cos(angle),
    y: center + radius * Math.sin(angle),
  };
}

export function circularOrbit(segments: number, step: number) {
  if (!Number.isSafeInteger(segments) || segments < 2 || !Number.isSafeInteger(step)) {
    throw new RangeError('Use at least two segments and an integer step.');
  }

  const stride = ((step % segments) + segments) % segments;
  const origin = orbitPoint(stride, segments);
  const points = [origin];

  for (let index = (stride + stride) % segments; index !== stride; index = (index + stride) % segments) {
    points.push(orbitPoint(index, segments));
  }

  const path = points.map(({ x, y }) => `${x.toFixed(3)},${y.toFixed(3)}`).join(' L ');
  // A diameter is drawn once. The return leg would retrace the same line.
  return { origin, count: points.length, path: `M ${path}${points.length > 2 ? ' Z' : ''}` };
}

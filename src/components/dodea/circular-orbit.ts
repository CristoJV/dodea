export const center = 96;
export const orbitRadius = 64;

export function orbitSymbols(base: number) {
  return Array.from({ length: base }, (_, index) => index.toString(base).toUpperCase());
}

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

  const coordinates = points.map(({ x, y }) => [Number(x.toFixed(3)), Number(y.toFixed(3))] as const);
  const path = coordinates.join(' L ');
  // A diameter is drawn once. The return leg would retrace the same line.
  const closed = points.length > 2;
  if (closed) coordinates.push(coordinates[0]);
  const length = coordinates.slice(1).reduce((total, [x, y], index) => {
    const [previousX, previousY] = coordinates[index];
    return total + Math.hypot(x - previousX, y - previousY);
  }, 0);

  return { origin, count: points.length, path: `M ${path}${closed ? ' Z' : ''}`, length: Math.ceil(length) };
}

import { circularOrbit, orbitPoint } from './circular-orbit';

export function updateOrbitTrack(element: HTMLElement, segments: number, step: number) {
  const svg = element.querySelector('svg');
  const previous = svg?.querySelector('path');
  const marker = svg?.querySelector('.origin');
  const description = svg?.querySelector('desc');
  if (!previous || !marker || !description) return;

  const orbit = circularOrbit(segments, step);
  const path = previous.cloneNode() as SVGPathElement;
  path.setAttribute('d', orbit.path);
  path.style.setProperty('--orbit-length', `${orbit.length}px`);
  previous.replaceWith(path);
  marker.setAttribute('cx', String(orbit.origin.x));
  marker.setAttribute('cy', String(orbit.origin.y));
  description.textContent = `${element.dataset.visited} ${orbit.count}/${segments}`;
}

export function updateOrbitPoints(element: HTMLElement, symbols: readonly string[], useDodea: boolean) {
  const group = element.querySelector('[data-orbit-points]');
  const dot = group?.querySelector('circle');
  const label = group?.querySelector('text');
  if (!group || !dot || !label) return;

  const points = symbols.flatMap((symbol, index) => {
    const vertex = dot.cloneNode() as SVGCircleElement;
    const text = label.cloneNode() as SVGTextElement;
    const mark = orbitPoint(index, symbols.length);
    const position = orbitPoint(index, symbols.length, 82);

    vertex.setAttribute('cx', String(mark.x));
    vertex.setAttribute('cy', String(mark.y));
    text.setAttribute('x', String(position.x));
    text.setAttribute('y', String(position.y));
    text.classList.toggle('dodea', useDodea);
    text.textContent = symbol;
    return [vertex, text];
  });

  group.replaceChildren(...points);
}

import { useMemo, useState } from "react";
import { bettiNumbers, ripsComplex } from "../lib/complex.js";

const WIDTH = 560;
const HEIGHT = 400;

// Same pseudo-random points on every visit: two noisy rings of different size.
function samplePoints() {
  let seed = 7;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const ring = (n, cx, cy, r) =>
    Array.from({ length: n }, (_, i) => {
      const angle = (2 * Math.PI * (i + 0.5 * random())) / n;
      const radius = r + (random() - 0.5) * 26;
      return { x: cx + radius * Math.cos(angle), y: cy + radius * Math.sin(angle) };
    });
  return [...ring(20, 195, 200, 145), ...ring(12, 440, 200, 80)];
}
const points = samplePoints();
const count = (n, one, many) => `${n} ${n === 1 ? one : many}`;

export default function ComplexExplorer() {
  const [reach, setReach] = useState(72);
  const { complex, betti } = useMemo(() => {
    const complex = ripsComplex(points, reach);
    return { complex, betti: bettiNumbers(points.length, complex) };
  }, [reach]);
  const summary = `${count(betti.pieces, "piece", "pieces")}, ${count(betti.holes, "hole", "holes")}`;

  return (
    <figure className="explorer">
      <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} role="img" aria-label={`Points joined into a shape with ${summary}`}>
        {complex.triangles.map((t) => (
          <polygon key={t.join()} points={t.map((i) => `${points[i].x},${points[i].y}`).join(" ")} />
        ))}
        {complex.edges.map(([a, b]) => (
          <line key={`${a},${b}`} x1={points[a].x} y1={points[a].y} x2={points[b].x} y2={points[b].y} />
        ))}
        {points.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r="5" />
        ))}
      </svg>
      <div className="explorer-controls">
        <label htmlFor="reach">Distance</label>
        <input id="reach" type="range" min="10" max="220" value={reach} onChange={(e) => setReach(Number(e.target.value))} />
        <output htmlFor="reach">{summary}</output>
      </div>
      <figcaption>
        Points closer than the chosen distance are joined, and three points joined to each other fill a triangle.
        Move the distance and watch pieces merge and holes open and close.
      </figcaption>
    </figure>
  );
}

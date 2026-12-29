// Vietoris–Rips complex of a set of points: two points closer than r share an
// edge, and three points that all share edges bound a filled triangle.
export function ripsComplex(points, r) {
  const n = points.length;
  const joined = new Set();
  const edges = [];
  for (let i = 0; i < n; i++)
    for (let j = i + 1; j < n; j++)
      if (Math.hypot(points[i].x - points[j].x, points[i].y - points[j].y) <= r) {
        joined.add(i * n + j);
        edges.push([i, j]);
      }
  const triangles = [];
  for (const [i, j] of edges)
    for (let k = j + 1; k < n; k++)
      if (joined.has(i * n + k) && joined.has(j * n + k)) triangles.push([i, j, k]);
  return { edges, triangles };
}

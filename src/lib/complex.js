// Vietoris–Rips complex of a set of points: two points closer than r share an
// edge, and three points that all share edges bound a filled triangle.
export function ripsComplex(points, r) {
  const n = points.length;
  const near = (a, b) => Math.hypot(points[a].x - points[b].x, points[a].y - points[b].y) <= r;
  const edges = [];
  const index = new Map();
  for (let i = 0; i < n; i++)
    for (let j = i + 1; j < n; j++)
      if (near(i, j)) {
        index.set(i * n + j, edges.length);
        edges.push([i, j]);
      }
  const triangles = [];
  for (const [i, j] of edges)
    for (let k = j + 1; k < n; k++)
      if (index.has(i * n + k) && index.has(j * n + k)) triangles.push([i, j, k]);
  return { edges, triangles, edgeIndex: (i, j) => index.get(i * n + j) };
}

// Number of connected pieces (b0) and of holes (b1), with coefficients mod 2.
export function bettiNumbers(n, { edges, triangles, edgeIndex }) {
  const parent = Array.from({ length: n }, (_, i) => i);
  const find = (i) => (parent[i] === i ? i : (parent[i] = find(parent[i])));
  let pieces = n;
  for (const [i, j] of edges) {
    const a = find(i);
    const b = find(j);
    if (a !== b) {
      parent[a] = b;
      pieces--;
    }
  }
  // Rank of the boundary map from triangles to edges.
  const cycles = edges.length - (n - pieces);
  const pivots = new Map();
  for (const [i, j, k] of triangles) {
    if (pivots.size === cycles) break;
    let column = new Set([edgeIndex(i, j), edgeIndex(i, k), edgeIndex(j, k)]);
    while (column.size) {
      const low = Math.max(...column);
      const pivot = pivots.get(low);
      if (!pivot) {
        pivots.set(low, column);
        break;
      }
      column = column.symmetricDifference
        ? column.symmetricDifference(pivot)
        : new Set([...column].filter((e) => !pivot.has(e)).concat([...pivot].filter((e) => !column.has(e))));
    }
  }
  return { pieces, holes: cycles - pivots.size };
}

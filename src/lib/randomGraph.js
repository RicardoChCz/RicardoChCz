// Erdős–Rényi graph G(n, p): each pair of points is joined with probability p,
// independently of the others. Every pair draws its number once, and the edge
// exists when that number is below p. So moving p adds or removes edges of the
// same sample instead of starting again.
export function samplePairs(n, random = Math.random) {
  const pairs = [];
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) pairs.push({ i, j, draw: random() });
  return pairs;
}

export const edgesAt = (pairs, p) => pairs.filter((pair) => pair.draw < p);

// Connected pieces, each one a list of points, from largest to smallest.
export function pieces(n, edges) {
  const parent = Array.from({ length: n }, (_, i) => i);
  const find = (i) => (parent[i] === i ? i : (parent[i] = find(parent[i])));
  for (const { i, j } of edges) parent[find(i)] = find(j);
  const groups = new Map();
  for (let i = 0; i < n; i++) {
    const root = find(i);
    if (!groups.has(root)) groups.set(root, []);
    groups.get(root).push(i);
  }
  return [...groups.values()].sort((a, b) => b.length - a.length);
}

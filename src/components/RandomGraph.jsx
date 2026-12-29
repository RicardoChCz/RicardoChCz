import { useEffect, useMemo, useRef, useState } from "react";
import { forceCollide, forceLink, forceManyBody, forceSimulation, forceX, forceY } from "d3-force";
import { edgesAt, pieces, samplePairs } from "../lib/randomGraph.js";

const N = 60;
const WIDTH = 600;
const HEIGHT = 460;
const GIANT = 1 / N;
const CONNECTED = Math.log(N) / N;

// The interesting values of p are tiny, so the slider moves its cube root.
const toP = (slider) => (slider / 1000) ** 3;
const toSlider = (p) => Math.round(1000 * Math.cbrt(p));

function draw(canvas, nodes, edges, largest) {
  const ctx = canvas.getContext("2d");
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  const width = canvas.clientWidth;
  if (canvas.width !== Math.round(width * ratio)) {
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round((width * ratio * HEIGHT) / WIDTH);
  }
  const scale = canvas.width / WIDTH;
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  ctx.clearRect(0, 0, WIDTH, HEIGHT);
  ctx.lineWidth = 1.4;
  ctx.globalAlpha = Math.max(0.1, 0.75 - edges.length / 600);
  for (const inLargest of [false, true]) {
    ctx.strokeStyle = inLargest ? "#ffa500" : "#8fd3ff";
    ctx.beginPath();
    for (const { i, j } of edges) {
      if (largest.has(i) !== inLargest) continue;
      ctx.moveTo(nodes[i].x, nodes[i].y);
      ctx.lineTo(nodes[j].x, nodes[j].y);
    }
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  nodes.forEach((node, i) => {
    ctx.fillStyle = largest.has(i) ? "#ffa500" : "#8fd3ff";
    ctx.beginPath();
    ctx.arc(node.x, node.y, 5.5, 0, 2 * Math.PI);
    ctx.fill();
  });
}

export default function RandomGraph() {
  const canvas = useRef(null);
  const simulation = useRef(null);
  const [pairs, setPairs] = useState(() => samplePairs(N));
  const [slider, setSlider] = useState(() => toSlider(0.025));
  const p = toP(slider);

  const { edges, count, largest } = useMemo(() => {
    const edges = edgesAt(pairs, p);
    const groups = pieces(N, edges);
    // With no edges every piece is a single point, and none stands out.
    return { edges, count: groups.length, largest: new Set(groups[0].length > 1 ? groups[0] : []) };
  }, [pairs, p]);

  useEffect(() => {
    simulation.current = forceSimulation(Array.from({ length: N }, () => ({})))
      .force("charge", forceManyBody().strength(-85).distanceMax(260))
      .force("collide", forceCollide(9))
      .force("x", forceX(WIDTH / 2).strength(0.045))
      .force("y", forceY(HEIGHT / 2).strength(0.09))
      .stop();
    for (const node of simulation.current.nodes()) {
      node.x += WIDTH / 2;
      node.y += HEIGHT / 2;
    }
    return () => simulation.current.stop();
  }, []);

  useEffect(() => {
    const sim = simulation.current;
    const nodes = sim.nodes();
    const paint = () => {
      for (const node of nodes) {
        node.x = Math.max(8, Math.min(WIDTH - 8, node.x));
        node.y = Math.max(8, Math.min(HEIGHT - 8, node.y));
      }
      draw(canvas.current, nodes, edges, largest);
    };
    sim.force("link", forceLink(edges.map(({ i, j }) => ({ source: i, target: j }))).distance(34 + 190 * p));
    sim.on("tick", paint);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      sim.alpha(1).tick(250);
      paint();
    } else {
      sim.alpha(0.6).restart();
    }
    const sizes = new ResizeObserver(paint);
    sizes.observe(canvas.current);
    return () => sizes.disconnect();
  }, [edges, largest, p]);

  const shownP = p.toFixed(p < 0.1 ? 3 : 2);
  const summary = `${edges.length} ${edges.length === 1 ? "edge" : "edges"}, ${count} ${count === 1 ? "piece" : "pieces"}. The largest has ${largest.size || 1} of the ${N} points.`;

  return (
    <div className="graph">
      <canvas ref={canvas} role="img" aria-label={`Random graph. ${summary}`} />
      <div className="graph-slider">
        <label htmlFor="probability"><i>p</i> = {shownP}</label>
        <input
          id="probability"
          type="range"
          min="0"
          max="1000"
          value={slider}
          aria-valuetext={`p = ${shownP}`}
          onChange={(e) => setSlider(Number(e.target.value))}
        />
      </div>
      <p className="graph-summary">{summary}</p>
      <div className="graph-actions">
        <button type="button" className="button" onClick={() => setPairs(samplePairs(N))}>Flip the coins again</button>
        <button type="button" onClick={() => setSlider(toSlider(GIANT))}>Go to 1/{N}</button>
        <button type="button" onClick={() => setSlider(toSlider(CONNECTED))}>Go to ln({N})/{N}</button>
      </div>
    </div>
  );
}

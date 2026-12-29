import { useEffect, useRef } from "react";
import { ripsComplex } from "../lib/complex.js";

const REACH = 150;

// Drifting points joined into a Vietoris–Rips complex. It pauses when out of
// view and stays still for people who ask for reduced motion.
export default function HeroCanvas() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let points = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = true;

    const draw = () => {
      const { edges, triangles } = ripsComplex(points, REACH);
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "rgba(143, 211, 255, 0.10)";
      for (const t of triangles) {
        ctx.beginPath();
        for (const i of t) ctx.lineTo(points[i].x, points[i].y);
        ctx.fill();
      }
      for (const [a, b] of edges) {
        const d = Math.hypot(points[a].x - points[b].x, points[a].y - points[b].y);
        ctx.strokeStyle = `rgba(233, 246, 252, ${0.6 * (1 - d / REACH)})`;
        ctx.beginPath();
        ctx.moveTo(points[a].x, points[a].y);
        ctx.lineTo(points[b].x, points[b].y);
        ctx.stroke();
      }
      ctx.fillStyle = "rgba(233, 246, 252, 0.75)";
      for (const p of points) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, 2 * Math.PI);
        ctx.fill();
      }
    };

    const step = () => {
      for (const p of points) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx = -p.vx;
        if (p.y < 0 || p.y > height) p.vy = -p.vy;
      }
      draw();
      frame = requestAnimationFrame(step);
    };

    const update = () => {
      cancelAnimationFrame(frame);
      if (still.matches) draw();
      else if (visible) frame = requestAnimationFrame(step);
    };

    const resize = () => {
      const oldWidth = width;
      const oldHeight = height;
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      if (points.length) {
        for (const p of points) {
          p.x *= width / oldWidth;
          p.y *= height / oldHeight;
        }
      } else {
        const count = Math.min(80, Math.round((width * height) / 12000));
        points = Array.from({ length: count }, () => ({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          size: 1.5 + Math.random() * 2.5,
        }));
      }
      draw();
    };

    const sizes = new ResizeObserver(resize);
    const views = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    resize();
    update();
    sizes.observe(canvas);
    views.observe(canvas);
    still.addEventListener("change", update);
    return () => {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      views.disconnect();
      still.removeEventListener("change", update);
    };
  }, []);

  return <canvas ref={ref} className="hero-canvas" aria-hidden="true" />;
}

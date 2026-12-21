'use client';

import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from './motion';

export interface Hub {
  label: string;
  /** Position as a fraction of the canvas (0–1). */
  x: number;
  y: number;
  color?: string;
}

interface Node {
  x: number;
  y: number;
  bx: number;
  by: number;
  r: number;
  phase: number;
  hub?: Hub;
}

interface Pulse {
  a: number;
  b: number;
  t: number;
  speed: number;
}

interface NetworkCanvasProps {
  hubs: Hub[];
  density?: number;
  className?: string;
}

const ORANGE = '241, 89, 36';
const BLUE = '127, 168, 255';

/**
 * Intelligent network visualisation: business systems (hubs) connected by a
 * mesh of smaller nodes, with signals travelling between them. Draws on a
 * single canvas, pauses when off-screen and renders one static frame when the
 * visitor prefers reduced motion.
 */
export default function NetworkCanvas({ hubs, density = 46, className = '' }: NetworkCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = prefersReducedMotion();
    let width = 0;
    let height = 0;
    let nodes: Node[] = [];
    let links: [number, number][] = [];
    let pulses: Pulse[] = [];
    let raf = 0;
    let visible = true;
    const start = performance.now();

    // Deterministic pseudo-random so the layout is stable between renders.
    let seed = 7;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    const build = () => {
      seed = 7;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.round(density * Math.min(1.4, Math.max(0.55, (width * height) / (900 * 700))));
      nodes = hubs.map((hub) => ({
        x: hub.x * width,
        y: hub.y * height,
        bx: hub.x * width,
        by: hub.y * height,
        r: 5,
        phase: rand() * Math.PI * 2,
        hub,
      }));
      for (let i = 0; i < count; i++) {
        const x = rand() * width;
        const y = rand() * height;
        nodes.push({ x, y, bx: x, by: y, r: 1 + rand() * 1.6, phase: rand() * Math.PI * 2 });
      }

      // Connect each node to its nearest neighbours.
      links = [];
      const maxDist = Math.max(width, height) * 0.2;
      nodes.forEach((n, i) => {
        const near = nodes
          .map((m, j) => ({ j, d: Math.hypot(n.bx - m.bx, n.by - m.by) }))
          .filter(({ j, d }) => j !== i && d < maxDist * (n.hub ? 1.6 : 1))
          .sort((a, b) => a.d - b.d)
          .slice(0, n.hub ? 5 : 2);
        near.forEach(({ j }) => {
          if (!links.some(([a, b]) => (a === j && b === i) || (a === i && b === j))) links.push([i, j]);
        });
      });
      // Make sure hubs talk to each other in a ring.
      for (let i = 0; i < hubs.length; i++) links.push([i, (i + 1) % hubs.length]);

      pulses = [];
    };

    const spawnPulse = () => {
      const hubLinks = links.filter(([a, b]) => a < hubs.length || b < hubs.length);
      if (!hubLinks.length) return;
      const [a, b] = hubLinks[Math.floor(Math.random() * hubLinks.length)];
      pulses.push({ a, b, t: 0, speed: 0.004 + Math.random() * 0.006 });
    };

    const draw = (now: number) => {
      const elapsed = (now - start) / 1000;
      const reveal = reduced ? 1 : Math.min(1, elapsed / 2.6);
      ctx.clearRect(0, 0, width, height);

      if (!reduced) {
        nodes.forEach((n) => {
          const amp = n.hub ? 4 : 7;
          n.x = n.bx + Math.sin(elapsed * 0.35 + n.phase) * amp;
          n.y = n.by + Math.cos(elapsed * 0.3 + n.phase) * amp;
        });
      }

      // Links grow in progressively.
      links.forEach(([a, b], idx) => {
        const local = Math.max(0, Math.min(1, reveal * 1.6 - (idx / links.length) * 0.6));
        if (local <= 0) return;
        const na = nodes[a];
        const nb = nodes[b];
        const isHub = a < hubs.length && b < hubs.length;
        ctx.strokeStyle = isHub ? `rgba(${ORANGE}, ${0.35 * local})` : `rgba(${BLUE}, ${0.16 * local})`;
        ctx.lineWidth = isHub ? 1.2 : 0.8;
        ctx.beginPath();
        ctx.moveTo(na.x, na.y);
        ctx.lineTo(na.x + (nb.x - na.x) * local, na.y + (nb.y - na.y) * local);
        ctx.stroke();
      });

      // Signals travelling between systems.
      if (!reduced && reveal >= 1) {
        if (pulses.length < 14 && Math.random() < 0.08) spawnPulse();
        pulses = pulses.filter((p) => p.t <= 1);
        pulses.forEach((p) => {
          p.t += p.speed;
          const na = nodes[p.a];
          const nb = nodes[p.b];
          const x = na.x + (nb.x - na.x) * p.t;
          const y = na.y + (nb.y - na.y) * p.t;
          const g = ctx.createRadialGradient(x, y, 0, x, y, 8);
          g.addColorStop(0, `rgba(${ORANGE}, 0.95)`);
          g.addColorStop(1, `rgba(${ORANGE}, 0)`);
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(x, y, 8, 0, Math.PI * 2);
          ctx.fill();
        });
      }

      // Nodes.
      nodes.forEach((n, i) => {
        const appear = Math.max(0, Math.min(1, reveal * 2 - (i / nodes.length)));
        if (appear <= 0) return;
        if (n.hub) {
          const pulse = reduced ? 0 : (Math.sin(elapsed * 1.6 + n.phase) + 1) / 2;
          ctx.fillStyle = `rgba(${ORANGE}, ${0.12 + pulse * 0.1})`;
          ctx.beginPath();
          ctx.arc(n.x, n.y, 18 + pulse * 6, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#F15924';
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r * appear, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = 'rgba(255,255,255,0.85)';
          ctx.lineWidth = 1.5;
          ctx.stroke();
        } else {
          ctx.fillStyle = `rgba(${BLUE}, ${0.55 * appear})`;
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      if (!reduced && visible) raf = requestAnimationFrame(draw);
    };

    build();
    raf = requestAnimationFrame(draw);

    const io = new IntersectionObserver(([entry]) => {
      const was = visible;
      visible = entry.isIntersecting;
      if (visible && !was && !reduced) raf = requestAnimationFrame(draw);
    });
    io.observe(canvas);

    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        build();
        if (reduced) draw(performance.now());
      }, 150);
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener('resize', onResize);
      window.clearTimeout(resizeTimer);
    };
  }, [hubs, density]);

  return <canvas ref={canvasRef} className={`block h-full w-full ${className}`} aria-hidden="true" />;
}

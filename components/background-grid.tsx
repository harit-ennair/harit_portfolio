"use client";

import { useEffect, useRef } from "react";

const CELL = 48;
const TRAIL = CELL * 3.5;
const TURNS = [[1, 0], [0, 1], [-1, 0], [0, -1]];

type Pulse = { x: number; y: number; dir: number; left: number; speed: number; path: number[][] };

/** Site-wide background: a faint grid with orange pulses travelling along its lines. */
export function BackgroundGrid() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const context = canvas.getContext("2d");
    if (!context) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const pulses: Pulse[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let last = 0;

    // Head for a nearby crossing; a pulse at the edge turns back into the page.
    function steer(pulse: Pulse) {
      const options = [pulse.dir, pulse.dir, (pulse.dir + 1) % 4, (pulse.dir + 3) % 4].filter((dir) => {
        const x = pulse.x + TURNS[dir][0] * CELL;
        const y = pulse.y + TURNS[dir][1] * CELL;
        return x >= 0 && x <= width && y >= 0 && y <= height;
      });
      pulse.dir = options.length ? options[Math.floor(Math.random() * options.length)] : (pulse.dir + 2) % 4;
      pulse.left = CELL;
      pulse.path.unshift([pulse.x, pulse.y]);
      pulse.path.length = Math.min(pulse.path.length, Math.ceil(TRAIL / CELL) + 1);
    }

    function resize() {
      const ratio = Math.min(devicePixelRatio, 2);
      width = innerWidth;
      height = innerHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context!.setTransform(ratio, 0, 0, ratio, 0, 0);
      context!.lineWidth = 1.5;
      const count = Math.min(16, Math.max(5, Math.round((width * height) / 90000)));
      pulses.length = 0;
      while (pulses.length < count) {
        const pulse: Pulse = {
          x: Math.floor((Math.random() * width) / CELL) * CELL + .5,
          y: Math.floor((Math.random() * height) / CELL) * CELL + .5,
          dir: Math.floor(Math.random() * 4),
          left: 0,
          speed: 55 + Math.random() * 60,
          path: [],
        };
        steer(pulse);
        pulses.push(pulse);
      }
    }

    function drawTrail(pulse: Pulse) {
      let x = pulse.x;
      let y = pulse.y;
      let travelled = 0;
      for (const [nextX, nextY] of pulse.path) {
        const length = Math.abs(nextX - x) + Math.abs(nextY - y);
        if (!length) continue;
        const part = Math.min(1, (TRAIL - travelled) / length);
        const endX = x + (nextX - x) * part;
        const endY = y + (nextY - y) * part;
        const fade = context!.createLinearGradient(x, y, endX, endY);
        fade.addColorStop(0, `rgba(255, 75, 22, ${.55 * (1 - travelled / TRAIL)})`);
        travelled += length * part;
        fade.addColorStop(1, `rgba(255, 75, 22, ${.55 * (1 - travelled / TRAIL)})`);
        context!.strokeStyle = fade;
        context!.beginPath();
        context!.moveTo(x, y);
        context!.lineTo(endX, endY);
        context!.stroke();
        if (travelled >= TRAIL) break;
        x = nextX;
        y = nextY;
      }
      context!.fillStyle = "#ff4b16";
      context!.beginPath();
      context!.arc(pulse.x, pulse.y, 2.75, 0, Math.PI * 2);
      context!.fill();
    }

    function tick(now: number) {
      const elapsed = Math.min(.05, (now - last) / 1000);
      last = now;
      context!.clearRect(0, 0, width, height);
      for (const pulse of pulses) {
        const step = Math.min(pulse.left, pulse.speed * elapsed);
        pulse.x += TURNS[pulse.dir][0] * step;
        pulse.y += TURNS[pulse.dir][1] * step;
        pulse.left -= step;
        if (pulse.left <= 0) {
          pulse.x = Math.round(pulse.x / CELL) * CELL + .5;
          pulse.y = Math.round(pulse.y / CELL) * CELL + .5;
          steer(pulse);
        }
        drawTrail(pulse);
      }
      frame = requestAnimationFrame(tick);
    }

    function start() {
      cancelAnimationFrame(frame);
      context!.clearRect(0, 0, width, height);
      if (reduced.matches) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }

    // Mobile browsers fire resize when the address bar hides; ignore those.
    function onResize() {
      if (innerWidth === width && Math.abs(innerHeight - height) < 120) return;
      resize();
    }

    resize();
    start();
    addEventListener("resize", onResize);
    reduced.addEventListener("change", start);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("resize", onResize);
      reduced.removeEventListener("change", start);
    };
  }, []);

  return (
    <div className="background-grid" aria-hidden="true">
      <canvas ref={ref} />
    </div>
  );
}

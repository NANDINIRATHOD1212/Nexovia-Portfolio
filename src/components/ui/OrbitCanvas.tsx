"use client";
import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/lib/hooks";

const RING = "76,120,245";
const BLUE = "#1F4FE0";
const SKY = "#9DBBFF";

/** Orbits as multiples of the base radius */
const rings = [
  {
    size: 1.55,
    squash: 0.54,
    tilt: -0.46,
    speed: 0.32,
    width: 2.4,
    phase: 0,
    front: 0.95,
    behind: 0.4,
    moons: [0, Math.PI],
  },
  {
    size: 2,
    squash: 0.52,
    tilt: -0.22,
    speed: -0.22,
    width: 1.5,
    phase: 2,
    front: 0.55,
    behind: 0.25,
    moons: [0],
  },
  {
    size: 2.4,
    squash: 0.56,
    tilt: -0.36,
    speed: 0.15,
    width: 1.2,
    phase: 4,
    front: 0.4,
    behind: 0.2,
    moons: [0],
  },
];

/**
 * Slow orbiting rings behind the footer. They only animate while on screen,
 * and visitors who prefer reduced motion see a single still frame.
 */
export function OrbitCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  const calm = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = false;

    const circle = (x: number, y: number, radius: number, fill: string) => {
      context.fillStyle = fill;
      context.beginPath();
      context.arc(x, y, radius, 0, Math.PI * 2);
      context.fill();
    };

    const drawRings = (seconds: number, cx: number, cy: number, radius: number, front: boolean) => {
      rings.forEach((ring, index) => {
        const tilt = ring.tilt + Math.sin(seconds * 0.18 + index) * 0.07;
        const rx = ring.size * radius;
        const ry = rx * ring.squash;
        context.lineWidth = ring.width;
        context.strokeStyle = `rgba(${RING},${front ? ring.front : ring.behind})`;
        context.beginPath();
        context.ellipse(cx, cy, rx, ry, tilt, front ? 0 : Math.PI, front ? Math.PI : Math.PI * 2);
        context.stroke();
        for (const moon of ring.moons) {
          const angle = seconds * ring.speed + ring.phase + moon;
          if (Math.sin(angle) >= 0 !== front) continue;
          const x = rx * Math.cos(angle);
          const y = ry * Math.sin(angle);
          const px = cx + x * Math.cos(tilt) - y * Math.sin(tilt);
          const py = cy + x * Math.sin(tilt) + y * Math.cos(tilt);
          const size = radius * (index ? 0.045 : 0.065) * (front ? 1.15 : 0.85);
          circle(px, py, size * 2.1, `rgba(${RING},.2)`);
          circle(px, py, size, moon || index === 1 ? SKY : BLUE);
        }
      });
    };

    const draw = (time: number) => {
      if (!width) return;
      const [cx, cy, radius] =
        width > 760
          ? [width * 0.86, height * 0.66, Math.min(width * 0.15, 230)]
          : [width * 0.85, height - 150, 95];
      context.clearRect(0, 0, width, height);
      drawRings(time / 1000, cx, cy, radius, false);
      drawRings(time / 1000, cx, cy, radius, true);
    };

    const loop = (time: number) => {
      if (!visible) return;
      if (!document.documentElement.classList.contains("motion-paused")) draw(time);
      frame = requestAnimationFrame(loop);
    };

    const resize = new ResizeObserver(() => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw(performance.now());
    });
    resize.observe(canvas);
    if (calm) return () => resize.disconnect();

    const onScreen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(frame);
      if (visible) frame = requestAnimationFrame(loop);
    });
    onScreen.observe(canvas);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      onScreen.disconnect();
    };
  }, [calm]);

  return <canvas ref={ref} aria-hidden />;
}

"use client";
import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/lib/hooks";

type Variant = "hero" | "final" | "footer";
type Theme = {
  /** RGB values for rings, particle lines and the glow behind the planet */
  ring: string;
  glow: string;
  planet?: [string, string, string];
  letter?: string;
  dots: [string, string];
  particles: boolean;
};

const BLUE = "#1F4FE0";
const SKY = "#9DBBFF";

const themes: Record<Variant, Theme> = {
  hero: {
    ring: "31,79,224",
    glow: "31,79,224",
    planet: ["#4D7BFA", BLUE, "#1640BE"],
    letter: "#fff",
    dots: [BLUE, SKY],
    particles: true,
  },
  final: {
    ring: "255,255,255",
    glow: "157,187,255",
    planet: ["#fff", "#fff", "#DCE6FF"],
    letter: BLUE,
    dots: ["#fff", SKY],
    particles: true,
  },
  footer: { ring: "76,120,245", glow: "0,0,0", dots: [BLUE, SKY], particles: false },
};

/** Orbits as multiples of the planet radius */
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

/** Planet centre and radius for the current canvas size */
function position(
  variant: Variant,
  canvas: HTMLCanvasElement,
  width: number,
  height: number,
): [number, number, number] {
  if (variant === "final")
    return width > 760
      ? [width * 0.79, height * 0.5, Math.min(width * 0.115, 180)]
      : [width * 0.5, height - 165, 82];
  if (variant === "footer")
    return width > 760
      ? [width * 0.86, height * 0.66, Math.min(width * 0.15, 230)]
      : [width * 0.85, height - 150, 95];
  const stage = canvas.parentElement?.querySelector("#stage");
  if (!stage) return [width * 0.75, height * 0.5, 130];
  const outer = canvas.getBoundingClientRect();
  const inner = stage.getBoundingClientRect();
  return [
    inner.left - outer.left + inner.width * 0.5,
    inner.top - outer.top + inner.height * 0.48,
    Math.min(inner.width * 0.225, inner.height * 0.24),
  ];
}

/**
 * The Spark N badge drawn as a planet with orbiting rings. It only animates while on screen,
 * and draws a single still frame for visitors who prefer reduced motion.
 */
export function OrbitCanvas({ variant }: { variant: Variant }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const calm = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const theme = themes[variant];
    const pointer = { x: 0, y: 0, easedX: 0, easedY: 0 };
    const particles = Array.from({ length: window.innerWidth < 700 ? 16 : 38 }, () => ({
      x: Math.random(),
      y: Math.random(),
      driftX: (Math.random() - 0.5) * 0.00006,
      driftY: (Math.random() - 0.5) * 0.00006,
      radius: 1 + Math.random() * 1.8,
    }));
    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = false;

    const circle = (x: number, y: number, radius: number, fill: string | CanvasGradient) => {
      context.fillStyle = fill;
      context.beginPath();
      context.arc(x, y, radius, 0, Math.PI * 2);
      context.fill();
    };

    const drawParticles = (time: number) => {
      const wrap = (value: number) => ((value % 1) + 1) % 1;
      // In the hero, particles stay on the illustration side so the text is always clear
      const beside = variant === "hero" && width > 980;
      const below = variant === "hero" && !beside;
      const points = particles.map((particle) => {
        const x = wrap(particle.x + particle.driftX * time);
        const y = wrap(particle.y + particle.driftY * time);
        return {
          x: (beside ? 0.5 + x / 2 : x) * width,
          y: (below ? 0.5 + y / 2 : y) * height,
          radius: particle.radius,
        };
      });
      context.lineWidth = 1;
      points.forEach((point, index) => {
        for (const other of points.slice(index + 1)) {
          const distance = Math.hypot(point.x - other.x, point.y - other.y);
          if (distance > 130) continue;
          context.strokeStyle = `rgba(${theme.ring},${0.26 * (1 - distance / 130)})`;
          context.beginPath();
          context.moveTo(point.x, point.y);
          context.lineTo(other.x, other.y);
          context.stroke();
        }
        circle(point.x, point.y, point.radius, `rgba(${theme.ring},.5)`);
      });
    };

    const drawRings = (seconds: number, cx: number, cy: number, radius: number, front: boolean) => {
      rings.forEach((ring, index) => {
        const tilt = ring.tilt + Math.sin(seconds * 0.18 + index) * 0.07 + pointer.easedX * 0.05;
        const rx = ring.size * radius;
        const ry = rx * ring.squash * (1 + pointer.easedY * 0.1);
        context.lineWidth = ring.width;
        context.strokeStyle = `rgba(${theme.ring},${front ? ring.front : ring.behind})`;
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
          circle(px, py, size * 2.1, `rgba(${theme.ring},.2)`);
          circle(px, py, size, moon || index === 1 ? theme.dots[1] : theme.dots[0]);
        }
      });
    };

    const drawPlanet = (seconds: number, cx: number, cy: number, radius: number) => {
      if (!theme.planet || !theme.letter) return;
      const glow = context.createRadialGradient(cx, cy, radius * 0.9, cx, cy, radius * 1.55);
      glow.addColorStop(0, `rgba(${theme.glow},.42)`);
      glow.addColorStop(1, `rgba(${theme.glow},0)`);
      circle(cx, cy, radius * 1.55, glow);

      const surface = context.createRadialGradient(
        cx - radius * 0.42,
        cy - radius * 0.5,
        radius * 0.1,
        cx,
        cy,
        radius * 1.12,
      );
      theme.planet.forEach((colour, index) => surface.addColorStop(index / 2, colour));
      circle(cx, cy, radius, surface);

      // Same coordinates as the SVG logo, which uses a 100 x 100 box
      const at = (value: number) => ((value - 50) * radius) / 50;
      context.strokeStyle = theme.letter;
      context.lineWidth = (9.3 * radius) / 50;
      context.lineCap = context.lineJoin = "round";
      context.beginPath();
      context.moveTo(cx + at(35), cy + at(70));
      context.lineTo(cx + at(35), cy + at(35));
      context.lineTo(cx + at(65), cy + at(70));
      context.lineTo(cx + at(65), cy + at(38.3));
      context.stroke();

      const pulse = 0.5 + 0.5 * Math.sin(seconds * 1.8);
      circle(
        cx + at(65),
        cy + at(24.9),
        radius * (0.118 + 0.13 * pulse),
        `rgba(157,187,255,${0.28 * (1 - pulse)})`,
      );
      circle(cx + at(65), cy + at(24.9), radius * 0.118, SKY);
    };

    const draw = (time: number) => {
      if (!width) return;
      const seconds = time / 1000;
      context.clearRect(0, 0, width, height);
      pointer.easedX += (pointer.x - pointer.easedX) * 0.05;
      pointer.easedY += (pointer.y - pointer.easedY) * 0.05;
      const [x, y, radius] = position(variant, canvas, width, height);
      const cx = x + pointer.easedX * 9;
      const cy = y + pointer.easedY * 9;
      if (theme.particles) drawParticles(time);
      drawRings(seconds, cx, cy, radius, false);
      drawPlanet(seconds, cx, cy, radius);
      drawRings(seconds, cx, cy, radius, true);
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

    const section = canvas.parentElement;
    const onPointer = (event: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      pointer.x = ((event.clientX - box.left) / box.width) * 2 - 1;
      pointer.y = ((event.clientY - box.top) / box.height) * 2 - 1;
      section?.style.setProperty("--px", pointer.x.toFixed(3));
      section?.style.setProperty("--py", pointer.y.toFixed(3));
    };
    const tracksPointer = variant === "hero" && window.matchMedia("(hover: hover)").matches;
    if (tracksPointer) section?.addEventListener("pointermove", onPointer);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      onScreen.disconnect();
      section?.removeEventListener("pointermove", onPointer);
    };
  }, [variant, calm]);

  return <canvas ref={ref} aria-hidden />;
}

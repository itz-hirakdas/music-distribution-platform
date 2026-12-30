
import { useEffect, useRef } from "react";

export default function Snowfall() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let animationFrame;
    let particles = [];
    let lastTime = 0;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const createParticle = (randomY = true) => ({
      x: Math.random() * width,
      y: randomY ? Math.random() * height : -10,
      radius: Math.random() * 2.4 + 0.6,
      speed: Math.random() * 1.2 + 0.35,
      drift: Math.random() * 0.8 - 0.4,
      opacity: Math.random() * 0.55 + 0.25,
      phase: Math.random() * Math.PI * 2,
      depth: Math.random() * 0.8 + 0.2,
    });

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(
        180,
        Math.max(65, Math.floor((width * height) / 9500))
      );

      particles = Array.from(
        { length: count },
        () => createParticle()
      );
    };

    const draw = (time) => {
      const delta = Math.min((time - lastTime) / 16.67 || 1, 2);
      lastTime = time;

      ctx.clearRect(0, 0, width, height);

      particles.forEach((p) => {
        p.phase += 0.012 * delta;

        p.x += (p.drift + Math.sin(p.phase) * 0.45) * delta;
        p.y += p.speed * delta;

        if (p.y > height + 10) {
          Object.assign(p, createParticle(false));
        }

        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(235, 246, 255, ${p.opacity})`;
        ctx.shadowBlur = p.radius * 4;
        ctx.shadowColor = "rgba(190, 225, 255, 0.8)";
        ctx.fill();
      });

      ctx.shadowBlur = 0;

      if (!reducedMotion) {
        animationFrame = requestAnimationFrame(draw);
      }
    };

    resize();

    if (!reducedMotion) {
      animationFrame = requestAnimationFrame(draw);
    } else {
      draw(0);
    }

    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="apd-snow-canvas"
    />
  );
}

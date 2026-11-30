import React, { useEffect, useRef } from 'react';

interface Star {
  x: number;
  y: number;
  radius: number;
  vx: number;
  vy: number;
  alpha: number;
  alphaSpeed: number;
  color: string;
  isCross: boolean;
}

const PALETTE = [
  '255, 255, 255', // crisp white stars
  '94, 234, 212',  // #5EEAD4 sintropy turquoise
  '45, 212, 191',  // #2DD4BF teal glow
  '230, 201, 155', // #E6C99B warm sand
];

export const StarfieldBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const starCount = Math.min(155, Math.max(80, Math.floor((width * height) / 10000)));
    const stars: Star[] = Array.from({ length: starCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: 0.8 + Math.random() * 1.7,
      vx: (Math.random() - 0.5) * 0.16,
      vy: -0.06 - Math.random() * 0.13,
      alpha: 0.16 + Math.random() * 0.5,
      alphaSpeed: (0.004 + Math.random() * 0.009) * (Math.random() > 0.5 ? 1 : -1),
      color: PALETTE[i % PALETTE.length],
      isCross: i % 5 === 0,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      for (const star of stars) {
        if (!prefersReducedMotion) {
          star.x += star.vx;
          star.y += star.vy;
          star.alpha += star.alphaSpeed;

          if (star.alpha > 0.65 || star.alpha < 0.1) {
            star.alphaSpeed *= -1;
          }
          if (star.y < -10) star.y = height + 10;
          if (star.x < -10) star.x = width + 10;
          if (star.x > width + 10) star.x = -10;
        }

        ctx.fillStyle = `rgba(${star.color}, ${star.alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fill();

        if (star.isCross) {
          ctx.strokeStyle = `rgba(${star.color}, ${(star.alpha * 0.65).toFixed(3)})`;
          ctx.lineWidth = 0.8;
          const arm = star.radius * 3.1;
          ctx.beginPath();
          ctx.moveTo(star.x - arm, star.y);
          ctx.lineTo(star.x + arm, star.y);
          ctx.moveTo(star.x, star.y - arm);
          ctx.lineTo(star.x, star.y + arm);
          ctx.stroke();
        }
      }

      if (!prefersReducedMotion) {
        animationId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      aria-hidden="true"
    />
  );
};

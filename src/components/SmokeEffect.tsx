'use client';

import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  radius: number;
  opacity: number;
}

export default function SmokeEffect() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Match canvas pixel size to its CSS size
    const syncSize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    syncSize();
    window.addEventListener('resize', syncSize);

    const particles: Particle[] = [];
    let animId: number;
    let frame = 0;

    const spawn = () => {
      particles.push({
        x: canvas.width / 2 + (Math.random() - 0.5) * 12,
        y: canvas.height - 4,
        vx: (Math.random() - 0.5) * 0.4,
        vy: -(0.7 + Math.random() * 0.7),
        life: 0,
        maxLife: 110 + Math.random() * 70,
        radius: 5 + Math.random() * 5,
        opacity: 0,
      });
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Spawn a new particle every 5 frames
      if (frame % 5 === 0) spawn();
      frame++;

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life++;
        p.x += p.vx;
        p.y += p.vy;
        // Gentle horizontal drift (Brownian motion)
        p.vx += (Math.random() - 0.5) * 0.06;
        p.radius += 0.18;

        const t = p.life / p.maxLife;
        // Fade in at first 20%, then fade out
        p.opacity = t < 0.2
          ? (t / 0.2) * 0.5
          : (1 - t) * 0.5;

        // Radial gradient for soft, wispy edges
        const grad = ctx.createRadialGradient(
          p.x, p.y, 0,
          p.x, p.y, p.radius
        );
        grad.addColorStop(0, `rgba(220, 193, 179, ${p.opacity})`);
        grad.addColorStop(0.5, `rgba(200, 170, 155, ${p.opacity * 0.5})`);
        grad.addColorStop(1, `rgba(180, 150, 135, 0)`);

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();

        // Remove dead particles
        if (p.life >= p.maxLife || p.y < 0) {
          particles.splice(i, 1);
        }
      }

      animId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', syncSize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'absolute',
        bottom: '12%',
        right: '15%',
        width: '90px',
        height: '240px',
        pointerEvents: 'none',
        zIndex: 15,
      }}
    />
  );
}

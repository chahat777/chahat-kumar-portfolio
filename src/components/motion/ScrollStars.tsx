import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

interface FallingStar {
  x: number;
  y: number;
  size: number;
  speed: number;
  driftX: number;
  alpha: number;
  colorIndex: number;
  trail: number;
  twinklePhase: number;
}

/**
 * Lightweight fixed viewport canvas rendering subtle ambient twinkling stars
 * and smooth scroll-reactive falling/rising star streaks.
 * - Zero heavy libraries, DPR-capped at 2
 * - Automatically respects prefers-reduced-motion and pauses when tab is hidden
 * - Adapts opacity gracefully for dark & light themes
 */
export function ScrollStars() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let isDark = true;

    let lastScrollY = window.scrollY;
    let scrollVelocity = 0;
    let targetVelocity = 0;

    const paletteDark = ['245, 247, 255', '91, 140, 255', '152, 117, 255'];
    const paletteLight = ['37, 99, 235', '124, 58, 237', '71, 85, 105'];

    const stars: FallingStar[] = [];
    const bursts: FallingStar[] = [];

    const readTheme = () => {
      const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
      const val = meta?.content;
      if (val === 'light') isDark = false;
      else if (val === 'dark') isDark = true;
      else isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    };

    const createStar = (randomY = true, direction = 1): FallingStar => ({
      x: Math.random() * width,
      y: randomY ? Math.random() * height : direction >= 0 ? -12 : height + 12,
      size: Math.random() * 1.6 + 0.7,
      speed: Math.random() * 0.45 + 0.18,
      driftX: (Math.random() - 0.5) * 0.25,
      alpha: Math.random() * 0.5 + 0.25,
      colorIndex: Math.floor(Math.random() * 3),
      trail: 0,
      twinklePhase: Math.random() * Math.PI * 2,
    });

    const spawnScrollBurst = (delta: number) => {
      const count = Math.min(4, Math.max(1, Math.floor(Math.abs(delta) / 28)));
      const dir = delta >= 0 ? 1 : -1;
      for (let i = 0; i < count; i++) {
        if (bursts.length >= 26) bursts.shift();
        bursts.push({
          x: Math.random() * width,
          y: dir > 0 ? Math.random() * height * 0.55 - 20 : height * 0.45 + Math.random() * height * 0.55 + 20,
          size: Math.random() * 1.9 + 1.0,
          speed: (Math.random() * 1.8 + 1.4) * dir,
          driftX: (Math.random() - 0.5) * 0.9,
          alpha: Math.random() * 0.55 + 0.4,
          colorIndex: i % 3,
          trail: Math.min(48, Math.max(16, Math.abs(delta) * 0.48)),
          twinklePhase: 0,
        });
      }
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const starCount = width < 768 ? 22 : 38;
      if (stars.length === 0) {
        for (let i = 0; i < starCount; i++) {
          stars.push(createStar(true));
        }
      }
    };

    const onScroll = () => {
      const nowY = window.scrollY;
      const delta = nowY - lastScrollY;
      lastScrollY = nowY;
      if (Math.abs(delta) < 1) return;

      const clamped = Math.max(-55, Math.min(55, delta));
      targetVelocity = clamped * 0.24;
      if (Math.abs(delta) > 10) {
        spawnScrollBurst(delta);
      }
    };

    const drawStarDot = (x: number, y: number, r: number, rgb: string, a: number) => {
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${rgb}, ${a.toFixed(3)})`;
      ctx.fill();
    };

    let t = 0;
    const render = () => {
      t += 0.025;
      readTheme();
      ctx.clearRect(0, 0, width, height);

      // Smooth damping on scroll velocity
      scrollVelocity += (targetVelocity - scrollVelocity) * 0.16;
      targetVelocity *= 0.84;

      const palette = isDark ? paletteDark : paletteLight;
      const themeScale = isDark ? 0.78 : 0.36;
      const absVel = Math.abs(scrollVelocity);

      // 1. Ambient drifting twinkling stars (react gently to scroll direction)
      for (const s of stars) {
        const moveY = s.speed + scrollVelocity * (0.45 + s.size * 0.35);
        s.y += moveY;
        s.x += s.driftX;

        if (s.y > height + 16) {
          s.y = -12;
          s.x = Math.random() * width;
        } else if (s.y < -16) {
          s.y = height + 12;
          s.x = Math.random() * width;
        }
        if (s.x > width + 10) s.x = -10;
        if (s.x < -10) s.x = width + 10;

        const twinkle = 0.72 + Math.sin(t + s.twinklePhase) * 0.28;
        const alpha = s.alpha * twinkle * themeScale;
        const rgb = palette[s.colorIndex];

        // Short elegant streak when actively scrolling
        if (absVel > 0.35) {
          const streakLen = Math.min(34, Math.abs(moveY) * 2.8);
          const dir = moveY >= 0 ? -1 : 1;
          const grad = ctx.createLinearGradient(s.x, s.y, s.x, s.y + dir * streakLen);
          grad.addColorStop(0, `rgba(${rgb}, ${Math.min(0.85, alpha * 1.15).toFixed(3)})`);
          grad.addColorStop(1, `rgba(${rgb}, 0)`);
          ctx.beginPath();
          ctx.moveTo(s.x, s.y);
          ctx.lineTo(s.x, s.y + dir * streakLen);
          ctx.strokeStyle = grad;
          ctx.lineWidth = s.size * 0.9;
          ctx.lineCap = 'round';
          ctx.stroke();
        }

        drawStarDot(s.x, s.y, s.size, rgb, alpha);
      }

      // 2. Scroll-triggered shooting star bursts with soft glowing tails
      for (let i = bursts.length - 1; i >= 0; i--) {
        const b = bursts[i];
        b.y += b.speed * 3.2 + scrollVelocity * 0.85;
        b.x += b.driftX;
        b.alpha *= 0.945;

        if (b.alpha < 0.03 || b.y < -80 || b.y > height + 80) {
          bursts.splice(i, 1);
          continue;
        }

        const rgb = palette[b.colorIndex];
        const a = b.alpha * themeScale;
        const dir = b.speed >= 0 ? -1 : 1;
        const tailX = b.x - b.driftX * (b.trail * 0.45);
        const tailY = b.y + dir * b.trail;

        const grad = ctx.createLinearGradient(b.x, b.y, tailX, tailY);
        grad.addColorStop(0, `rgba(${rgb}, ${Math.min(0.95, a * 1.1).toFixed(3)})`);
        grad.addColorStop(0.35, `rgba(${rgb}, ${(a * 0.45).toFixed(3)})`);
        grad.addColorStop(1, `rgba(${rgb}, 0)`);

        ctx.beginPath();
        ctx.moveTo(b.x, b.y);
        ctx.lineTo(tailX, tailY);
        ctx.strokeStyle = grad;
        ctx.lineWidth = b.size * 0.95;
        ctx.lineCap = 'round';
        ctx.stroke();

        // Crisp star head
        drawStarDot(b.x, b.y, b.size * 1.1, rgb, Math.min(1, a * 1.15));
      }

      rafId = requestAnimationFrame(render);
    };

    const onVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(rafId);
      } else {
        rafId = requestAnimationFrame(render);
      }
    };

    resize();
    rafId = requestAnimationFrame(render);

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none z-[15]"
    />
  );
}

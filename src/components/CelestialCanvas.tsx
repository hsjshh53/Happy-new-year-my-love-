import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';

export interface CelestialCanvasHandle {
  launchCelebration: () => void;
  launchBurst: (originXRatio?: number, originYRatio?: number, count?: number) => void;
  launchConfetti: () => void;
}

interface Star {
  x: number;
  y: number;
  radius: number;
  baseAlpha: number;
  twinkleSpeed: number;
  twinklePhase: number;
  color: string;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  life: number;
  maxLife: number;
}

interface Rocket {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetY: number;
  trail: { x: number; y: number }[];
  color: string;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
  drag: number;
  gravity: number;
  twinkle: boolean;
}

interface ConfettiPiece {
  x: number;
  y: number;
  vx: number;
  vy: number;
  width: number;
  height: number;
  rotation: number;
  rotationSpeed: number;
  tiltPhase: number;
  tiltSpeed: number;
  life: number;
  maxLife: number;
  color: string;
}

const STAR_COLORS = ['#f7f3eb', '#f5e7c8', '#d8b878', '#dbe6fa', '#efeae0'];
const FIREWORK_COLORS = ['#f6e3b3', '#e8c77b', '#d8b878', '#fff5dc', '#cfa455'];
const CONFETTI_COLORS = ['#f6e3b3', '#e6c57a', '#d8b878', '#c69e52', '#fbf3df'];

export const CelestialCanvas = forwardRef<CelestialCanvasHandle>(
  function CelestialCanvas(_, ref) {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const rocketsRef = useRef<Rocket[]>([]);
    const sparksRef = useRef<Spark[]>([]);
    const confettiRef = useRef<ConfettiPiece[]>([]);
    const shootingRef = useRef<ShootingStar | null>(null);
    const sizeRef = useRef({ width: 0, height: 0 });
    const timersRef = useRef<number[]>([]);
    const reducedMotionRef = useRef(false);

    const spawnBurst = (cx: number, cy: number, sparkCount = 64) => {
      const primaryColor =
        FIREWORK_COLORS[Math.floor(Math.random() * FIREWORK_COLORS.length)];
      const secondaryColor =
        FIREWORK_COLORS[Math.floor(Math.random() * FIREWORK_COLORS.length)];

      // Inner crisp halo ring
      const ringCount = Math.floor(sparkCount * 0.28);
      for (let i = 0; i < ringCount; i++) {
        const angle = (Math.PI * 2 * i) / ringCount + Math.random() * 0.08;
        const speed = 1.05 + Math.random() * 0.55;
        sparksRef.current.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 0,
          maxLife: 48 + Math.random() * 24,
          size: 1.3 + Math.random() * 0.9,
          color: '#fff6e0',
          drag: 0.96,
          gravity: 0.018,
          twinkle: true,
        });
      }

      // Outer golden willow rays
      for (let i = 0; i < sparkCount; i++) {
        const angle = (Math.PI * 2 * i) / sparkCount + (Math.random() - 0.5) * 0.16;
        const speed = 1.7 + Math.random() * 2.9;
        const usePrimary = Math.random() < 0.65;
        sparksRef.current.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 0,
          maxLife: 72 + Math.random() * 48,
          size: 1.2 + Math.random() * 1.5,
          color: usePrimary ? primaryColor : secondaryColor,
          drag: 0.965,
          gravity: 0.032,
          twinkle: Math.random() < 0.45,
        });
      }
    };

    const spawnRocket = (startXRatio?: number, targetYRatio?: number) => {
      const { width, height } = sizeRef.current;
      if (width === 0 || height === 0) return;

      const x =
        startXRatio !== undefined
          ? width * startXRatio
          : width * (0.14 + Math.random() * 0.72);
      const targetY =
        targetYRatio !== undefined
          ? height * targetYRatio
          : height * (0.14 + Math.random() * 0.28);

      const distance = Math.max(120, height - targetY);
      const vy = -Math.sqrt(2 * 0.055 * distance) * (0.98 + Math.random() * 0.05);

      rocketsRef.current.push({
        x,
        y: height + 10,
        vx: (Math.random() - 0.5) * 0.75,
        vy,
        targetY,
        trail: [],
        color: FIREWORK_COLORS[Math.floor(Math.random() * FIREWORK_COLORS.length)],
      });
    };

    useImperativeHandle(ref, () => ({
      launchCelebration() {
        const { width, height } = sizeRef.current;
        if (width === 0 || height === 0) return;

        if (reducedMotionRef.current) {
          spawnBurst(width * 0.5, height * 0.3, 36);
          return;
        }

        // Opening celebratory volley staggered gracefully
        const schedule: { delay: number; x: number; y: number }[] = [
          { delay: 0, x: 0.5, y: 0.24 },
          { delay: 260, x: 0.26, y: 0.3 },
          { delay: 520, x: 0.74, y: 0.28 },
          { delay: 980, x: 0.4, y: 0.2 },
          { delay: 1320, x: 0.64, y: 0.25 },
          { delay: 1850, x: 0.32, y: 0.22 },
          { delay: 2200, x: 0.56, y: 0.19 },
        ];

        schedule.forEach((shot) => {
          const id = window.setTimeout(() => {
            spawnRocket(shot.x, shot.y);
          }, shot.delay);
          timersRef.current.push(id);
        });
      },

      launchBurst(originXRatio = 0.5, originYRatio = 0.35, count = 42) {
        const { width, height } = sizeRef.current;
        if (width === 0 || height === 0) return;
        spawnBurst(width * originXRatio, height * originYRatio, count);
      },

      launchConfetti() {
        const { width, height } = sizeRef.current;
        if (width === 0 || height === 0) return;

        const pieceCount = reducedMotionRef.current ? 30 : 88;
        const originX = width * 0.5;
        const originY = height * 0.42;

        for (let i = 0; i < pieceCount; i++) {
          const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.15;
          const speed = 2.6 + Math.random() * 5.2;
          confettiRef.current.push({
            x: originX + (Math.random() - 0.5) * Math.min(220, width * 0.36),
            y: originY + (Math.random() - 0.5) * 40,
            vx: Math.cos(angle) * speed * (0.7 + Math.random() * 0.6),
            vy: Math.sin(angle) * speed - Math.random() * 1.4,
            width: 4 + Math.random() * 5.5,
            height: 2.2 + Math.random() * 3.4,
            rotation: Math.random() * Math.PI * 2,
            rotationSpeed: (Math.random() - 0.5) * 0.14,
            tiltPhase: Math.random() * Math.PI * 2,
            tiltSpeed: 0.06 + Math.random() * 0.08,
            life: 0,
            maxLife: 165 + Math.random() * 115,
            color:
              CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
          });
        }
      },
    }));

    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
      reducedMotionRef.current = mediaQuery.matches;
      const handleMotionChange = (e: MediaQueryListEvent) => {
        reducedMotionRef.current = e.matches;
      };
      mediaQuery.addEventListener('change', handleMotionChange);

      let stars: Star[] = [];
      let rafId = 0;
      let frameTime = 0;
      let nextShootingStar = 420 + Math.random() * 520;
      let nextAmbientRocket = 340 + Math.random() * 280;

      const buildStars = (width: number, height: number) => {
        const area = width * height;
        const count = Math.min(240, Math.max(95, Math.floor(area / 5600)));
        stars = Array.from({ length: count }, () => {
          const isHeroStar = Math.random() < 0.08;
          return {
            x: Math.random() * width,
            y: Math.random() * height,
            radius: isHeroStar
              ? 1.25 + Math.random() * 0.75
              : 0.45 + Math.random() * 0.95,
            baseAlpha: isHeroStar
              ? 0.58 + Math.random() * 0.36
              : 0.22 + Math.random() * 0.52,
            twinkleSpeed: 0.006 + Math.random() * 0.018,
            twinklePhase: Math.random() * Math.PI * 2,
            color: STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)],
          };
        });
      };

      const resize = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const width = window.innerWidth;
        const height = window.innerHeight;
        sizeRef.current = { width, height };
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        buildStars(width, height);
      };

      resize();
      window.addEventListener('resize', resize);

      const render = () => {
        const { width, height } = sizeRef.current;
        frameTime += 1;

        // Deep midnight navy atmospheric base
        ctx.fillStyle = '#060b18';
        ctx.fillRect(0, 0, width, height);

        // Very subtle celestial horizon glow (midnight blue, restrained)
        const glow = ctx.createRadialGradient(
          width * 0.5,
          height * 0.28,
          0,
          width * 0.5,
          height * 0.35,
          Math.max(width, height) * 0.75,
        );
        glow.addColorStop(0, 'rgba(20, 34, 68, 0.42)');
        glow.addColorStop(0.55, 'rgba(10, 18, 40, 0.16)');
        glow.addColorStop(1, 'rgba(6, 11, 24, 0)');
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, width, height);

        // Starry field
        for (let i = 0; i < stars.length; i++) {
          const s = stars[i];
          const twinkle = reducedMotionRef.current
            ? 1
            : 0.72 + 0.28 * Math.sin(frameTime * s.twinkleSpeed + s.twinklePhase);
          ctx.globalAlpha = s.baseAlpha * twinkle;
          ctx.fillStyle = s.color;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
          ctx.fill();

          if (s.radius > 1.45) {
            ctx.globalAlpha = s.baseAlpha * twinkle * 0.22;
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.radius * 3.1, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.globalAlpha = 1;

        // Occasional delicate shooting star
        if (!reducedMotionRef.current) {
          if (!shootingRef.current && frameTime >= nextShootingStar) {
            const fromLeft = Math.random() < 0.6;
            shootingRef.current = {
              x: fromLeft ? width * (0.05 + Math.random() * 0.4) : width * (0.55 + Math.random() * 0.4),
              y: height * (0.04 + Math.random() * 0.26),
              vx: fromLeft ? 5.6 + Math.random() * 2.2 : -(5.6 + Math.random() * 2.2),
              vy: 2.1 + Math.random() * 1.1,
              length: 75 + Math.random() * 45,
              life: 0,
              maxLife: 48,
            };
            nextShootingStar = frameTime + 620 + Math.random() * 720;
          }

          const ss = shootingRef.current;
          if (ss) {
            ss.x += ss.vx;
            ss.y += ss.vy;
            ss.life += 1;
            const p = ss.life / ss.maxLife;
            const alpha = Math.sin(p * Math.PI) * 0.62;
            const grad = ctx.createLinearGradient(
              ss.x,
              ss.y,
              ss.x - ss.vx * (ss.length / 8),
              ss.y - ss.vy * (ss.length / 8),
            );
            grad.addColorStop(0, `rgba(246, 227, 179, ${alpha})`);
            grad.addColorStop(1, 'rgba(246, 227, 179, 0)');
            ctx.strokeStyle = grad;
            ctx.lineWidth = 1.25;
            ctx.beginPath();
            ctx.moveTo(ss.x, ss.y);
            ctx.lineTo(
              ss.x - ss.vx * (ss.length / 8),
              ss.y - ss.vy * (ss.length / 8),
            );
            ctx.stroke();

            if (ss.life >= ss.maxLife) {
              shootingRef.current = null;
            }
          }

          // Subtle ambient single golden firework in the distant sky
          if (frameTime >= nextAmbientRocket && rocketsRef.current.length < 2) {
            spawnRocket();
            nextAmbientRocket = frameTime + 360 + Math.random() * 340;
          }
        }

        // Rockets rising
        for (let i = rocketsRef.current.length - 1; i >= 0; i--) {
          const r = rocketsRef.current[i];
          r.trail.push({ x: r.x, y: r.y });
          if (r.trail.length > 14) r.trail.shift();

          r.x += r.vx;
          r.y += r.vy;
          r.vy += 0.055;

          for (let t = 0; t < r.trail.length; t++) {
            const pt = r.trail[t];
            const ratio = t / r.trail.length;
            ctx.globalAlpha = ratio * 0.55;
            ctx.fillStyle = r.color;
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, 1.3 * ratio + 0.35, 0, Math.PI * 2);
            ctx.fill();
          }

          ctx.globalAlpha = 0.92;
          ctx.fillStyle = '#fff5dc';
          ctx.beginPath();
          ctx.arc(r.x, r.y, 1.9, 0, Math.PI * 2);
          ctx.fill();

          if (r.y <= r.targetY || r.vy >= -0.4) {
            spawnBurst(r.x, r.y, 52 + Math.floor(Math.random() * 24));
            rocketsRef.current.splice(i, 1);
          }
        }

        // Firework sparks (additive light bloom)
        if (sparksRef.current.length > 0) {
          ctx.save();
          ctx.globalCompositeOperation = 'lighter';
          for (let i = sparksRef.current.length - 1; i >= 0; i--) {
            const sp = sparksRef.current[i];
            sp.vx *= sp.drag;
            sp.vy *= sp.drag;
            sp.vy += sp.gravity;
            sp.x += sp.vx;
            sp.y += sp.vy;
            sp.life += 1;

            const ratio = 1 - sp.life / sp.maxLife;
            if (ratio <= 0) {
              sparksRef.current.splice(i, 1);
              continue;
            }

            const flicker = sp.twinkle
              ? 0.55 + 0.45 * Math.sin(sp.life * 0.65)
              : 1;
            const alpha = Math.pow(ratio, 1.35) * flicker;

            ctx.globalAlpha = alpha * 0.25;
            ctx.fillStyle = sp.color;
            ctx.beginPath();
            ctx.arc(sp.x, sp.y, sp.size * 2.8, 0, Math.PI * 2);
            ctx.fill();

            ctx.globalAlpha = alpha * 0.9;
            ctx.beginPath();
            ctx.arc(sp.x, sp.y, sp.size * ratio + 0.3, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }

        // Subtle golden confetti
        if (confettiRef.current.length > 0) {
          for (let i = confettiRef.current.length - 1; i >= 0; i--) {
            const c = confettiRef.current[i];
            c.vx *= 0.985;
            c.vy += 0.048;
            if (c.vy > 2.2) c.vy = 2.2;
            c.x += c.vx + Math.sin(c.tiltPhase) * 0.35;
            c.y += c.vy;
            c.rotation += c.rotationSpeed;
            c.tiltPhase += c.tiltSpeed;
            c.life += 1;

            const ratio = 1 - c.life / c.maxLife;
            if (ratio <= 0 || c.y > height + 30) {
              confettiRef.current.splice(i, 1);
              continue;
            }

            const flip = Math.cos(c.tiltPhase);
            ctx.save();
            ctx.translate(c.x, c.y);
            ctx.rotate(c.rotation);
            ctx.scale(1, flip);
            ctx.globalAlpha = Math.min(1, ratio * 1.45) * 0.88;
            ctx.fillStyle = c.color;
            ctx.fillRect(-c.width / 2, -c.height / 2, c.width, c.height);
            ctx.restore();
          }
        }

        ctx.globalAlpha = 1;
        rafId = window.requestAnimationFrame(render);
      };

      rafId = window.requestAnimationFrame(render);

      return () => {
        window.cancelAnimationFrame(rafId);
        window.removeEventListener('resize', resize);
        mediaQuery.removeEventListener('change', handleMotionChange);
        timersRef.current.forEach((id) => window.clearTimeout(id));
        timersRef.current = [];
      };
    }, []);

    return (
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 h-full w-full"
      />
    );
  },
);

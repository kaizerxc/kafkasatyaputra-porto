import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const BUBBLES = [
  { id: 1, left: '7%', size: 6, duration: '18s', delay: '0s', drift: '14px' },
  { id: 2, left: '16%', size: 10, duration: '24s', delay: '-6s', drift: '-18px' },
  { id: 3, left: '28%', size: 5, duration: '15s', delay: '-3s', drift: '10px' },
  { id: 4, left: '41%', size: 8, duration: '22s', delay: '-11s', drift: '-14px' },
  { id: 5, left: '58%', size: 7, duration: '19s', delay: '-4s', drift: '20px' },
  { id: 6, left: '72%', size: 11, duration: '26s', delay: '-14s', drift: '-16px' },
  { id: 7, left: '84%', size: 6, duration: '17s', delay: '-8s', drift: '12px' },
  { id: 8, left: '93%', size: 9, duration: '21s', delay: '-2s', drift: '-12px' },
];

const FISH_SCHOOLS = [
  { id: 'school-1', top: '26%', direction: 'right', duration: '44s', delay: '-8s', scale: 0.9, opacity: 0.22 },
  { id: 'school-2', top: '62%', direction: 'left', duration: '52s', delay: '-21s', scale: 0.72, opacity: 0.16 },
  { id: 'school-3', top: '82%', direction: 'right', duration: '60s', delay: '-34s', scale: 0.65, opacity: 0.14 },
];

function FishSchoolSvg({ scale = 1 }) {
  return (
    <svg
      width={140 * scale}
      height={54 * scale}
      viewBox="0 0 140 54"
      fill="none"
      aria-hidden="true"
    >
      {/* Lead fish */}
      <path
        d="M96 22C105 16 116 17 124 22C116 27 105 28 96 22ZM96 22L88 17V27L96 22Z"
        fill="#21D4E5"
      />
      {/* Mid fish */}
      <path
        d="M64 14C71 10 80 10.5 86 14C80 17.5 71 18 64 14ZM64 14L58 10V18L64 14Z"
        fill="#36E0C2"
      />
      {/* Lower fish */}
      <path
        d="M72 34C79 30 88 30.5 94 34C88 37.5 79 38 72 34ZM72 34L66 30V38L72 34Z"
        fill="#0878C9"
      />
      {/* Trailing fish */}
      <path
        d="M36 25C42 21.5 49 22 54 25C49 28 42 28.5 36 25ZM36 25L31 22V28L36 25Z"
        fill="#8CA8B9"
      />
      <path
        d="M18 16C23 13 28 13.5 32 16C28 18.5 23 19 18 16ZM18 16L14 13.5V18.5L18 16Z"
        fill="#21D4E5"
      />
    </svg>
  );
}

/**
 * Ambient deep-ocean visual backdrop:
 * - Layered ocean depth gradients & gentle underwater fog
 * - Moving caustic light beams
 * - Lightweight canvas plankton & bioluminescent motes (pauses when hidden or motion paused)
 * - Small distant schools of fish, occasional manta ray silhouette, drifting jellyfish, rising bubbles
 */
export default function OceanBackdrop({ motionPaused }) {
  const canvasRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const isMotionActive = !prefersReducedMotion && !motionPaused;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const particleCount = width < 768 ? 26 : 48;
    const particles = Array.from({ length: particleCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.9 + Math.random() * 1.9,
      vx: (Math.random() - 0.5) * 0.16,
      vy: -0.08 - Math.random() * 0.18,
      phase: i * 0.7,
      color: i % 3 === 0 ? '54, 224, 194' : i % 2 === 0 ? '33, 212, 229' : '234, 248, 255',
    }));

    const drawFrame = (time = 0) => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        if (isMotionActive) {
          p.x += p.vx + Math.sin(time * 0.0005 + p.phase) * 0.08;
          p.y += p.vy;
          if (p.y < -10) {
            p.y = height + 10;
            p.x = Math.random() * width;
          }
          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
        }
        const alpha = 0.18 + 0.24 * Math.sin(time * 0.0012 + p.phase);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, ${Math.max(0.1, alpha)})`;
        ctx.fill();
      }
    };

    if (!isMotionActive) {
      drawFrame(0);
      return () => {
        window.removeEventListener('resize', resize);
      };
    }

    let lastTime = 0;
    const loop = (timestamp) => {
      if (!document.hidden && timestamp - lastTime >= 32) {
        lastTime = timestamp;
        drawFrame(timestamp);
      }
      animationFrameId = window.requestAnimationFrame(loop);
    };

    animationFrameId = window.requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('resize', resize);
      window.cancelAnimationFrame(animationFrameId);
    };
  }, [isMotionActive]);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-0 overflow-hidden ${
        isMotionActive ? 'motion-active' : ''
      }`}
    >
      {/* Layered deep-ocean depth gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 90% 55% at 50% -8%, rgba(8, 120, 201, 0.34) 0%, rgba(6, 22, 38, 0.65) 48%, #020B16 100%)',
        }}
      />

      {/* Moving surface caustic light rays */}
      <div
        className="ocean-caustic-anim absolute -top-32 left-1/4 h-[65vh] w-[55vw] rounded-full blur-3xl"
        style={{
          background:
            'conic-gradient(from 165deg at 50% 0%, transparent 0deg, rgba(33, 212, 229, 0.14) 24deg, transparent 48deg, rgba(8, 120, 201, 0.18) 72deg, transparent 105deg, rgba(54, 224, 194, 0.12) 130deg, transparent 165deg)',
        }}
      />

      {/* Gentle underwater fog bands */}
      <div
        className="absolute inset-x-0 top-[38%] h-[42vh] opacity-45 blur-3xl"
        style={{
          background:
            'radial-gradient(ellipse 80% 50% at 20% 50%, rgba(8, 120, 201, 0.14), transparent 70%), radial-gradient(ellipse 70% 50% at 82% 55%, rgba(33, 212, 229, 0.08), transparent 70%)',
        }}
      />

      {/* Occasional distant manta ray silhouette */}
      <motion.div
        className="absolute top-[52%] opacity-[0.09]"
        initial={{ x: '-22vw', y: 12 }}
        animate={
          isMotionActive
            ? {
                x: ['-22vw', '115vw'],
                y: [16, -24, 10, -14],
              }
            : { x: '18vw', y: 0 }
        }
        transition={
          isMotionActive
            ? {
                duration: 64,
                repeat: Infinity,
                ease: 'linear',
              }
            : { duration: 0 }
        }
      >
        <svg width="240" height="120" viewBox="0 0 240 120" fill="none">
          <path
            d="M14 58C48 44 82 22 124 8C136 28 156 44 202 56C162 66 138 78 122 104C92 84 56 72 14 58Z"
            fill="#21D4E5"
          />
          <path
            d="M14 58C6 61 0 64 -10 66"
            stroke="#21D4E5"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </motion.div>

      {/* Ambient drifting bioluminescent jellyfish (lower left deep layer) */}
      <motion.div
        className="absolute bottom-[14%] left-[4%] hidden opacity-30 sm:block"
        animate={
          isMotionActive
            ? { y: [0, -18, 0], x: [0, 8, 0] }
            : { y: 0, x: 0 }
        }
        transition={
          isMotionActive
            ? { duration: 11, repeat: Infinity, ease: 'easeInOut' }
            : { duration: 0 }
        }
      >
        <svg width="96" height="140" viewBox="0 0 96 140" fill="none">
          <defs>
            <radialGradient id="ambient-jelly" cx="50%" cy="35%" r="60%">
              <stop offset="0%" stopColor="#36E0C2" stopOpacity="0.65" />
              <stop offset="70%" stopColor="#0878C9" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#020B16" stopOpacity="0" />
            </radialGradient>
          </defs>
          <path
            d="M16 52C16 27 30 14 48 14C66 14 80 27 80 52C68 58 28 58 16 52Z"
            fill="url(#ambient-jelly)"
            stroke="#21D4E5"
            strokeOpacity="0.45"
            strokeWidth="1.2"
          />
          <path
            d="M32 56C30 78 36 96 31 124M44 57C46 82 41 104 46 130M56 57C54 80 61 102 55 126M66 55C69 76 63 94 68 118"
            stroke="#21D4E5"
            strokeOpacity="0.35"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </svg>
      </motion.div>

      {/* Small distant schools of fish */}
      {FISH_SCHOOLS.map((school) => (
        <div
          key={school.id}
          className={
            school.direction === 'right'
              ? 'ocean-fish-right absolute left-0'
              : 'ocean-fish-left absolute left-0'
          }
          style={{
            top: school.top,
            opacity: school.opacity,
            '--fish-duration': school.duration,
            '--fish-delay': school.delay,
          }}
        >
          <FishSchoolSvg scale={school.scale} />
        </div>
      ))}

      {/* Slowly rising bubbles */}
      {BUBBLES.map((b) => (
        <div
          key={b.id}
          className="ocean-bubble-anim absolute -bottom-8 rounded-full border border-[#EAF8FF]/30 bg-[#21D4E5]/10"
          style={{
            left: b.left,
            width: `${b.size}px`,
            height: `${b.size}px`,
            '--bubble-duration': b.duration,
            '--bubble-delay': b.delay,
            '--bubble-drift': b.drift,
          }}
        />
      ))}

      {/* Subtle plankton & glowing marine motes canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}

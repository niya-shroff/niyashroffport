import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Particle {
  id: number;
  angle: number;
  distance: number;
  scale: number;
  rotation: number;
  color: string;
  isSmiley: boolean;
  delay: number;
}

const COLORS = [
  'text-coral',
  'text-lavender',
  'text-pink',
  'text-skyBlue',
  'text-mint',
  'text-butterYellow',
];

const BG_COLORS = [
  'bg-coral',
  'bg-lavender',
  'bg-pink',
  'bg-skyBlue',
  'bg-mint',
  'bg-butterYellow',
];

const SESSION_KEY = 'niya_smiley_intro_seen';

const SmileyIntro = () => {
  const [visible, setVisible] = useState(() => {
    try {
      return !sessionStorage.getItem(SESSION_KEY);
    } catch {
      return true;
    }
  });
  const [exploding, setExploding] = useState(false);

  const particles = useMemo<Particle[]>(() => {
    return Array.from({ length: 36 }, (_, i) => {
      const angle = (i / 36) * Math.PI * 2 + (i % 3) * 0.12;
      const distance = 180 + (i % 5) * 95;
      return {
        id: i,
        angle,
        distance,
        scale: 0.7 + (i % 4) * 0.45,
        rotation: (i % 2 === 0 ? 1 : -1) * (180 + (i % 5) * 90),
        color: i % 2 === 0 ? COLORS[i % COLORS.length] : BG_COLORS[i % BG_COLORS.length],
        isSmiley: i % 2 === 0,
        delay: (i % 4) * 0.02,
      };
    });
  }, []);

  const dismiss = () => {
    try {
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // ignore storage errors
    }
    setVisible(false);
  };

  const triggerExplosion = () => {
    if (exploding) return;
    setExploding(true);
    setTimeout(() => {
      dismiss();
    }, 850);
  };

  useEffect(() => {
    if (!visible) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        triggerExplosion();
      } else if (e.key === 'Escape') {
        dismiss();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [visible, exploding]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: exploding ? 0 : 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: exploding ? 0.55 : 0.3, delay: exploding ? 0.35 : 0 }}
          className="fixed inset-0 z-[70] flex flex-col items-center justify-center bg-background/95 dark:bg-[#0B0F19]/95 backdrop-blur-xl select-none overflow-hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Welcome intro"
        >
          {/* Ambient pastel glow */}
          <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
            <motion.div
              animate={exploding ? { scale: 3.5, opacity: 0 } : { scale: [1, 1.12, 1], opacity: [0.35, 0.55, 0.35] }}
              transition={exploding ? { duration: 0.65, ease: 'easeOut' } : { duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="w-72 h-72 md:w-96 md:h-96 rounded-full bg-gradient-to-tr from-coral/30 via-pink/25 to-lavender/30 blur-3xl"
            />
          </div>

          {/* Skip button */}
          <button
            type="button"
            onClick={dismiss}
            className="absolute top-6 right-6 font-mono text-xs uppercase tracking-widest text-slate-500 dark:text-slate-400 hover:text-coral transition-colors px-3 py-1.5 rounded-lg border border-black/10 dark:border-white/10 bg-white/50 dark:bg-white/5"
          >
            Skip
          </button>

          {/* Center Giant Smiley + Explosion Particles */}
          <div className="relative flex items-center justify-center">
            {exploding &&
              particles.map((p) => {
                const x = Math.cos(p.angle) * p.distance;
                const y = Math.sin(p.angle) * p.distance;
                return (
                  <motion.span
                    key={p.id}
                    initial={{ x: 0, y: 0, scale: 0.3, opacity: 1, rotate: 0 }}
                    animate={{ x, y, scale: p.scale, opacity: 0, rotate: p.rotation }}
                    transition={{
                      duration: 0.8,
                      delay: p.delay,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className={`absolute pointer-events-none ${
                      p.isSmiley
                        ? `${p.color} text-3xl md:text-5xl font-sans`
                        : `${p.color} w-3.5 h-3.5 rounded-full`
                    }`}
                  >
                    {p.isSmiley ? '☻' : ''}
                  </motion.span>
                );
              })}

            <motion.button
              type="button"
              onClick={triggerExplosion}
              aria-label="Click smiley to enter portfolio"
              initial={{ scale: 0.85, opacity: 0 }}
              animate={
                exploding
                  ? { scale: [1, 1.35, 0], rotate: [0, -12, 24], opacity: [1, 1, 0] }
                  : { scale: 1, opacity: 1, y: [0, -10, 0] }
              }
              transition={
                exploding
                  ? { duration: 0.35, ease: 'easeOut' }
                  : {
                      opacity: { duration: 0.45 },
                      scale: { duration: 0.45 },
                      y: { duration: 3.2, repeat: Infinity, ease: 'easeInOut' },
                    }
              }
              whileHover={!exploding ? { scale: 1.08, rotate: 6 } : undefined}
              whileTap={!exploding ? { scale: 0.9 } : undefined}
              className="relative z-10 text-[130px] sm:text-[170px] md:text-[210px] leading-none text-coral dark:text-lavender drop-shadow-[0_12px_35px_rgba(255,138,118,0.3)] cursor-pointer focus:outline-none"
            >
              ☻
            </motion.button>
          </div>

          {/* Prompt */}
          <motion.div
            animate={{ opacity: exploding ? 0 : 1, y: exploding ? 12 : 0 }}
            transition={{ duration: 0.25 }}
            className="mt-6 text-center space-y-2 px-6"
          >
            <p className="font-serif text-xl md:text-2xl font-semibold text-ink dark:text-white tracking-tight">
              Niya Shroff
            </p>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
              Click the smiley to enter
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SmileyIntro;

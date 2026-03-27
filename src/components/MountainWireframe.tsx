import { useMemo } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

export function MountainWireframe() {
  const { scrollYProgress } = useScroll();
  const rotateY = useTransform(scrollYProgress, [0, 1], ['-14deg', '14deg']);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.6, 1], [0.18, 0.35, 0.22, 0.05]);

  const mountainPath = useMemo(
    () => [
      'M32 220 L120 120 L196 186 L284 100 L360 178 L430 110 L512 170 L600 98 L688 170 L780 118 L844 180 L932 130 L1024 198',
      'M24 240 L104 180 L182 212 L262 150 L336 210 L410 148 L480 214 L560 132 L636 190 L714 150 L782 198 L856 164 L940 210',
    ],
    []
  );

  return (
    <motion.div
      className="fixed inset-x-0 top-12 z-0 pointer-events-none overflow-visible"
      style={{ rotateY, opacity, perspective: 900 }}
    >
      <div className="mx-auto w-full max-w-6xl px-6">
        <svg viewBox="0 0 1080 280" className="w-full h-[280px] opacity-90">
          <defs>
            <linearGradient id="mountainWire" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.32" />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="1.5" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <g stroke="url(#mountainWire)" strokeWidth="1.2" fill="none" filter="url(#glow)">
            <path d={mountainPath[0]} strokeOpacity="0.8" />
            <path d={mountainPath[1]} strokeOpacity="0.55" />
            <path d="M36 204 L128 148 L228 194 L324 132 L408 192 L512 146 L608 196 L704 150 L812 196 L920 162" strokeOpacity="0.36" />
            <path d="M90 240 L152 184 L240 220 L312 168 L384 214 L456 178 L532 214 L612 174 L684 210 L760 176" strokeOpacity="0.22" />
          </g>
        </svg>
      </div>
    </motion.div>
  );
}

import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

export function WireframeBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  
  // Parallax transforms
  const y = useTransform(scrollYProgress, [0, 1], [0, 300]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.3, 0.5, 0.3, 0.2]);

  return (
    <div ref={containerRef} className="fixed inset-0 pointer-events-none overflow-hidden">
      <motion.div
        style={{ y, opacity }}
        className="absolute inset-0"
      >
        {/* Isometric grid - mountain landscape wireframe */}
        <svg 
          className="absolute inset-0 w-full h-full" 
          viewBox="0 0 1200 800" 
          preserveAspectRatio="xMidYMid slice"
          style={{ opacity: 0.15 }}
        >
          <defs>
            <linearGradient id="wireGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.8" />
            </linearGradient>
          </defs>
          
          {/* Horizontal lines creating landscape depth */}
          {[...Array(30)].map((_, i) => {
            const y = 200 + i * 20;
            const amplitude = Math.sin(i * 0.3) * 50 + 30;
            const points: number[] = [];
            
            for (let x = 0; x <= 1200; x += 40) {
              const wave = Math.sin(x * 0.01 + i * 0.5) * amplitude;
              const peak = Math.sin(x * 0.005) * Math.cos(i * 0.3) * 60;
              points.push(x, y + wave + peak);
            }
            
            return (
              <motion.polyline
                key={`h-${i}`}
                points={points.join(' ')}
                fill="none"
                stroke="url(#wireGradient)"
                strokeWidth="0.5"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ 
                  duration: 2, 
                  delay: i * 0.02,
                  ease: "easeOut" 
                }}
              />
            );
          })}
          
          {/* Vertical connection lines */}
          {[...Array(30)].map((_, i) => {
            const x = i * 40;
            const points: number[] = [];
            
            for (let j = 0; j < 30; j++) {
              const y = 200 + j * 20;
              const amplitude = Math.sin(j * 0.3) * 50 + 30;
              const wave = Math.sin(x * 0.01 + j * 0.5) * amplitude;
              const peak = Math.sin(x * 0.005) * Math.cos(j * 0.3) * 60;
              points.push(x, y + wave + peak);
            }
            
            return (
              <motion.polyline
                key={`v-${i}`}
                points={points.join(' ')}
                fill="none"
                stroke="#06b6d4"
                strokeWidth="0.5"
                opacity="0.15"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ 
                  duration: 2, 
                  delay: 0.5 + i * 0.02,
                  ease: "easeOut" 
                }}
              />
            );
          })}
        </svg>

        {/* Right side technical geometric element */}
        <motion.div 
          className="absolute right-0 top-0 w-1/3 h-full"
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        >
          <svg 
            className="absolute right-0 top-1/4 w-full h-1/2" 
            viewBox="0 0 400 600"
            style={{ opacity: 0.1 }}
          >
            {/* Geometric 3D cube structure */}
            {[...Array(8)].map((_, i) => (
              <g key={i} transform={`translate(${i * 50}, ${i * 60})`}>
                <motion.path
                  d="M 50 0 L 100 30 L 100 80 L 50 110 L 0 80 L 0 30 Z"
                  fill="none"
                  stroke="#06b6d4"
                  strokeWidth="0.5"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.6 }}
                  transition={{ 
                    duration: 1.5, 
                    delay: i * 0.1,
                    ease: "easeOut" 
                  }}
                />
                <motion.path
                  d="M 50 0 L 50 50"
                  stroke="#06b6d4"
                  strokeWidth="0.5"
                  opacity="0.3"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ 
                    duration: 1, 
                    delay: i * 0.1 + 0.5,
                  }}
                />
              </g>
            ))}
          </svg>
        </motion.div>
      </motion.div>
    </div>
  );
}

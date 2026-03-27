import { useRef, useState, useEffect } from 'react';
import { motion } from 'motion/react';

const skills = [
  'C++', 'C', 'Python', 'Rust', 'Shell',
  'Linux', 'Docker', 'Kubernetes', 'Git', 'Make',
  'Networking', 'Multithreading', 'Memory Mgmt', 'Algorithms', 'Architecture'
];

export function SkillCloud() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [perpetualRotation, setPerpetualRotation] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const perpetualFrameRef = useRef<number>(0);
  const returnAnimationRef = useRef<number>(0);
  const lastRotationRef = useRef({ x: 0, y: 0 });

  // Perpetual rotation animation (autonomous, endless)
  useEffect(() => {
    const animate = () => {
      setPerpetualRotation((prev) => ({
        x: prev.x + 0.15, // Slow rotation on X axis
        y: prev.y + 0.25, // Faster rotation on Y axis
      }));
      perpetualFrameRef.current = requestAnimationFrame(animate);
    };

    perpetualFrameRef.current = requestAnimationFrame(animate);

    return () => {
      if (perpetualFrameRef.current) {
        cancelAnimationFrame(perpetualFrameRef.current);
      }
    };
  }, []);

  // Handle hover interaction
  useEffect(() => {
    const handleMouseEnter = () => {
      setIsHovering(true);
      lastRotationRef.current = perpetualRotation;
    };

    const handleMouseLeave = () => {
      setIsHovering(false);
      // Clear any pending return animation
      if (returnAnimationRef.current) {
        cancelAnimationFrame(returnAnimationRef.current);
      }
    };

    const container = containerRef.current;
    if (!container) return;

    container.addEventListener('mouseenter', handleMouseEnter);
    container.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      container.removeEventListener('mouseenter', handleMouseEnter);
      container.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [perpetualRotation]);

  // Change rotation direction when hovering (magnetic effect)
  useEffect(() => {
    if (!isHovering) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      // Get direction based on mouse position (reverse direction for magnetic effect)
      const x = (e.clientY - centerY) / rect.height;
      const y = (e.clientX - centerX) / rect.width;

      // Apply inverted rotation to create "repelling" effect from cursor
      setRotation({
        x: -x * 15, // Inverted for magnetic feel
        y: -y * 20,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [isHovering]);

  // Return to perpetual rotation when mouse leaves
  useEffect(() => {
    if (isHovering) return;

    let progress = 0;
    const startRotation = rotation;

    const returnToPerpetual = () => {
      progress += 0.04; // 4% per frame toward perpetual
      if (progress >= 1) {
        progress = 1;
      }

      setRotation({
        x: startRotation.x + (perpetualRotation.x - startRotation.x) * progress,
        y: startRotation.y + (perpetualRotation.y - startRotation.y) * progress,
      });

      if (progress < 1) {
        returnAnimationRef.current = requestAnimationFrame(returnToPerpetual);
      }
    };

    if (
      Math.abs(rotation.x - perpetualRotation.x) > 0.5 ||
      Math.abs(rotation.y - perpetualRotation.y) > 0.5
    ) {
      returnAnimationRef.current = requestAnimationFrame(returnToPerpetual);
    }

    return () => {
      if (returnAnimationRef.current) {
        cancelAnimationFrame(returnAnimationRef.current);
      }
    };
  }, [isHovering, rotation, perpetualRotation]);

  return (
    <section id="skills" className="relative py-32 px-6 overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="inline-flex items-center gap-3 px-5 py-2 bg-slate-900/30 border border-cyan-500/20 rounded-full mb-6">
            <span className="font-mono text-sm text-cyan-400 uppercase tracking-wider">
              Technical Arsenal
            </span>
          </div>
          <h2 className="font-mono text-4xl md:text-5xl font-bold text-white mb-3">
            Skill Cloud
          </h2>
          <div className="w-20 h-0.5 bg-cyan-500/40" />
          <p className="text-slate-400 text-sm mt-4">
            {isHovering ? 'Moving... ' : 'Perpetually rotating — '}
            Hover to interact
          </p>
        </motion.div>

        <motion.div
          ref={containerRef}
          className="relative mx-auto h-[500px] flex items-center justify-center perspective cursor-grab active:cursor-grabbing"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          style={{
            perspective: '1200px',
          }}
        >
          <motion.div
            className="relative w-[400px] h-[400px]"
            animate={{
              rotateX: isHovering ? rotation.x : perpetualRotation.x,
              rotateY: isHovering ? rotation.y : perpetualRotation.y,
            }}
            transition={{ type: 'spring', stiffness: 60, damping: 25 }}
            style={{
              transformStyle: 'preserve-3d',
            }}
          >
            {skills.map((skill, i) => {
              // Spherical positioning for realistic 3D sphere
              const phi = Math.acos(-1 + (2 * i) / skills.length);
              const theta = Math.sqrt(skills.length * Math.PI) * phi;
              const radius = 150;

              const x = radius * Math.cos(theta) * Math.sin(phi);
              const y = radius * Math.cos(phi);
              const z = radius * Math.sin(theta) * Math.sin(phi);

              // Calculate depth for opacity (smaller/faded at back)
              const depthFade = (z + radius) / (2 * radius);
              const scale = 0.7 + depthFade * 0.3;
              const opacity = 0.5 + depthFade * 0.5;

              return (
                <motion.div
                  key={skill}
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 px-4 py-2 rounded-full bg-gradient-to-r from-cyan-500/20 to-cyan-500/10 border border-cyan-500/40 backdrop-blur-sm will-change-transform"
                  style={{
                    transformStyle: 'preserve-3d',
                    x: `calc(-50% + ${x}px)`,
                    y: `calc(-50% + ${y}px)`,
                    z: `${z}px`,
                  }}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: opacity, scale: scale }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05, duration: 0.6 }}
                  whileHover={{
                    scale: Math.max(scale + 0.2, 1.2),
                    boxShadow: '0 0 20px rgba(34, 211, 238, 0.6)',
                  }}
                >
                  <span className="font-mono text-xs font-semibold text-cyan-300 whitespace-nowrap">
                    {skill}
                  </span>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

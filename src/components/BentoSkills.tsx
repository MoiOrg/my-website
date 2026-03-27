import { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { Code2, Server, Wrench, Zap } from 'lucide-react';

const skillCategories = [
  {
    title: 'Core Languages',
    icon: Code2,
    skills: ['C++', 'C', 'Python', 'Rust', 'Shell'],
    color: 'from-blue-500/10 to-cyan-500/5',
  },
  {
    title: 'Systems & DevOps',
    icon: Server,
    skills: ['Linux', 'Docker', 'Kubernetes', 'Networking', 'Multithreading'],
    color: 'from-cyan-500/10 to-purple-500/5',
  },
  {
    title: 'Tools & Build',
    icon: Wrench,
    skills: ['Git', 'Make', 'CMake', 'GDB', 'Valgrind'],
    color: 'from-purple-500/10 to-blue-500/5',
  },
  {
    title: 'Core Competencies',
    icon: Zap,
    skills: ['Memory Mgmt', 'Algorithms', 'Architecture', 'Performance', 'Distributed Systems'],
    color: 'from-amber-500/10 to-orange-500/5',
  },
];

interface CardProps {
  category: (typeof skillCategories)[0];
  index: number;
}

function SkillCard({ category, index }: CardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [spotlightStyle, setSpotlightStyle] = useState({ '--spotlight-x': '0px', '--spotlight-y': '0px' } as React.CSSProperties);
  const Icon = category.icon;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setSpotlightStyle({
      '--spotlight-x': `${x}px`,
      '--spotlight-y': `${y}px`,
    } as React.CSSProperties);
  };

  const handleMouseEnter = () => setIsHovering(true);
  const handleMouseLeave = () => setIsHovering(false);

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="interactive group relative h-full"
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Spotlight effect - uses CSS variables for instant tracking */}
      {isHovering && (
        <div
          className="absolute pointer-events-none z-0"
          style={{
            left: 'var(--spotlight-x)',
            top: 'var(--spotlight-y)',
            width: '200px',
            height: '200px',
            background: 'radial-gradient(circle, rgba(34, 211, 238, 0.15) 0%, transparent 70%)',
            transform: 'translate(-50%, -50%)',
            ...spotlightStyle,
          }}
        />
      )}

      {/* Card background */}
      <div
        className={`relative h-full p-6 rounded-2xl overflow-hidden bg-gradient-to-br ${category.color} border border-white/5 group-hover:border-cyan-500/40 transition-all duration-300`}
      >
        {/* Inner glow on hover */}
        {isHovering && (
          <motion.div
            className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          />
        )}

        <div className="relative z-10 h-full flex flex-col">
          {/* Header */}
          <div className="flex items-center gap-3 mb-5 pb-4 border-b border-white/5 group-hover:border-cyan-500/20 transition-colors">
            <div className="p-2.5 bg-white/5 rounded-lg group-hover:bg-cyan-500/20 transition-colors">
              <Icon className="w-5 h-5 text-cyan-400" />
            </div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wide">
              {category.title}
            </h3>
          </div>

          {/* Skills list */}
          <div className="flex-1 space-y-2">
            {category.skills.map((skill) => (
              <motion.div
                key={skill}
                className="flex items-center gap-2 group/skill"
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
                viewport={{ once: true }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-500/40 group-hover/skill:bg-cyan-400 transition-colors" />
                <span className="font-mono text-xs font-medium text-slate-300 group-hover/skill:text-cyan-300 transition-colors">
                  {skill}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function BentoSkills() {
  return (
    <div id="skills" className="relative w-full px-6 overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <div className="inline-flex items-center gap-3 px-5 py-2 bg-slate-900/30 border border-cyan-500/20 rounded-full mb-6">
            <Zap className="w-4 h-4 text-cyan-400" />
            <span className="font-mono text-sm text-cyan-400 uppercase tracking-wider">
              Technical Arsenal
            </span>
          </div>
          <h2 className="font-mono text-4xl md:text-5xl font-bold text-white mb-3">
            Skills & Expertise
          </h2>
          <div className="w-20 h-0.5 bg-cyan-500/40" />
        </motion.div>

        {/* Bento Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, index) => (
            <SkillCard key={category.title} category={category} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
}

import { motion } from 'motion/react';

const skills = [
  { label: 'C++ / Low-level', expertise: 'Core Knowledge', projects: 8 },
  { label: 'DevOps (Docker / K8s)', expertise: 'Advanced', projects: 5 },
  { label: 'System Architecture', expertise: 'Core Knowledge', projects: 7 },
  { label: 'Network Programming', expertise: 'Proficient', projects: 4 },
  { label: 'Distributed Systems', expertise: 'Advanced', projects: 6 },
];

const radius = 90;
const center = 160;
const labelDistance = 130;

const getPoint = (value: number, index: number) => {
  const angle = -Math.PI / 2 + (index * 2 * Math.PI) / skills.length;
  return {
    x: center + Math.cos(angle) * value * radius,
    y: center + Math.sin(angle) * value * radius,
    labelX: center + Math.cos(angle) * labelDistance,
    labelY: center + Math.sin(angle) * labelDistance,
  };
};

export function SkillsRadarChart() {
  const points = skills.map((skill, index) => getPoint(0.85, index));
  const pathData = points
    .map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`)
    .join(' ') + ' Z';

  return (
    <section id="skills" className="relative py-32 px-6">
      <div className="relative z-10 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <div className="inline-flex items-center gap-3 px-5 py-2 bg-slate-900/30 border border-cyan-500/20 rounded-full mb-6">
            <span className="font-mono text-sm text-cyan-400 uppercase tracking-wider">
              Technical Arsenal
            </span>
          </div>
          <h2 className="font-mono text-4xl md:text-5xl font-bold text-white mb-3">
            Radar of Expertise
          </h2>
          <div className="w-20 h-0.5 bg-cyan-500/40" />
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-[1fr_440px] items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <p className="text-slate-300 max-w-2xl leading-8">
              A radar visualization of my systems expertise across C++ low-level programming, 
              infrastructure platforms, and distributed system design. Each node represents demonstrated 
              mastery through completed 42 projects and real-world applications.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              {skills.map((skill) => (
                <div key={skill.label} className="rounded-2xl border border-cyan-500/20 bg-slate-900/20 p-5">
                  <p className="text-xs text-cyan-400 uppercase tracking-[0.2em] mb-2 font-mono">
                    {skill.label}
                  </p>
                  <div className="space-y-2">
                    <p className="text-white font-semibold text-sm">
                      {skill.expertise}
                    </p>
                    <p className="text-slate-400 text-xs">
                      {skill.projects}+ projects
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="relative mx-auto flex h-[440px] w-[440px] items-center justify-center rounded-[40px] border border-cyan-500/20 bg-slate-950/40 backdrop-blur-sm shadow-[0_32px_80px_rgba(34,211,238,0.08)]"
            initial={{ scale: 0.95, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            viewport={{ once: true }}
          >
            <svg viewBox="0 0 320 320" className="h-full w-full">
              {[1, 2, 3, 4].map((step) => (
                <circle
                  key={step}
                  cx={center}
                  cy={center}
                  r={(radius / 4) * step}
                  fill="none"
                  stroke="rgba(34, 211, 238, 0.1)"
                  strokeWidth="1"
                />
              ))}

              {skills.map((skill, index) => {
                const point = getPoint(1, index);
                return (
                  <g key={skill.label}>
                    <line
                      x1={center}
                      y1={center}
                      x2={point.x}
                      y2={point.y}
                      stroke="rgba(34, 211, 238, 0.1)"
                      strokeWidth="1"
                    />
                    <text
                      x={point.labelX}
                      y={point.labelY}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fontSize="10"
                      fill="#22d3ee"
                      opacity="0.9"
                      fontFamily="'JetBrains Mono', monospace"
                    >
                      {skill.label}
                    </text>
                  </g>
                );
              })}

              <motion.path
                d={pathData}
                fill="rgba(34, 211, 238, 0.06)"
                stroke="#22d3ee"
                strokeWidth="2"
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.1, ease: 'easeOut' }}
              />

              {points.map((point, index) => (
                <motion.circle
                  key={`point-${index}`}
                  cx={point.x}
                  cy={point.y}
                  r="5"
                  fill="#22d3ee"
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.1 + index * 0.05 }}
                />
              ))}
            </svg>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

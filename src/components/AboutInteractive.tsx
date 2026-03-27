import { User, FolderCode, BookOpen, Zap } from 'lucide-react';
import { motion } from 'motion/react';

export function AboutInteractive() {
  const metrics = [
    { label: 'Projects Completed', value: '12+', icon: FolderCode },
    { label: '42 Core Curriculum', value: '100%', icon: BookOpen },
    { label: 'Years of Experience', value: '2+', icon: Zap },
  ];

  return (
    <div id="about" className="relative w-full px-6 overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="inline-flex items-center gap-3 px-5 py-2 bg-slate-900/30 border border-cyan-500/20 rounded-full mb-6">
            <User className="w-4 h-4 text-cyan-400" />
            <span className="font-mono text-sm text-cyan-400 uppercase tracking-wider">
              About Me
            </span>
          </div>
          <h2 className="font-mono text-4xl md:text-5xl font-bold text-white mb-3">
            Software Engineer
          </h2>
          <div className="w-16 h-px bg-cyan-500/40" />
        </motion.div>

        {/* 2-Column Layout */}
        <div className="grid lg:grid-cols-2 gap-12 mb-12">
          {/* Column 1: Bio & Intro */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div>
              <p className="text-slate-200 text-base leading-relaxed">
                I'm a software engineering student at{' '}
                <span className="relative inline-block">
                  <span className="absolute inset-0 bg-gradient-to-r from-cyan-500/30 to-transparent blur-sm" />
                  <span className="relative font-mono font-bold text-cyan-300 bg-black/20 px-2 py-1 rounded border border-cyan-500/40">
                    42 Lyon
                  </span>
                </span>
                , specializing in systems programming and high-performance architecture.
              </p>
            </div>

            <div>
              <p className="text-slate-300 text-base leading-relaxed">
                My expertise spans{' '}
                <span className="font-mono font-semibold text-cyan-300 px-1 py-0.5 bg-cyan-500/10 rounded border border-cyan-500/20">
                  C++
                </span>
                ,{' '}
                <span className="text-cyan-300 font-semibold border-b border-cyan-500/40">
                  systems design
                </span>
                , and{' '}
                <span className="text-cyan-300 font-semibold border-b border-cyan-500/40">
                  distributed systems
                </span>
                . I excel at writing clean, performance-optimized code that solves real-world challenges.
              </p>
            </div>

            <div className="pt-4">
              <p className="text-slate-400 text-sm italic">
                "First, solve the problem. Then, write the code."
              </p>
            </div>
          </motion.div>

          {/* Column 2: Metrics */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            {metrics.map((metric, index) => {
              const Icon = metric.icon;
              return (
                <motion.div
                  key={index}
                  className="interactive group p-5 bg-gradient-to-br from-slate-900/40 to-slate-900/20 border border-white/5 rounded-xl hover:border-cyan-500/40 transition-all duration-300"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="flex items-start gap-4">
                    <div className="p-2.5 bg-cyan-500/20 rounded-lg group-hover:bg-cyan-500/30 transition-colors">
                      <Icon className="w-5 h-5 text-cyan-400" />
                    </div>
                    <div className="flex-1">
                      <div className="text-2xl font-mono font-black text-cyan-400 mb-0.5">
                        {metric.value}
                      </div>
                      <div className="text-xs text-slate-500 font-medium uppercase tracking-wide">
                        {metric.label}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}

            {/* Focus areas */}
            <div className="pt-4 space-y-3">
              <div className="text-xs font-mono text-cyan-400/70 uppercase tracking-wider font-bold">
                Core Focus
              </div>
              <div className="flex flex-wrap gap-2">
                {['Systems', 'Performance', 'Architecture', 'Security'].map((focus) => (
                  <span
                    key={focus}
                    className="px-3 py-1.5 text-xs font-mono font-semibold rounded-lg bg-white/5 border border-white/10 text-slate-300 hover:border-cyan-500/40 hover:bg-cyan-500/10 transition-all"
                  >
                    {focus}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom callout */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="p-6 bg-gradient-to-r from-cyan-500/5 to-blue-500/5 border border-cyan-500/20 rounded-xl text-center"
        >
          <p className="text-slate-300 text-sm">
            Combining deep systems knowledge with a passion for clean architecture and scalable design
          </p>
        </motion.div>
      </div>
    </div>
  );
}

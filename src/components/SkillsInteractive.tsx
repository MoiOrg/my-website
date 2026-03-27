import { Code, Cpu, Database, Wrench } from 'lucide-react';
import { motion } from 'motion/react';

export function SkillsInteractive() {
  const skills = [
    { 
      category: 'Languages', 
      items: ['C++', 'C', 'Python', 'Rust', 'Shell'],
      icon: Code,
      delay: 0
    },
    { 
      category: 'Systems', 
      items: ['Linux', 'Docker', 'Kubernetes', 'Network Programming', 'UNIX'],
      icon: Cpu,
      delay: 0.1
    },
    { 
      category: 'Concepts', 
      items: ['Distributed Systems', 'Concurrency', 'Memory Management', 'Algorithms'],
      icon: Database,
      delay: 0.2
    },
    { 
      category: 'Tools', 
      items: ['Git', 'Make', 'CMake', 'GDB', 'Valgrind'],
      icon: Wrench,
      delay: 0.3
    },
  ];

  return (
    <section id="skills" className="relative py-32 px-6">
      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <div className="inline-flex items-center gap-3 px-5 py-2 bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-lg mb-6">
            <Wrench className="w-4 h-4 text-cyan-400" />
            <span className="font-mono text-sm text-cyan-400 uppercase tracking-wider">
              Technical Arsenal
            </span>
          </div>
          <h2 className="font-mono text-4xl md:text-5xl font-bold text-white mb-3">
            ./skills
          </h2>
          <div className="w-16 h-px bg-cyan-400" />
        </motion.div>

        {/* Bento Grid - Skills Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {skills.map((skillGroup, index) => {
            const Icon = skillGroup.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: skillGroup.delay }}
                viewport={{ once: true }}
                className="group"
              >
                {/* Thin border card */}
                <div className="relative p-6 bg-slate-900/30 backdrop-blur-sm border border-slate-800 rounded-xl hover:border-cyan-400/50 transition-all duration-300">
                  {/* Content */}
                  <div className="relative z-10">
                    {/* Icon and title */}
                    <div className="flex items-center gap-3 mb-5">
                      <div className="p-2 bg-cyan-400/10 border border-cyan-400/20 rounded-lg">
                        <Icon className="w-4 h-4 text-cyan-400" />
                      </div>
                      <h3 className="font-mono text-base font-semibold text-white">
                        {skillGroup.category}
                      </h3>
                    </div>

                    {/* Skills list */}
                    <ul className="space-y-2">
                      {skillGroup.items.map((skill, skillIndex) => (
                        <motion.li
                          key={skillIndex}
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ 
                            duration: 0.3, 
                            delay: skillGroup.delay + (skillIndex * 0.05)
                          }}
                          viewport={{ once: true }}
                          className="flex items-center gap-2 text-slate-400 text-sm"
                        >
                          <div className="w-1 h-1 bg-cyan-400 rounded-full" />
                          <span>{skill}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  {/* Subtle hover effect */}
                  <div className="absolute inset-0 bg-cyan-400/5 opacity-0 group-hover:opacity-100 rounded-xl transition-opacity duration-300 pointer-events-none" />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Additional info - Bento style */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-4 p-5 bg-slate-900/30 backdrop-blur-sm border border-slate-800 rounded-xl border-l-2 border-l-cyan-400"
        >
          <p className="text-slate-400 text-sm">
            <span className="text-cyan-400 font-mono font-semibold">42 Lyon</span> curriculum focuses on 
            peer-to-peer learning and project-based mastery of modern software engineering practices.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

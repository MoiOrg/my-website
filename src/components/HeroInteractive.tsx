import { Terminal, ArrowDown } from 'lucide-react';
import { motion } from 'motion/react';
import { GlowButton } from './GlowButton';

export function HeroInteractive() {
  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative w-full flex items-center justify-center px-6 overflow-hidden">
      <div className="relative z-20 max-w-4xl mx-auto text-center">
        {/* Terminal prompt */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 bg-slate-900/30 backdrop-blur-sm border border-cyan-500/20 rounded-lg mb-8"
        >
          <Terminal className="w-4 h-4 text-cyan-400" />
          <span className="text-cyan-400 font-mono text-sm">student@42lyon:~$</span>
          <span className="text-slate-400 font-mono text-sm animate-pulse">_</span>
        </motion.div>

        {/* Main heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-mono text-6xl md:text-8xl font-bold mb-6 text-white"
        >
          <span>
            Software
          </span>
          <br />
          <span className="text-cyan-400">
            Engineer
          </span>
        </motion.h1>

        {/* Description */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="space-y-4 mb-12"
        >
          <p className="text-2xl md:text-3xl text-slate-300 font-light">
            Passionate about{' '}
            <span className="text-cyan-400 font-mono font-semibold">C++</span>
            {' '}and{' '}
            <span className="text-cyan-400 font-mono font-semibold">distributed systems</span>
          </p>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Building robust, scalable software from the ground up. Currently exploring low-level 
            systems programming and network architecture at 42 Lyon.
          </p>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-16"
        >
          <GlowButton variant="primary" onClick={scrollToProjects}>
            View Projects
          </GlowButton>
          <GlowButton variant="secondary" onClick={scrollToContact}>
            Get in Touch
          </GlowButton>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-sm text-slate-400 font-mono">Scroll to explore</span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <ArrowDown className="w-5 h-5 text-cyan-400" />
          </motion.div>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <ArrowDown className="w-5 h-5 text-cyan-400" />
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
import { Mail, ExternalLink, Link2, MapPin } from 'lucide-react';
import { motion } from 'motion/react';

export function Contact() {
  return (
    <div id="contact" className="relative w-full px-6">
      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-mono text-4xl md:text-5xl font-bold text-white mb-4">
            ./contact
          </h2>
          <div className="w-16 h-px mx-auto bg-cyan-400 mb-4" />
          <p className="text-slate-400">
            Let's build something together
          </p>
        </motion.div>
        
        <div className="grid md:grid-cols-2 gap-4 mb-8 max-w-3xl mx-auto">
          <motion.a
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            viewport={{ once: true }}
            href="mailto:student@42lyon.fr"
            className="flex items-center gap-4 p-6 bg-slate-900/30 backdrop-blur-sm border border-slate-800 rounded-xl hover:border-cyan-400/50 transition-all duration-300 group"
          >
            <div className="p-2 bg-cyan-400/10 border border-cyan-400/20 rounded-lg group-hover:bg-cyan-400/20 transition-colors">
              <Mail className="w-5 h-5 text-cyan-400" />
            </div>
            <div>
              <div className="font-mono text-xs text-slate-500 mb-1">Email</div>
              <div className="text-white text-sm">student@42lyon.fr</div>
            </div>
          </motion.a>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 p-6 bg-slate-900/30 backdrop-blur-sm border border-slate-800 rounded-xl"
          >
            <div className="p-2 bg-cyan-400/10 border border-cyan-400/20 rounded-lg">
              <MapPin className="w-5 h-5 text-cyan-400" />
            </div>
            <div>
              <div className="font-mono text-xs text-slate-500 mb-1">Location</div>
              <div className="text-white text-sm">Lyon, France</div>
            </div>
          </motion.div>
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          viewport={{ once: true }}
          className="flex justify-center gap-4 mb-12"
        >
          <a 
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-slate-900/30 backdrop-blur-sm border border-slate-800 rounded-lg hover:border-cyan-400/50 transition-all duration-300 group"
            aria-label="GitHub"
          >
            <ExternalLink className="w-5 h-5 text-slate-400 group-hover:text-cyan-400 transition-colors" />
          </a>
          <a 
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-slate-900/30 backdrop-blur-sm border border-slate-800 rounded-lg hover:border-cyan-400/50 transition-all duration-300 group"
            aria-label="LinkedIn"
          >
            <Link2 className="w-5 h-5 text-slate-400 group-hover:text-cyan-400 transition-colors" />
          </a>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="inline-block p-4 bg-slate-900/30 backdrop-blur-sm border border-slate-800 rounded-lg font-mono text-sm mb-6">
            <code className="text-slate-500">
              <span className="text-cyan-400">const</span> year = <span className="text-slate-300">new Date</span>().getFullYear();{' '}
              <span className="text-slate-600">// {new Date().getFullYear()}</span>
            </code>
          </div>
          <p className="text-slate-600 text-sm">
            Built with React & Tailwind CSS
          </p>
        </motion.div>
      </div>
    </div>
  );
}

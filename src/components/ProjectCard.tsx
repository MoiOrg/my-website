import { useState } from 'react';
import { motion } from 'motion/react';
import { X } from 'lucide-react';

interface ProjectCardProps {
  title: string;
  image?: string;
  content: string;
  tags: string[];
  codeLink?: string;
  demoLink?: string;
}

export function ProjectCard({
  title,
  image,
  content,
  tags,
  codeLink = '#',
  demoLink = '#',
}: ProjectCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <motion.div
      className="h-72 interactive [perspective:1000px]"
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
      whileHover={{ scale: 1.03 }}
    >
      <motion.div
        className="relative w-full h-full"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.5, type: 'spring', stiffness: 400, damping: 40 }}
        style={{
          transformStyle: 'preserve-3d',
        }}
      >
        {/* FRONT */}
        <div
          className="absolute w-full h-full bg-slate-900 border border-cyan-500/20 rounded-xl overflow-hidden p-4 flex flex-col justify-end group hover:border-cyan-500/40 transition-colors duration-300 pointer-events-none"
          style={{
            backfaceVisibility: 'hidden',
          }}
        >
          {image ? (
            <img
              src={image}
              alt={title}
              className="absolute inset-0 w-full h-full object-cover"
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600/30 via-cyan-500/10 to-slate-900 flex items-center justify-center group-hover:from-blue-600/40 group-hover:via-cyan-500/20 transition-colors duration-300">
              <span className="text-slate-500 text-sm font-mono">project-image</span>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />
          <div className="relative z-10">
            <h3 className="font-mono text-xl font-bold text-white mb-1">
              {title}
            </h3>
            <p className="text-xs text-slate-400 font-mono group-hover:text-cyan-400 transition-colors duration-300">
              Flip to explore →
            </p>
          </div>
        </div>

        {/* BACK */}
        <div
          className="absolute w-full h-full bg-slate-900/95 backdrop-blur-xl border border-cyan-500/30 rounded-xl overflow-hidden p-4 flex flex-col justify-between shadow-2xl pointer-events-none"
          style={{
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
            background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.95) 0%, rgba(15, 23, 42, 0.85) 100%)',
            backdropFilter: 'blur(20px)',
          }}
        >
          <div>
            <div className="flex items-start justify-between mb-3">
              <h3 className="font-mono text-sm font-bold text-cyan-300 line-clamp-2">
                {title}
              </h3>
            </div>

            <p className="text-slate-200 text-xs mb-3 leading-relaxed font-medium line-clamp-2">
              {content || <span className="text-slate-500 font-mono">description</span>}
            </p>

            <div className="space-y-2">
              <p className="text-xs text-cyan-400 font-mono uppercase tracking-wider font-semibold">
                Stack
              </p>
              <div className="flex flex-wrap gap-1">
                {tags.length > 0
                  ? tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 text-xs rounded-full bg-gradient-to-r from-cyan-500/20 to-cyan-500/10 border border-cyan-500/40 text-cyan-300 font-mono font-medium hover:border-cyan-500/60 transition-colors duration-200"
                      >
                        {tag}
                      </span>
                    ))
                  : (
                    <span className="text-slate-500 font-mono text-xs">tags</span>
                  )}
              </div>
            </div>
          </div>

          <div className="flex gap-1.5 pt-2 border-t border-cyan-500/20 pointer-events-auto">
            <a
              href={codeLink}
              className="flex-1 px-2 py-1.5 text-xs font-mono text-cyan-300 border border-cyan-500/40 rounded-lg hover:bg-cyan-500/15 hover:border-cyan-500/60 transition-all duration-200 text-center font-semibold"
              onClick={(e) => e.stopPropagation()}
            >
              Code
            </a>
            <a
              href={demoLink}
              className="flex-1 px-2 py-1.5 text-xs font-mono text-cyan-300 border border-cyan-500/40 rounded-lg hover:bg-cyan-500/15 hover:border-cyan-500/60 transition-all duration-200 text-center font-semibold"
              onClick={(e) => e.stopPropagation()}
            >
              Demo
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

import { FolderGit2, ExternalLink, GitBranch } from 'lucide-react';
import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function ProjectsInteractive() {
  const projects = [
    {
      title: 'IRC Server',
      description: 'Custom IRC server implementation in C++. Supports multiple clients, channels, and real-time messaging with efficient socket programming.',
      tags: ['C++', 'Network', 'Sockets', 'Protocol'],
      image: 'https://images.unsplash.com/photo-1763128516808-785e80c1dd68?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZXJ2ZXIlMjBjb2RlJTIwbmV0d29ya3xlbnwxfHx8fDE3NzQ2MjM2MzJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      github: '#',
    },
    {
      title: 'Microservices Platform',
      description: 'Distributed microservices architecture with service discovery, load balancing, and inter-service communication using modern patterns.',
      tags: ['Microservices', 'Docker', 'API', 'Architecture'],
      image: 'https://images.unsplash.com/photo-1676030789467-a097e2291bb2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWNyb3NlcnZpY2VzJTIwYXJjaGl0ZWN0dXJlJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NzQ2MjM2MzJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      github: '#',
    },
    {
      title: 'System Monitor',
      description: 'Real-time system monitoring tool built in C. Tracks CPU, memory, and process statistics with minimal overhead and terminal UI.',
      tags: ['C', 'Linux', 'Systems', 'Performance'],
      image: 'https://images.unsplash.com/photo-1753998943413-8cba1b923c0e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzeXN0ZW0lMjBwcm9ncmFtbWluZyUyMHRlcm1pbmFsfGVufDF8fHx8MTc3NDYyMzYzM3ww&ixlib=rb-4.1.0&q=80&w=1080',
      github: '#',
    },
    {
      title: 'Container Runtime',
      description: 'Lightweight container runtime exploring Linux namespaces, cgroups, and filesystem isolation for understanding containerization internals.',
      tags: ['C++', 'Linux', 'Containers', 'Kernel'],
      image: 'https://images.unsplash.com/photo-1759683745502-e3149b844ddd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbG91ZCUyMGluZnJhc3RydWN0dXJlJTIwY29kZXxlbnwxfHx8fDE3NzQ2MjM2MzN8MA&ixlib=rb-4.1.0&q=80&w=1080',
      github: '#',
    },
  ];

  return (
    <section id="projects" className="relative py-32 px-6">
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
            <FolderGit2 className="w-4 h-4 text-cyan-400" />
            <span className="font-mono text-sm text-cyan-400 uppercase tracking-wider">
              Portfolio
            </span>
          </div>
          <h2 className="font-mono text-4xl md:text-5xl font-bold text-white mb-3">
            ./projects
          </h2>
          <div className="w-16 h-px bg-cyan-400" />
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-4">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="relative bg-slate-900/30 backdrop-blur-sm border border-slate-800 rounded-xl overflow-hidden hover:border-cyan-400/50 transition-all duration-300"
              >
                {/* Image */}
                <div className="relative h-56 overflow-hidden bg-slate-950">
                  <ImageWithFallback 
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent" />
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="font-mono text-xl font-semibold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-slate-400 text-sm mb-5 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="px-3 py-1 bg-slate-800/50 border border-slate-700 text-cyan-400 text-xs font-mono rounded-md"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex gap-3">
                    <a
                      href={project.github}
                      className="flex items-center gap-2 px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-sm text-slate-400 hover:text-cyan-400 hover:border-cyan-400/50 transition-all duration-300"
                    >
                      <GitBranch className="w-4 h-4" />
                      <span>Code</span>
                    </a>
                    <a
                      href="#"
                      className="flex items-center gap-2 px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-sm text-slate-400 hover:text-cyan-400 hover:border-cyan-400/50 transition-all duration-300"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Details</span>
                    </a>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
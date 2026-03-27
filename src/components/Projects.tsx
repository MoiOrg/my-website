import { FolderGit2, ExternalLink, GitBranch } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Projects() {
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
    <section id="projects" className="py-20 px-6 bg-black/20">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-3 mb-12">
          <FolderGit2 className="w-6 h-6 text-cyan-400" />
          <h2 className="font-mono text-3xl md:text-4xl font-bold text-white">
            ./projects
          </h2>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <div 
              key={index}
              className="group bg-black/40 border border-gray-800 rounded overflow-hidden hover:border-cyan-500/50 transition-all duration-300"
            >
              <div className="relative h-48 overflow-hidden bg-gray-900">
                <ImageWithFallback 
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              </div>
              
              <div className="p-6">
                <h3 className="font-mono text-xl font-semibold text-white mb-2">
                  {project.title}
                </h3>
                <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, tagIndex) => (
                    <span 
                      key={tagIndex}
                      className="px-3 py-1 bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                
                <div className="flex gap-3">
                  <a 
                    href={project.github}
                    className="flex items-center gap-2 text-sm text-gray-400 hover:text-cyan-400 transition-colors"
                  >
                    <GitBranch className="w-4 h-4" />
                    <span>Code</span>
                  </a>
                  <a 
                    href="#"
                    className="flex items-center gap-2 text-sm text-gray-400 hover:text-cyan-400 transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Details</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

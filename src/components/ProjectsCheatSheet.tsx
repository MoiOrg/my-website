import { useState } from 'react';
import { motion } from 'motion/react';
import { FolderGit2, ChevronDown } from 'lucide-react';
import { ProjectCard } from './ProjectCard';

const projectsData = [
  {
    title: 'Minishell',
    content: 'Custom shell implementation with process control, redirections and built-in command handling',
    tags: ['C', 'Unix', 'Systems'],
    codeLink: '#',
    demoLink: '#',
  },
  {
    title: 'Cub3D',
    content: '3D raycasting engine built with C for immersive maze rendering and camera controls',
    tags: ['C', '3D Graphics', 'Raycasting'],
    codeLink: '#',
    demoLink: '#',
  },
  {
    title: 'IRC Server',
    content: 'Real-time text chat server built with socket programming and protocol state handling',
    tags: ['C++', 'Networking', 'Sockets'],
    codeLink: '#',
    demoLink: '#',
  },
  {
    title: 'Pipex',
    content: 'Unix pipeline reproducer for chaining commands through pipes and process spawning',
    tags: ['C', 'Unix', 'IPC'],
    codeLink: '#',
    demoLink: '#',
  },
  {
    title: 'Push Swap',
    content: 'Efficient sorting algorithm using two stacks with minimal operations and stack operations counter',
    tags: ['C', 'Algorithms', 'Optimization'],
    codeLink: '#',
    demoLink: '#',
  },
  {
    title: 'So Long',
    content: 'Top-down 2D game with sprite animations, collision detection, and keyboard controls',
    tags: ['C', 'Graphics', 'Games'],
    codeLink: '#',
    demoLink: '#',
  },
  {
    title: 'Ft Transcendence',
    content: 'Full-stack web application with real-time multiplayer game features and WebSocket integration',
    tags: ['React', 'Node.js', 'WebSockets'],
    codeLink: '#',
    demoLink: '#',
  },
  {
    title: 'Inception',
    content: 'Docker containerization project with NGINX, WordPress, MariaDB and volumes orchestration',
    tags: ['Docker', 'Linux', 'DevOps'],
    codeLink: '#',
    demoLink: '#',
  },
  {
    title: 'Get Next Line',
    content: 'Efficient line-by-line file reading function with dynamic buffer management',
    tags: ['C', 'File I/O', 'Buffers'],
    codeLink: '#',
    demoLink: '#',
  },
];

const INITIAL_DISPLAY = 6;

export function ProjectsCheatSheet() {
  const [showAll, setShowAll] = useState(false);
  const displayedProjects = showAll ? projectsData : projectsData.slice(0, INITIAL_DISPLAY);
  const hasMore = projectsData.length > INITIAL_DISPLAY;

  return (
    <div id="projects" className="relative w-full px-6 py-20">
      <div className="relative z-10 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <div className="inline-flex items-center gap-3 px-5 py-2 bg-slate-900/30 border border-cyan-500/20 rounded-full mb-6">
            <FolderGit2 className="w-4 h-4 text-cyan-400" />
            <span className="font-mono text-sm text-cyan-400 uppercase tracking-wider">
              Featured Work
            </span>
          </div>
          <h2 className="font-mono text-4xl md:text-5xl font-bold text-white mb-3">
            Projects
          </h2>
          <div className="w-20 h-0.5 bg-cyan-500/40" />
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {displayedProjects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: (index % INITIAL_DISPLAY) * 0.08 }}
              viewport={{ once: true }}
            >
              <ProjectCard
                title={project.title}
                content={project.content}
                tags={project.tags}
                codeLink={project.codeLink}
                demoLink={project.demoLink}
              />
            </motion.div>
          ))}
        </div>

        {/* "Show All Projects" Button */}
        {hasMore && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mt-12 mb-8 flex justify-center pointer-events-auto"
          >
            <motion.button
              onClick={() => setShowAll(!showAll)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="px-8 py-3 rounded-lg font-mono text-sm font-semibold text-cyan-300 border border-cyan-500/40 bg-cyan-500/10 hover:bg-cyan-500/20 hover:border-cyan-500/60 transition-all duration-300 flex items-center gap-2 uppercase tracking-wide cursor-pointer"
            >
              {showAll ? 'Show Less' : `View All Projects (${projectsData.length})`}
              <motion.div
                animate={{ rotate: showAll ? 180 : 0 }}
                transition={{ duration: 0.3 }}
              >
                <ChevronDown className="w-4 h-4" />
              </motion.div>
            </motion.button>
          </motion.div>
        )}
      </div>
    </div>
  );
}

import { Wrench, Box, Cpu, Code, Database } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

export function Skills() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        setMousePosition({
          x: (e.clientX - rect.left - rect.width / 2) / 20,
          y: (e.clientY - rect.top - rect.height / 2) / 20,
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const skills = [
    { 
      category: 'Languages', 
      items: ['C++', 'C', 'Python', 'Rust', 'Shell'],
      icon: Code,
      color: 'from-cyan-500 to-blue-500',
      position: 'top-left'
    },
    { 
      category: 'Systems', 
      items: ['Linux', 'Docker', 'Kubernetes', 'Network Programming', 'UNIX'],
      icon: Cpu,
      color: 'from-purple-500 to-pink-500',
      position: 'top-right'
    },
    { 
      category: 'Concepts', 
      items: ['Distributed Systems', 'Concurrency', 'Memory Management', 'Algorithms'],
      icon: Database,
      color: 'from-green-500 to-emerald-500',
      position: 'bottom-left'
    },
    { 
      category: 'Tools', 
      items: ['Git', 'Make', 'CMake', 'GDB', 'Valgrind'],
      icon: Wrench,
      color: 'from-orange-500 to-red-500',
      position: 'bottom-right'
    },
  ];

  return (
    <section 
      id="skills" 
      ref={sectionRef}
      className="relative py-32 px-6 overflow-hidden"
    >
      {/* Floating background elements */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Animated grid */}
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `
              linear-gradient(rgba(6, 182, 212, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(6, 182, 212, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
            transform: `translate(${mousePosition.x}px, ${mousePosition.y}px)`,
            transition: 'transform 0.3s ease-out'
          }}
        />
        
        {/* Floating orbs */}
        <div 
          className="absolute top-20 left-1/4 w-64 h-64 bg-cyan-500/20 rounded-full blur-3xl animate-pulse"
          style={{
            transform: `translate(${mousePosition.x * 2}px, ${mousePosition.y * 2}px)`,
            transition: 'transform 0.5s ease-out'
          }}
        />
        <div 
          className="absolute bottom-20 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse"
          style={{
            transform: `translate(${-mousePosition.x * 1.5}px, ${-mousePosition.y * 1.5}px)`,
            transition: 'transform 0.5s ease-out',
            animationDelay: '1s'
          }}
        />
        
        {/* Geometric shapes */}
        <div 
          className="absolute top-32 right-20 w-32 h-32 border border-cyan-500/20 rotate-45"
          style={{
            transform: `rotate(45deg) translate(${mousePosition.x * 3}px, ${mousePosition.y * 3}px)`,
            transition: 'transform 0.4s ease-out'
          }}
        />
        <div 
          className="absolute bottom-32 left-20 w-24 h-24 border border-purple-500/20"
          style={{
            transform: `translate(${-mousePosition.x * 2.5}px, ${-mousePosition.y * 2.5}px)`,
            transition: 'transform 0.4s ease-out'
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-white/5 backdrop-blur-xl border border-white/10 rounded-full mb-6">
            <Wrench className="w-5 h-5 text-cyan-400" />
            <span className="font-mono text-sm text-cyan-400 uppercase tracking-wider">
              Technical Arsenal
            </span>
          </div>
          <h2 className="font-mono text-4xl md:text-6xl font-bold text-white mb-4">
            ./skills
          </h2>
          <div className="w-24 h-1 mx-auto bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full" />
        </div>

        <div className="grid lg:grid-cols-3 gap-8 items-center">
          {/* Left Column - Skills 1 & 3 */}
          <div className="space-y-8">
            {[skills[0], skills[2]].map((skillGroup, index) => {
              const Icon = skillGroup.icon;
              return (
                <div 
                  key={index}
                  className="group relative"
                  style={{
                    transform: `translate(${mousePosition.x * 0.5}px, ${mousePosition.y * 0.5}px)`,
                    transition: 'transform 0.3s ease-out'
                  }}
                >
                  {/* Glassmorphism card */}
                  <div className="relative p-6 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl hover:bg-white/10 hover:border-white/20 transition-all duration-300 group-hover:scale-105">
                    {/* Gradient overlay on hover */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${skillGroup.color} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-300`} />
                    
                    <div className="relative z-10">
                      <div className="flex items-center gap-3 mb-4">
                        <div className={`p-2 bg-gradient-to-br ${skillGroup.color} rounded-lg`}>
                          <Icon className="w-5 h-5 text-white" />
                        </div>
                        <h3 className="font-mono text-lg font-semibold text-white">
                          {skillGroup.category}
                        </h3>
                      </div>
                      
                      <ul className="space-y-2">
                        {skillGroup.items.map((skill, skillIndex) => (
                          <li 
                            key={skillIndex}
                            className="flex items-center gap-2 text-gray-300 text-sm"
                          >
                            <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full" />
                            {skill}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Center Column - 3D Model Placeholder */}
          <div className="relative h-[600px] flex items-center justify-center">
            <div 
              className="relative w-full h-full"
              style={{
                transform: `rotateY(${mousePosition.x * 0.5}deg) rotateX(${-mousePosition.y * 0.5}deg)`,
                transition: 'transform 0.3s ease-out',
                transformStyle: 'preserve-3d'
              }}
            >
              {/* 3D WebGL Placeholder */}
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-purple-500/10 to-pink-500/10 backdrop-blur-xl border border-white/20 rounded-3xl overflow-hidden">
                {/* Grid overlay */}
                <div 
                  className="absolute inset-0 opacity-30"
                  style={{
                    backgroundImage: `
                      linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px),
                      linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px)
                    `,
                    backgroundSize: '30px 30px'
                  }}
                />
                
                {/* Center content */}
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <Box className="w-24 h-24 text-cyan-400 mb-6 animate-pulse" />
                  <div className="text-center px-6">
                    <p className="font-mono text-white text-lg mb-2">3D MODEL VIEWPORT</p>
                    <p className="text-gray-400 text-sm">WebGL / Three.js Integration</p>
                    <div className="mt-6 flex items-center justify-center gap-4">
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                      <span className="text-xs text-gray-500 font-mono">READY</span>
                    </div>
                  </div>
                </div>
                
                {/* Corner accents */}
                <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-cyan-400" />
                <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-cyan-400" />
                <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-cyan-400" />
                <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-cyan-400" />
              </div>

              {/* Floating rings around 3D placeholder */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="absolute w-[120%] h-[120%] border border-cyan-500/20 rounded-full animate-spin" style={{ animationDuration: '20s' }} />
                <div className="absolute w-[140%] h-[140%] border border-purple-500/20 rounded-full animate-spin" style={{ animationDuration: '30s', animationDirection: 'reverse' }} />
              </div>
            </div>
          </div>

          {/* Right Column - Skills 2 & 4 */}
          <div className="space-y-8">
            {[skills[1], skills[3]].map((skillGroup, index) => {
              const Icon = skillGroup.icon;
              return (
                <div 
                  key={index}
                  className="group relative"
                  style={{
                    transform: `translate(${-mousePosition.x * 0.5}px, ${mousePosition.y * 0.5}px)`,
                    transition: 'transform 0.3s ease-out'
                  }}
                >
                  {/* Glassmorphism card */}
                  <div className="relative p-6 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl hover:bg-white/10 hover:border-white/20 transition-all duration-300 group-hover:scale-105">
                    {/* Gradient overlay on hover */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${skillGroup.color} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-300`} />
                    
                    <div className="relative z-10">
                      <div className="flex items-center gap-3 mb-4">
                        <div className={`p-2 bg-gradient-to-br ${skillGroup.color} rounded-lg`}>
                          <Icon className="w-5 h-5 text-white" />
                        </div>
                        <h3 className="font-mono text-lg font-semibold text-white">
                          {skillGroup.category}
                        </h3>
                      </div>
                      
                      <ul className="space-y-2">
                        {skillGroup.items.map((skill, skillIndex) => (
                          <li 
                            key={skillIndex}
                            className="flex items-center gap-2 text-gray-300 text-sm"
                          >
                            <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full" />
                            {skill}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

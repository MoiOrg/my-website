import { User, Code, Cpu } from 'lucide-react';

export function About() {
  return (
    <section id="about" className="py-20 px-6 bg-black/20">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <User className="w-6 h-6 text-cyan-400" />
          <h2 className="font-mono text-3xl md:text-4xl font-bold text-white">
            ./about
          </h2>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <p className="text-gray-300 leading-relaxed">
              I'm a software engineering student at <span className="text-cyan-400 font-semibold">42 Lyon</span>, 
              where I'm building a strong foundation in computer science through peer-to-peer learning 
              and project-based education.
            </p>
            <p className="text-gray-300 leading-relaxed">
              My focus is on systems programming, with a particular interest in C++ and the challenges 
              of building distributed, high-performance applications. I believe in writing clean, 
              efficient code that solves real problems.
            </p>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-start gap-4 p-4 bg-black/40 border border-gray-800 rounded">
              <Code className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-mono text-lg font-semibold text-white mb-1">
                  Systems Developer
                </h3>
                <p className="text-sm text-gray-400">
                  Low-level programming, memory management, and performance optimization
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-4 p-4 bg-black/40 border border-gray-800 rounded">
              <Cpu className="w-5 h-5 text-purple-400 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-mono text-lg font-semibold text-white mb-1">
                  Architecture Enthusiast
                </h3>
                <p className="text-sm text-gray-400">
                  Designing scalable systems and microservices architectures
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

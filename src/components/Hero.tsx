import { Terminal, Code2 } from 'lucide-react';

export function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-20 relative overflow-hidden">
      {/* Grid background effect */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:50px_50px]" />
      
      <div className="max-w-4xl mx-auto relative z-10">
        <div className="flex items-center gap-2 mb-6">
          <Terminal className="w-5 h-5 text-green-400" />
          <span className="text-green-400 font-mono text-sm">student@42lyon:~$</span>
        </div>
        
        <h1 className="font-mono text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
          Software Engineer
        </h1>
        
        <div className="space-y-4 mb-8">
          <p className="text-xl md:text-2xl text-gray-300 font-light">
            Passionate about <span className="text-cyan-400 font-mono font-semibold">C++</span> and{' '}
            <span className="text-cyan-400 font-mono font-semibold">distributed systems</span>
          </p>
          <p className="text-lg text-gray-400 max-w-2xl">
            Building robust, scalable software from the ground up. Currently exploring low-level 
            systems programming and network architecture at 42 Lyon.
          </p>
        </div>
        
        <div className="flex items-center gap-4">
          <a 
            href="#projects" 
            className="px-6 py-3 bg-cyan-500 hover:bg-cyan-600 text-black font-mono font-semibold rounded transition-colors"
          >
            View Projects
          </a>
          <a 
            href="#contact" 
            className="px-6 py-3 border border-gray-600 hover:border-gray-400 text-gray-300 hover:text-white font-mono rounded transition-colors"
          >
            Get in Touch
          </a>
        </div>
        
        {/* Decorative code snippet */}
        <div className="mt-16 p-4 bg-black/40 border border-gray-800 rounded font-mono text-sm text-gray-400">
          <div className="flex items-center gap-2 mb-2">
            <Code2 className="w-4 h-4 text-cyan-400" />
            <span className="text-cyan-400">main.cpp</span>
          </div>
          <code className="block">
            <span className="text-purple-400">int</span> <span className="text-yellow-400">main</span>() {'{'}<br />
            &nbsp;&nbsp;<span className="text-gray-500">// Code that matters</span><br />
            &nbsp;&nbsp;<span className="text-purple-400">return</span> <span className="text-green-400">0</span>;<br />
            {'}'}
          </code>
        </div>
      </div>
    </section>
  );
}

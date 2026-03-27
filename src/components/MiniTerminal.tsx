import { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { X } from 'lucide-react';

interface TerminalLine {
  type: 'prompt' | 'output' | 'error';
  content: string;
}

const commands = {
  help: {
    output: `42 Mini-Terminal v1.0
Available commands:
  whoami       - Show developer info
  projects     - List 42 projects
  skills       - Technical skill breakdown
  contact      - Contact information
  clear        - Clear terminal
  help         - Show this help`,
  },
  whoami: {
    output: `Name: 42 Lyon Student
Specialization: C++ & Distributed Systems
Focus: Low-level systems, network programming
Status: Active in Technical Arsenal
Location: Lyon, France
Passion: Building scalable, performant systems`,
  },
  projects: {
    output: `Key Projects:
  Minishell      - Shell implementation with process management
  Cub3D          - 3D raycasting engine
  IRC Server     - Real-time chat with socket programming
  Pipex          - Unix pipeline reproducer
  Push_swap      - Sorting algorithm optimizer
  Philosophers   - Concurrent process simulation
  Transcendence  - Full-stack web application`,
  },
  skills: {
    output: `Languages:     C++ | C | Python | Rust | Shell
Systems:       Linux | UNIX | Docker | Kubernetes
Concepts:      Multithreading | Async I/O | Memory Management
Tools:         Git | Make | CMake | GDB | Valgrind
Architecture:  Microservices | Event-driven | Load Balancing`,
  },
  contact: {
    output: `GitHub:  github.com/yourprofile
Email:   student@42lyon.fr
LinkedIn: linkedin.com/in/yourprofile
Resume:   Available upon request`,
  },
  ls: {
    output: `src/  .git/  README.md  Makefile  package.json`,
  },
  clear: {
    output: '',
    isClear: true,
  },
};

type CommandKey = keyof typeof commands;

export function MiniTerminal() {
  const [isOpen, setIsOpen] = useState(false);
  const [lines, setLines] = useState<TerminalLine[]>([
    { type: 'prompt', content: '$ help' },
    { type: 'output', content: commands.help.output },
  ]);
  const [input, setInput] = useState('');
  const terminalRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [lines]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const handleCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    const newLines: TerminalLine[] = [...lines, { type: 'prompt', content: `$ ${cmd}` }];

    if (trimmed in commands) {
      const commandKey = trimmed as CommandKey;
      const command = commands[commandKey];

      if (commandKey === 'clear') {
        setLines([]);
        setInput('');
        return;
      }

      newLines.push({ type: 'output', content: (command as { output: string }).output });
    } else if (trimmed === '') {
      // Empty command
    } else {
      newLines.push({
        type: 'error',
        content: `command not found: ${trimmed}\nType 'help' for available commands`,
      });
    }

    setLines(newLines);
    setInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleCommand(input);
    }
  };

  return (
    <>
      {/* Floating Terminal Button */}
      <motion.button
        className="fixed bottom-8 right-8 z-[100] flex items-center justify-center w-14 h-14 rounded-full bg-cyan-500/20 border border-cyan-500/40 hover:border-cyan-400 hover:bg-cyan-500/30 transition-all duration-300 cursor-pointer"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        title="Open 42 Mini-Terminal"
      >
        <span className="font-mono text-xl text-cyan-400">{'>'}</span>
      </motion.button>

      {/* Terminal Window */}
      <motion.div
        className="fixed bottom-24 right-8 z-[100] w-96 max-h-96 rounded-2xl border border-cyan-500/30 bg-slate-950 shadow-[0_20px_60px_rgba(34,211,238,0.15)] overflow-hidden flex flex-col"
        initial={{ opacity: 0, scale: 0.8, y: 20 }}
        animate={isOpen ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.8, y: 20 }}
        transition={{ duration: 0.3 }}
        onPointerDownCapture={(e) => {
          if (e.target === e.currentTarget) {
            e.stopPropagation();
          }
        }}
      >
        {/* Terminal Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-cyan-500/20 bg-slate-900/50">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span className="font-mono text-sm text-cyan-400">student@42lyon</span>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="text-slate-400 hover:text-cyan-400 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Terminal Content */}
        <div
          ref={terminalRef}
          className="flex-1 overflow-y-auto px-4 py-3 space-y-1 font-mono text-sm scrollbar-thin scrollbar-thumb-cyan-500/30 scrollbar-track-transparent"
        >
          {lines.map((line, i) => (
            <div
              key={i}
              className={
                line.type === 'prompt'
                  ? 'text-cyan-400'
                  : line.type === 'error'
                    ? 'text-red-400'
                    : 'text-slate-300'
              }
            >
              {line.type === 'prompt' && <span className="text-cyan-500">$</span>}
              <pre className="whitespace-pre-wrap break-all">{line.content}</pre>
            </div>
          ))}
        </div>

        {/* Input Line */}
        <div className="border-t border-cyan-500/20 px-4 py-3 flex items-center gap-2 bg-slate-900/30">
          <span className="text-cyan-500 font-mono">$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 bg-transparent text-white font-mono text-sm outline-none placeholder-slate-500"
            placeholder="Type command..."
            autoComplete="off"
          />
        </div>
      </motion.div>

      {/* Backdrop */}
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}

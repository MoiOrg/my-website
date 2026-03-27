import { motion } from 'motion/react';
import { useState } from 'react';
import type { ReactNode } from 'react';

interface GlowButtonProps {
  children: ReactNode;
  href?: string;
  variant?: 'primary' | 'secondary';
  onClick?: () => void;
}

export function GlowButton({ children, href, variant = 'primary', onClick }: GlowButtonProps) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const buttonClasses = variant === 'primary'
    ? 'bg-cyan-400 text-black'
    : 'bg-slate-900/50 backdrop-blur-sm border border-slate-800 text-white';

  const glowColor = variant === 'primary' ? 'rgba(6, 182, 212, 0.4)' : 'rgba(6, 182, 212, 0.2)';

  const ButtonComponent = href ? 'a' : 'button';

  return (
    <ButtonComponent
      href={href}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      className={`group relative px-8 py-3 font-mono font-semibold rounded-lg overflow-hidden transition-all duration-300 hover:scale-105 ${buttonClasses}`}
    >
      {/* Glow effect on hover */}
      <motion.div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{
          background: `radial-gradient(circle 80px at ${mousePosition.x}px ${mousePosition.y}px, ${glowColor}, transparent)`,
        }}
      />
      
      {/* Border glow */}
      <div className="absolute -inset-0.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm -z-10">
        <div className={`absolute inset-0 rounded-lg ${variant === 'primary' ? 'bg-cyan-400/30' : 'bg-cyan-400/20'}`} />
      </div>
      
      <span className="relative z-10">{children}</span>
    </ButtonComponent>
  );
}
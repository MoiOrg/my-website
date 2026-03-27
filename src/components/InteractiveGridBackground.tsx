import { useEffect, useRef } from 'react';

export function InteractiveGridBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ x: -9999, y: -9999 });
  const frameRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
	
    window.addEventListener('resize', resizeCanvas);

    const draw = () => {
      const { width, height } = canvas.getBoundingClientRect();
      resizeCanvas();
      ctx.clearRect(0, 0, width, height);

      const dotSpacing = 40;
      const proximityRadius = 150;
      const pointer = pointerRef.current;
      const baseDotColor = 'rgba(148, 163, 184, 0.06)';
      const glowDotColor = 'rgba(34, 211, 238, 0.5)';
      const connectionColor = 'rgba(34, 211, 238, 0.2)';
      const baseRadius = 1;
      const glowRadius = 2;

      ctx.fillStyle = '#0a0a0a';
      ctx.fillRect(0, 0, width, height);

      // Calculate visible dots within range
      const visibleDots: Array<{ x: number; y: number; distance: number }> = [];

      // Draw dots
      for (let x = 0; x <= width + dotSpacing; x += dotSpacing) {
        for (let y = 0; y <= height + dotSpacing; y += dotSpacing) {
          const dx = x - pointer.x;
          const dy = y - pointer.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          const isNearby = distance < proximityRadius;

          if (isNearby) {
            visibleDots.push({ x, y, distance });
          }

          // Draw dot
          const influence = isNearby ? Math.max(0, 1 - distance / proximityRadius) : 0;
          const radius = isNearby ? baseRadius + influence * (glowRadius - baseRadius) : baseRadius;
          const color = isNearby && influence > 0.1 ? glowDotColor : baseDotColor;

          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Draw connections between nearby dots
      for (let i = 0; i < visibleDots.length; i++) {
        for (let j = i + 1; j < visibleDots.length; j++) {
          const dot1 = visibleDots[i];
          const dot2 = visibleDots[j];
          const dx = dot2.x - dot1.x;
          const dy = dot2.y - dot1.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          // Only connect nearby dots
          if (distance < 80) {
            const influence1 = Math.max(0, 1 - dot1.distance / proximityRadius);
            const influence2 = Math.max(0, 1 - dot2.distance / proximityRadius);
            const avgInfluence = (influence1 + influence2) / 2;

            ctx.strokeStyle = connectionColor;
            ctx.globalAlpha = avgInfluence * 0.5;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(dot1.x, dot1.y);
            ctx.lineTo(dot2.x, dot2.y);
            ctx.stroke();
            ctx.globalAlpha = 1;
          }
        }
      }

      frameRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  useEffect(() => {
    const handlePointerMove = (event: PointerEvent) => {
      pointerRef.current = { x: event.clientX, y: event.clientY };
    };

    window.addEventListener('pointermove', handlePointerMove);
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none">
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
}

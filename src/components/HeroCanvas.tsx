import React, { useEffect, useRef } from 'react';

export const HeroCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = 0;
    let height = 0;
    let time = 0;
    
    // Mouse tracking for hover
    const mouse = { x: -1000, y: -1000 };
    
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    
    const handleMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };
    
    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);

    const labels = [
      'SKIP_LOCKED', 'SELECT_FOR_UPDATE', 'WORKER_02', 
      'HEARTBEAT_DAEMON', 'WS_TELEMETRY', 'PG_LOCK', 
      'DEAD_LETTER', 'RETRY_QUEUE', 'CLAIMED'
    ];

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };
    resize();
    window.addEventListener('resize', resize);

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      const amplitude = height * 0.15;
      const frequency = 0.002;
      const centerY = height * 0.55;
      
      // Draw the subtle waveform lines
      ctx.lineWidth = 1;
      
      const lines = [
        { opacity: 0.45, freqMult: 1, ampMult: 1, phaseOffset: 0 },
        { opacity: 0.25, freqMult: 1.2, ampMult: 0.8, phaseOffset: Math.PI / 4 },
        { opacity: 0.15, freqMult: 0.8, ampMult: 1.2, phaseOffset: Math.PI / 2 }
      ];

      lines.forEach(line => {
        ctx.beginPath();
        ctx.strokeStyle = `rgba(124, 58, 237, ${line.opacity})`; // #7C3AED
        
        for (let x = 0; x < width; x += 5) {
          const y = centerY 
            + Math.sin(x * frequency * line.freqMult + time + line.phaseOffset) * (amplitude * line.ampMult)
            + Math.sin(x * frequency * 2.5 - time * 1.5) * (amplitude * 0.3 * line.ampMult);
          
          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.stroke();
      });

      // Draw markers and hover labels
      const markerCount = labels.length;
      const segmentWidth = width / (markerCount + 1);
      
      for (let i = 0; i < markerCount; i++) {
        const x = segmentWidth * (i + 1);
        // Place markers on the primary (brightest) line
        const y = centerY 
          + Math.sin(x * frequency + time) * amplitude 
          + Math.sin(x * frequency * 2.5 - time * 1.5) * (amplitude * 0.3);
          
        // Subtle marker point
        ctx.beginPath();
        ctx.arc(x, y, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(124, 58, 237, 0.6)';
        ctx.fill();
        
        // Hover detection
        const dx = mouse.x - x;
        const dy = mouse.y - y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < 50) {
          // Reveal point
          ctx.beginPath();
          ctx.arc(x, y, 4, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(124, 58, 237, 0.8)';
          ctx.fill();
          ctx.shadowBlur = 10;
          ctx.shadowColor = 'rgba(124, 58, 237, 0.5)';
          
          // Draw Label
          ctx.shadowBlur = 0;
          const label = labels[i];
          ctx.font = '11px monospace';
          const textWidth = ctx.measureText(label).width;
          
          // Tooltip Background
          const padding = 6;
          ctx.fillStyle = 'rgba(9, 9, 11, 0.9)'; // Near-black background
          ctx.strokeStyle = 'rgba(124, 58, 237, 0.5)'; // Violet border
          ctx.beginPath();
          ctx.roundRect(x - textWidth / 2 - padding, y - 35, textWidth + padding * 2, 22, 4);
          ctx.fill();
          ctx.stroke();
          
          // Tooltip Text
          ctx.fillStyle = '#F8FAFC'; // Near-white text
          ctx.fillText(label, x - textWidth / 2, y - 20);
          
          // Connecting line
          ctx.beginPath();
          ctx.moveTo(x, y - 5);
          ctx.lineTo(x, y - 13);
          ctx.strokeStyle = 'rgba(124, 58, 237, 0.6)';
          ctx.stroke();
        }
      }

      if (!prefersReducedMotion) {
        time += 0.005;
      }
      
      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        opacity: 0.9
      }}
    />
  );
};

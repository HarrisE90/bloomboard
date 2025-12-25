import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';

interface WaveformVisualizationProps {
  activePads: boolean[];
  mode: 'dj' | 'journal';
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  hue: number;
}

export function WaveformVisualization({ activePads, mode }: WaveformVisualizationProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();
  const timeRef = useRef(0);
  const particlesRef = useRef<Particle[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;

    // Initialize particles
    const createParticle = (x: number, y: number): Particle => ({
      x,
      y,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      life: 0,
      maxLife: 60 + Math.random() * 60,
      size: 1 + Math.random() * 2,
      hue: Math.random() * 60 + (mode === 'dj' ? 330 : 280),
    });

    const animate = () => {
      timeRef.current += 0.015;
      
      // Create ethereal dark background with subtle gradient
      const bgGradient = ctx.createLinearGradient(0, 0, width, height);
      bgGradient.addColorStop(0, 'rgba(25, 20, 28, 0.95)');
      bgGradient.addColorStop(0.5, 'rgba(35, 28, 38, 0.95)');
      bgGradient.addColorStop(1, 'rgba(28, 23, 32, 0.95)');
      ctx.fillStyle = bgGradient;
      ctx.fillRect(0, 0, width, height);

      const activeCount = activePads.filter(Boolean).length;
      const baseAmplitude = 20 + activeCount * 12;

      // Draw multiple flowing, organic waveforms with gradient colors
      for (let wave = 0; wave < 5; wave++) {
        ctx.beginPath();
        
        // Create gradient from pink to cream to gold
        const gradient = ctx.createLinearGradient(0, 0, width, 0);
        const alpha = 0.4 - wave * 0.06;
        
        if (mode === 'dj') {
          gradient.addColorStop(0, `rgba(244, 194, 211, ${alpha})`);     // Pink #F4C2D3
          gradient.addColorStop(0.3, `rgba(248, 210, 220, ${alpha})`);   // Light pink
          gradient.addColorStop(0.5, `rgba(255, 245, 238, ${alpha})`);   // Cream #FFF5EE
          gradient.addColorStop(0.7, `rgba(240, 225, 200, ${alpha})`);   // Light gold
          gradient.addColorStop(1, `rgba(232, 213, 183, ${alpha})`);     // Gold #E8D5B7
        } else {
          gradient.addColorStop(0, `rgba(212, 188, 219, ${alpha})`);
          gradient.addColorStop(0.5, `rgba(230, 210, 235, ${alpha})`);
          gradient.addColorStop(1, `rgba(200, 180, 210, ${alpha})`);
        }
        
        ctx.strokeStyle = gradient;
        ctx.lineWidth = 3 - wave * 0.4;
        ctx.shadowBlur = 20 + wave * 3;
        ctx.shadowColor = mode === 'dj' ? 'rgba(244, 194, 211, 0.6)' : 'rgba(212, 188, 219, 0.6)';
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        // Create more organic, flowing curves
        for (let x = 0; x < width; x += 1) {
          const frequency1 = 4 + wave * 0.3;
          const frequency2 = 2 + wave * 0.2;
          const frequency3 = 6 - wave * 0.3;
          
          const y =
            height / 2 +
            Math.sin((x / width) * Math.PI * frequency1 + timeRef.current + wave * 0.8) * 
              baseAmplitude * (1.2 - wave * 0.15) +
            Math.sin((x / width) * Math.PI * frequency2 + timeRef.current * 1.4 + wave) * 
              (baseAmplitude * 0.4) +
            Math.cos((x / width) * Math.PI * frequency3 + timeRef.current * 0.7) * 
              (baseAmplitude * 0.25) +
            Math.sin(timeRef.current * 2 + wave) * 5;

          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }

        ctx.stroke();
      }

      // Add sparkle particles if pads are active
      if (activeCount > 0) {
        // Create new particles along the waveform
        if (Math.random() < 0.3 * activeCount) {
          const x = Math.random() * width;
          const y = height / 2 + 
            Math.sin((x / width) * Math.PI * 4 + timeRef.current) * baseAmplitude +
            (Math.random() - 0.5) * 30;
          particlesRef.current.push(createParticle(x, y));
        }

        // Update and draw particles
        ctx.shadowBlur = 0;
        particlesRef.current = particlesRef.current.filter(particle => {
          particle.x += particle.vx;
          particle.y += particle.vy;
          particle.life += 1;

          const lifeRatio = particle.life / particle.maxLife;
          if (lifeRatio >= 1) return false;

          // Sparkle effect with varying opacity
          const opacity = Math.sin(lifeRatio * Math.PI) * (0.8 + Math.sin(timeRef.current * 5 + particle.x) * 0.2);
          
          // Draw particle with glow
          ctx.save();
          ctx.shadowBlur = 8 + Math.sin(timeRef.current * 3) * 3;
          ctx.shadowColor = `hsla(${particle.hue}, 70%, 80%, ${opacity})`;
          
          // Outer glow
          const glowGradient = ctx.createRadialGradient(
            particle.x, particle.y, 0,
            particle.x, particle.y, particle.size * 3
          );
          glowGradient.addColorStop(0, `hsla(${particle.hue}, 100%, 90%, ${opacity * 0.8})`);
          glowGradient.addColorStop(0.5, `hsla(${particle.hue}, 100%, 80%, ${opacity * 0.3})`);
          glowGradient.addColorStop(1, `hsla(${particle.hue}, 100%, 70%, 0)`);
          
          ctx.fillStyle = glowGradient;
          ctx.beginPath();
          ctx.arc(particle.x, particle.y, particle.size * 3, 0, Math.PI * 2);
          ctx.fill();

          // Core particle
          ctx.fillStyle = `hsla(${particle.hue}, 100%, 95%, ${opacity})`;
          ctx.beginPath();
          ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
          ctx.fill();
          
          ctx.restore();

          return true;
        });

        // Limit particle count
        if (particlesRef.current.length > 100) {
          particlesRef.current = particlesRef.current.slice(-100);
        }
      }

      // Add ambient glow effect at center
      if (activeCount > 0) {
        ctx.save();
        const centerGlow = ctx.createRadialGradient(
          width / 2, height / 2, 0,
          width / 2, height / 2, width / 3
        );
        const glowOpacity = 0.05 + Math.sin(timeRef.current * 0.5) * 0.03;
        centerGlow.addColorStop(0, mode === 'dj' 
          ? `rgba(244, 194, 211, ${glowOpacity})` 
          : `rgba(212, 188, 219, ${glowOpacity})`);
        centerGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = centerGlow;
        ctx.fillRect(0, 0, width, height);
        ctx.restore();
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [activePads, mode]);

  return (
    <div className="relative w-full h-full">
      <motion.canvas
        ref={canvasRef}
        width={800}
        height={200}
        className="w-full h-full"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        style={{ 
          filter: 'blur(0.5px)',
          mixBlendMode: 'screen'
        }}
      />
      {/* Screen reflection overlay */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            linear-gradient(
              120deg,
              rgba(255, 255, 255, 0.05) 0%,
              rgba(255, 255, 255, 0.02) 30%,
              rgba(255, 255, 255, 0) 50%,
              rgba(255, 255, 255, 0) 100%
            )
          `,
        }}
      />
    </div>
  );
}

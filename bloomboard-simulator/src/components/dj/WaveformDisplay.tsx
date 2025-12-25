import { motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';

interface WaveformDisplayProps {
  activePads: boolean[];
}

export function WaveformDisplay({ activePads }: WaveformDisplayProps) {
  const canvasRefs = [
    useRef<HTMLCanvasElement>(null),
    useRef<HTMLCanvasElement>(null),
    useRef<HTMLCanvasElement>(null),
    useRef<HTMLCanvasElement>(null),
  ];

  const colors = ['#F4C2D3', '#E8D5B7', '#D4BCDB', '#F5BDC8'];
  const [progress, setProgress] = useState(0);

  // Animate progress for first track
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => (prev + 0.5) % 100);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const animations: number[] = [];

    canvasRefs.forEach((canvasRef, index) => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const width = canvas.width;
      const height = canvas.height;
      let time = 0;

      const animate = () => {
        ctx.clearRect(0, 0, width, height);

        if (activePads[index]) {
          // Draw active waveform
          ctx.beginPath();
          ctx.strokeStyle = colors[index];
          ctx.lineWidth = 2;
          ctx.shadowBlur = 8;
          ctx.shadowColor = colors[index];

          for (let x = 0; x < width; x += 2) {
            const y =
              height / 2 +
              Math.sin((x / width) * Math.PI * 8 + time) * (height * 0.3) +
              Math.sin((x / width) * Math.PI * 3 + time * 1.5) * (height * 0.1);
            
            if (x === 0) {
              ctx.moveTo(x, y);
            } else {
              ctx.lineTo(x, y);
            }
          }

          ctx.stroke();

          // Draw bars
          ctx.shadowBlur = 0;
          for (let i = 0; i < 50; i++) {
            const barHeight = Math.abs(Math.sin(time + i * 0.2) * height * 0.6);
            const x = (width / 50) * i;
            
            ctx.fillStyle = `${colors[index]}40`;
            ctx.fillRect(x, height / 2 - barHeight / 2, width / 50 - 2, barHeight);
          }

          // Draw progress indicator for first track
          if (index === 0) {
            const progressX = (progress / 100) * width;
            
            // Progress line
            ctx.beginPath();
            ctx.strokeStyle = colors[index];
            ctx.lineWidth = 3;
            ctx.shadowBlur = 12;
            ctx.shadowColor = colors[index];
            ctx.moveTo(progressX, 0);
            ctx.lineTo(progressX, height);
            ctx.stroke();

            // Progress circle at top
            ctx.beginPath();
            ctx.fillStyle = colors[index];
            ctx.shadowBlur = 8;
            ctx.arc(progressX, 10, 5, 0, Math.PI * 2);
            ctx.fill();
          }
        } else {
          // Draw flat line when inactive
          ctx.beginPath();
          ctx.strokeStyle = `${colors[index]}40`;
          ctx.lineWidth = 1;
          ctx.moveTo(0, height / 2);
          ctx.lineTo(width, height / 2);
          ctx.stroke();
        }

        time += 0.05;
        animations[index] = requestAnimationFrame(animate);
      };

      animate();
    });

    return () => {
      animations.forEach((id) => {
        if (id) cancelAnimationFrame(id);
      });
    };
  }, [activePads, progress]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="bg-gradient-to-br from-white/70 to-white/50 backdrop-blur-sm rounded-3xl p-8 border border-[#E8D5B7]/20"
      style={{ boxShadow: '0px 4px 16px rgba(0, 0, 0, 0.08)' }}
    >
      <h2 className="mb-6 text-[#6B5D54]\">Waveform Tracks</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {canvasRefs.map((canvasRef, index) => {
          const isActive = activePads[index];
          
          return (
            <div
              key={index}
              className={`
                rounded-2xl p-5 shadow-sm border transition-all duration-300
                ${isActive 
                  ? 'bg-white shadow-lg border-[#F4C2D3]/30 ring-1 ring-[#F4C2D3]/20' 
                  : 'bg-white/90 border-white/50 hover:shadow-md'
                }
              `}
            >
              <div className="flex items-center gap-2 mb-3 justify-between">
                <div className="flex items-center gap-2">
                  <motion.div
                    className="w-3 h-3 rounded-full shadow-sm"
                    style={{ backgroundColor: colors[index] }}
                    animate={isActive ? {
                      scale: [1, 1.3, 1],
                      boxShadow: [
                        `0 0 0 0 ${colors[index]}40`,
                        `0 0 0 4px ${colors[index]}20`,
                        `0 0 0 0 ${colors[index]}40`,
                      ]
                    } : {}}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                    }}
                  />
                  <p className="text-xs text-gray-700">Track {index + 1}</p>
                </div>
                {index === 0 && isActive && (
                  <motion.p 
                    className="text-[10px] text-[#F4C2D3]"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    {Math.round(progress)}%
                  </motion.p>
                )}
              </div>
              <div className="relative">
                <canvas
                  ref={canvasRef}
                  width={300}
                  height={120}
                  className="w-full h-32 rounded-lg"
                />
              </div>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}

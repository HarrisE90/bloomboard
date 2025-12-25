import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Music, FileText, Moon, Heart, Sparkles, Flower2, ArrowRight } from 'lucide-react';

export function Landing() {
  const navigate = useNavigate();

  const features = [
    { icon: Music, label: 'Audio Effects', color: 'from-pink-200 to-pink-300' },
    { icon: FileText, label: 'Daily Journal', color: 'from-purple-200 to-purple-300' },
    { icon: Moon, label: 'Moon Phases', color: 'from-indigo-200 to-indigo-300' },
    { icon: Heart, label: 'Mood Tracking', color: 'from-rose-200 to-rose-300' }
  ];

  const steps = [
    { step: '01', title: 'Create', description: 'Touch petal pads to blend audio layers', icon: Sparkles },
    { step: '02', title: 'Mix', description: 'Shape sound with rotary controls', icon: Music },
    { step: '03', title: 'Journal', description: 'Capture your creative journey', icon: FileText },
    { step: '04', title: 'Bloom', description: 'Watch creativity flourish', icon: Flower2 }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FFF5EE] via-[#FFE4E9] to-[#E6E6FA] overflow-x-hidden relative">
      {/* Floating Particles Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            initial={{ 
              x: `${Math.random() * 100}%`, 
              y: `${Math.random() * 100}%`,
              scale: 0,
              opacity: 0
            }}
            animate={{
              y: [`${Math.random() * 100}%`, `${Math.random() * 100}%`],
              x: [`${Math.random() * 100}%`, `${Math.random() * 100}%`],
              scale: [0, 1, 0.8, 0],
              rotate: [0, 180, 360],
              opacity: [0, 0.5, 0.3, 0]
            }}
            transition={{
              duration: 15 + Math.random() * 10,
              repeat: Infinity,
              delay: i * 1.5,
              ease: "easeInOut"
            }}
          >
            <Flower2 
              className="text-[#F4C2D3]" 
              size={30 + Math.random() * 40} 
              strokeWidth={1}
            />
          </motion.div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-8 relative z-10">
        
        {/* SCROLL 1 - HERO */}
        <section className="min-h-screen flex flex-col justify-center py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            {/* Logo */}
            <motion.div
              className="inline-block mb-6"
              animate={{ 
                rotate: [0, 5, -5, 0],
                scale: [1, 1.08, 1]
              }}
              transition={{ 
                duration: 3,
                repeat: Infinity,
                repeatDelay: 1
              }}
            >
              <Flower2 className="w-32 h-32 mx-auto text-[#F4C2D3]" strokeWidth={1.5} />
            </motion.div>
            
            {/* Title & Tagline */}
            <h1 className="text-8xl font-serif font-bold text-gray-800 mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
              Bloomboard
            </h1>
            <p className="text-3xl text-gray-700 font-medium mb-8">
              Where Creativity Blooms Through Sound and Reflection
            </p>
            
            {/* Description */}
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed mb-16">
              A <span className="font-semibold text-[#F4C2D3]">feminine DJ interface</span> and{' '}
              <span className="font-semibold text-[#DDA0DD]">sacred digital garden</span> that harmonizes music creation with mindful journaling.
            </p>
            
            {/* Mode Buttons */}
            <div className="flex gap-6 justify-center mb-20 flex-wrap">
              <motion.button
                onClick={() => navigate('/dj')}
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.98 }}
                className="group bg-gradient-to-br from-[#F4C2D3] to-[#FFB6C1] text-white px-12 py-6 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300"
              >
                <div className="flex items-center gap-4">
                  <Sparkles className="w-8 h-8" />
                  <div className="text-left">
                    <div className="text-2xl font-semibold">DJ Mode</div>
                    <div className="text-sm opacity-90">Create & Mix</div>
                  </div>
                  <ArrowRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </motion.button>

              <motion.button
                onClick={() => navigate('/journal')}
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.98 }}
                className="group bg-gradient-to-br from-[#E6E6FA] to-[#DDA0DD] text-white px-12 py-6 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300"
              >
                <div className="flex items-center gap-4">
                  <FileText className="w-8 h-8" />
                  <div className="text-left">
                    <div className="text-2xl font-semibold">Journal Mode</div>
                    <div className="text-sm opacity-90">Reflect & Grow</div>
                  </div>
                  <ArrowRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </motion.button>
            </div>
            
            {/* Compact Feature Icons */}
            <div className="grid grid-cols-4 gap-6 max-w-3xl mx-auto">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                  whileHover={{ y: -6, scale: 1.05 }}
                  className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-md hover:shadow-xl transition-all cursor-pointer"
                >
                  <div className={`w-16 h-16 mx-auto mb-3 rounded-full bg-gradient-to-br ${feature.color} flex items-center justify-center`}>
                    <feature.icon className="w-8 h-8 text-gray-700" strokeWidth={1.5} />
                  </div>
                  <p className="text-sm font-semibold text-gray-700">{feature.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* SCROLL 2 - HOW IT WORKS + CTA */}
        <section className="min-h-screen flex flex-col justify-between py-24 gap-16">
          {/* How It Works */}
          <div className="bg-white/60 backdrop-blur-md rounded-3xl p-16 shadow-xl">
            <h2 className="text-5xl font-serif font-bold text-center text-gray-800 mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
              How It Works
            </h2>
            <p className="text-center text-gray-600 mb-16 text-xl">
              Your creative journey in four harmonious steps
            </p>
            
            <div className="grid grid-cols-4 gap-12 max-w-6xl mx-auto">
              {steps.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 }}
                  className="text-center relative"
                >
                  <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-[#F4C2D3] to-[#FFB6C1] text-white font-bold text-xl mb-6 shadow-lg">
                    {step.step}
                  </div>
                  <step.icon className="w-12 h-12 mx-auto mb-4 text-gray-700" strokeWidth={1.5} />
                  <h3 className="text-2xl font-bold text-gray-800 mb-3">{step.title}</h3>
                  <p className="text-base text-gray-600 leading-relaxed">{step.description}</p>
                  
                  {index < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-10 -right-6 w-12 h-1 bg-gradient-to-r from-[#F4C2D3] to-transparent rounded-full" />
                  )}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Demo & Quote + CTA */}
          <div className="space-y-12">
            {/* Demo & Quote Side by Side */}
            <div className="grid md:grid-cols-2 gap-10">
              {/* Interactive Demo */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.03 }}
                onClick={() => navigate('/dj')}
                className="bg-gradient-to-br from-[#F4C2D3]/30 to-[#DDA0DD]/30 rounded-3xl p-16 backdrop-blur-md border-2 border-white/60 shadow-xl cursor-pointer group flex flex-col justify-center"
              >
                <h3 className="text-4xl font-serif font-bold text-gray-800 mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
                  See It in Action
                </h3>
                <p className="text-lg text-gray-600 mb-10">
                  Experience the elegant interface
                </p>
                <div className="flex items-center justify-center gap-6 py-16 group-hover:scale-110 transition-transform">
                  <Sparkles className="w-20 h-20 text-[#F4C2D3]" strokeWidth={1.5} />
                  <Music className="w-20 h-20 text-[#DDA0DD]" strokeWidth={1.5} />
                </div>
                <p className="text-center text-lg font-semibold text-gray-700">
                  Click to explore DJ interface →
                </p>
              </motion.div>

              {/* Philosophy Quote */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-white/80 backdrop-blur-md rounded-3xl p-16 shadow-xl flex flex-col justify-center"
              >
                <Flower2 className="w-16 h-16 text-[#F4C2D3] mx-auto mb-8 opacity-50" strokeWidth={1} />
                <blockquote className="text-2xl font-serif italic text-gray-700 leading-relaxed mb-8 text-center" style={{ fontFamily: 'Playfair Display, serif' }}>
                  "Creativity is not just expression—it's a sacred practice of listening, creating, and reflecting."
                </blockquote>
                <p className="text-center text-lg text-gray-500 font-medium">The Bloomboard Philosophy</p>
              </motion.div>
            </div>

            {/* CTA Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-[#F4C2D3] to-[#DDA0DD] rounded-3xl p-20 shadow-2xl text-center relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMSIgb3BhY2l0eT0iMC4xIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-30" />
              
              <div className="relative z-10">
                <motion.div
                  animate={{ 
                    scale: [1, 1.15, 1],
                    rotate: [0, 15, -15, 0]
                  }}
                  transition={{ 
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="inline-block mb-8"
                >
                  <Sparkles className="w-20 h-20 text-white" strokeWidth={1.5} />
                </motion.div>
                
                <h2 className="text-5xl font-serif font-bold text-white mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
                  Begin Your Creative Journey
                </h2>
                <p className="text-2xl text-white/95 mb-10 max-w-2xl mx-auto">
                  Let your creativity bloom through sound and reflection
                </p>
                
                <div className="flex gap-6 justify-center flex-wrap">
                  <motion.button
                    onClick={() => navigate('/dj')}
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-white text-[#F4C2D3] px-12 py-5 rounded-full font-bold text-xl shadow-xl hover:shadow-2xl transition-all"
                  >
                    Start Blooming →
                  </motion.button>
                  <motion.button
                    onClick={() => navigate('/journal')}
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-white/20 backdrop-blur-sm text-white border-2 border-white/70 px-12 py-5 rounded-full font-bold text-xl hover:bg-white/30 transition-all"
                  >
                    Explore Journal
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Minimal Footer */}
        <footer className="text-center text-gray-500 text-base italic py-12">
          🌸 A space where creativity and consciousness intertwine 🌸
        </footer>
      </div>
    </div>
  );
}

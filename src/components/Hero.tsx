import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import SectionIndicator from './SectionIndicator';

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center relative overflow-hidden">
      {/* Background Image - Seamless blend */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1920&q=80&fit=crop"
          alt="Elite athlete training"
          className="w-full h-full object-cover object-center"
        />
        {/* Gradient overlays for seamless blend */}
        <div className="absolute inset-0 bg-gradient-to-r from-midnight-slate via-midnight-slate/80 to-midnight-slate/40" />
        <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-midnight-slate/60" />
        <div 
          className="absolute inset-0 opacity-40"
          style={{
            background: 'radial-gradient(circle at 70% 50%, rgba(255, 95, 31, 0.15) 0%, transparent 60%)'
          }}
        />
      </div>
      
      {/* Section Indicator */}
      <SectionIndicator currentSection={1} totalSections={5} />
      
      <div className="max-w-[1920px] mx-auto w-full px-6 md:px-12 lg:px-16 relative z-10 grid grid-cols-12 gap-4 items-center min-h-screen">

        {/* Left: Typography */}
        <motion.div
          className="col-span-12 md:col-span-4 flex flex-col justify-center"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h1
            className="text-7xl md:text-9xl lg:text-[12rem] font-bold font-condensed leading-[0.9] mb-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            <span 
              className="text-transparent stroke-text"
            >
              YOUR
            </span>
            <br />
            <span className="text-white">WORKOUT</span>
          </motion.h1>
          
          <motion.a
            href="#pricing"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="flex items-center gap-3 group cursor-pointer w-fit"
            onClick={(e) => {
              e.preventDefault();
              const element = document.querySelector('#pricing');
              if (element) {
                element.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }
            }}
          >
            <span className="text-lg font-sans uppercase tracking-wider">Start Now</span>
            <ArrowRight 
              size={20} 
              className="text-burnt-orange group-hover:translate-x-2 transition-transform duration-300"
            />
          </motion.a>
        </motion.div>

        {/* Center/Right: Spacer for image visibility */}
        <motion.div
          className="col-span-12 md:col-span-5 relative h-[70vh] md:h-screen"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          {/* Image is now in background, this space allows it to show through */}
        </motion.div>

        {/* Far Right: Vertical Text */}
        <motion.div
          className="hidden lg:flex col-span-2 items-center justify-center h-full relative"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <div className="relative px-8">
            {/* Decorative vertical line */}
            <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-burnt-orange via-white/30 to-transparent" />
            
            <div className="writing-vertical-rl relative z-10">
              <motion.div
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7, duration: 0.6 }}
                className="mb-8"
              >
                <div className="text-white font-mono text-lg uppercase tracking-[0.3em] font-bold">
                  YOUR WORKOUT
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.9, duration: 0.6 }}
                className="mb-8 relative"
              >
                <div className="absolute -left-4 top-0 bottom-0 w-1 bg-burnt-orange/50" />
                <div 
                  className="text-burnt-orange font-mono text-xl uppercase tracking-[0.3em] font-bold relative px-4 py-2"
                  style={{
                    background: 'linear-gradient(90deg, rgba(255, 95, 31, 0.1) 0%, transparent 100%)',
                    borderLeft: '2px solid rgba(255, 95, 31, 0.3)',
                  }}
                >
                  NO PAIN NO GAIN
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.1, duration: 0.6 }}
              >
                <div className="text-white/90 font-mono text-lg uppercase tracking-[0.3em] font-semibold">
                  RIGHT NOW
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}


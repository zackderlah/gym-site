import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Instagram, Twitter } from 'lucide-react';
import { trainers } from '../constants';
import SectionIndicator from './SectionIndicator';

export default function Trainers() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  return (
    <section id="about" className="py-24 px-4 relative" ref={ref}>
      <SectionIndicator currentSection={6} totalSections={6} />
      <div className="max-w-7xl mx-auto">
        <motion.h2
          className="text-5xl md:text-6xl font-bold font-condensed text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          MEET OUR COACHES
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {trainers.map((trainer, index) => (
            <motion.div
              key={trainer.id}
              className="relative rounded-2xl overflow-hidden border border-white/10 group cursor-pointer"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              onMouseEnter={() => setHoveredId(trainer.id)}
              onMouseLeave={() => setHoveredId(null)}
              whileHover={{ scale: 1.05 }}
            >
              <div className="relative h-[400px]">
                <img
                  src={trainer.image}
                  alt={trainer.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-midnight-slate via-transparent to-transparent" />
                
                {/* Bio overlay */}
                <motion.div
                  className="absolute inset-0 bg-midnight-slate/95 p-6 flex flex-col justify-end"
                  initial={{ opacity: 0 }}
                  animate={{
                    opacity: hoveredId === trainer.id ? 1 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <h3 className="text-2xl font-bold font-condensed mb-1">
                    {trainer.name}
                  </h3>
                  <p className="text-burnt-orange font-mono text-sm mb-4">
                    {trainer.role}
                  </p>
                  <p className="text-white/80 font-sans text-sm mb-4">
                    {trainer.bio}
                  </p>
                  <div className="flex gap-4">
                    <a
                      href={`https://instagram.com/${trainer.social.instagram.replace('@', '')}`}
                      className="text-white/60 hover:text-burnt-orange transition-colors"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Instagram size={20} />
                    </a>
                    <a
                      href={`https://twitter.com/${trainer.social.twitter.replace('@', '')}`}
                      className="text-white/60 hover:text-burnt-orange transition-colors"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Twitter size={20} />
                    </a>
                  </div>
                </motion.div>
              </div>

              {/* Name overlay (visible when not hovered) */}
              <motion.div
                className="absolute bottom-0 left-0 right-0 p-6"
                initial={{ opacity: 1 }}
                animate={{
                  opacity: hoveredId === trainer.id ? 0 : 1,
                }}
                transition={{ duration: 0.3 }}
              >
                <h3 className="text-2xl font-bold font-condensed">
                  {trainer.name}
                </h3>
                <p className="text-burnt-orange font-mono text-sm">
                  {trainer.role}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}


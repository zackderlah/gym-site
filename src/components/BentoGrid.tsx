import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { services } from '../constants';
import SectionIndicator from './SectionIndicator';

export default function BentoGrid() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="training" className="py-24 px-4 relative" ref={ref}>
      <SectionIndicator currentSection={2} totalSections={5} />
      <div className="max-w-7xl mx-auto">
        <motion.h2
          className="text-5xl md:text-6xl font-bold font-condensed text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          TRAINING PROGRAMS
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              className="group relative rounded-2xl overflow-hidden border border-white/10 cursor-pointer h-[400px]"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="absolute inset-0">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-midnight-slate via-midnight-slate/50 to-transparent" />
                <div className="absolute inset-0 bg-burnt-orange/0 group-hover:bg-burnt-orange/20 transition-all duration-300" />
              </div>
              
              <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-0 group-hover:translate-y-0 transition-transform duration-300">
                <h3 className="text-3xl font-bold font-condensed mb-2">
                  {service.title}
                </h3>
                <p className="text-white/80 font-sans opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}


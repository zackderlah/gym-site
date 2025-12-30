import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

interface SectionIndicatorProps {
  currentSection: number;
  totalSections: number;
}

export default function SectionIndicator({ currentSection, totalSections }: SectionIndicatorProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const formattedCurrent = String(currentSection).padStart(2, '0');
  const formattedTotal = String(totalSections).padStart(2, '0');

  return (
    <motion.div
      ref={ref}
      className="hidden md:flex flex-col items-center gap-4 absolute left-6 top-1/2 transform -translate-y-1/2 z-10"
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : {}}
      transition={{ duration: 0.8 }}
    >
      <motion.span
        className="text-burnt-orange font-mono text-sm"
        initial={{ opacity: 0, y: -10 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
      >
        {formattedCurrent}
      </motion.span>
      <div className="w-px h-32 bg-burnt-orange/30" />
      <motion.span
        className="text-white/30 font-mono text-sm"
        initial={{ opacity: 0, y: 10 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
      >
        {formattedTotal}
      </motion.span>
    </motion.div>
  );
}


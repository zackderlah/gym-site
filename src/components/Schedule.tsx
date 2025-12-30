import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Clock, User } from 'lucide-react';
import { classSchedule } from '../constants';
import SectionIndicator from './SectionIndicator';

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export default function Schedule() {
  const [selectedDay, setSelectedDay] = useState('Monday');
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const filteredClasses = classSchedule.filter(
    (classItem) => classItem.day === selectedDay
  );

  return (
    <section id="schedule" className="py-24 px-4 bg-gradient-to-b from-midnight-slate to-midnight-slate/50 relative" ref={ref}>
      <SectionIndicator currentSection={4} totalSections={5} />
      <div className="max-w-7xl mx-auto">
        <motion.h2
          className="text-5xl md:text-6xl font-bold font-condensed text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          CLASS SCHEDULE
        </motion.h2>

        {/* Day Picker */}
        <div className="flex gap-4 mb-12 overflow-x-auto pb-4">
          {days.map((day) => (
            <motion.button
              key={day}
              onClick={() => setSelectedDay(day)}
              className={`px-6 py-3 rounded-xl font-mono text-sm whitespace-nowrap transition-all ${
                selectedDay === day
                  ? 'bg-burnt-orange text-white'
                  : 'bg-white/5 text-white/60 hover:bg-white/10'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5 }}
            >
              {day.slice(0, 3)}
            </motion.button>
          ))}
        </div>

        {/* Class Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredClasses.map((classItem, index) => {
            const spotsPercentage = (classItem.spotsLeft / classItem.totalSpots) * 100;
            
            return (
              <motion.div
                key={classItem.id}
                className="glass rounded-2xl p-6 border border-white/10"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.02, borderColor: 'rgba(255, 95, 31, 0.3)' }}
              >
                <h3 className="text-2xl font-bold font-condensed mb-4">
                  {classItem.name}
                </h3>
                
                <div className="space-y-3 mb-4">
                  <div className="flex items-center gap-2 text-white/70">
                    <User size={16} />
                    <span className="font-sans">{classItem.coach}</span>
                  </div>
                  
                  <div className="flex items-center gap-2 text-white/70">
                    <Clock size={16} />
                    <span className="font-mono">{classItem.time}</span>
                  </div>
                </div>

                <div className="mt-4">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="font-mono text-white/60">Spots Left</span>
                    <span className="font-mono text-burnt-orange">
                      {classItem.spotsLeft}/{classItem.totalSpots}
                    </span>
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-burnt-orange"
                      initial={{ width: 0 }}
                      animate={isInView ? { width: `${spotsPercentage}%` } : {}}
                      transition={{ duration: 0.8, delay: index * 0.1 + 0.3 }}
                    />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}


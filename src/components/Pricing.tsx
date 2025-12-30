import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Check } from 'lucide-react';
import { pricingTiers } from '../constants';
import Button from './Button';
import SectionIndicator from './SectionIndicator';

export default function Pricing() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="pricing" className="py-24 px-4 relative" ref={ref}>
      <SectionIndicator currentSection={5} totalSections={5} />
      <div className="max-w-7xl mx-auto">
        <motion.h2
          className="text-5xl md:text-6xl font-bold font-condensed text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          MEMBERSHIP TIERS
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8">
          {pricingTiers.map((tier, index) => (
            <motion.div
              key={tier.id}
              className={`relative rounded-2xl p-8 glass border ${
                tier.popular
                  ? 'border-burnt-orange/50 glow scale-105'
                  : 'border-white/10'
              }`}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: tier.popular ? 1.08 : 1.02 }}
            >
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-burnt-orange text-white px-4 py-1 rounded-full text-sm font-mono">
                    MOST POPULAR
                  </span>
                </div>
              )}

              <div className="mb-8">
                <h3 className="text-3xl font-bold font-condensed mb-2">
                  {tier.name}
                </h3>
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl font-bold font-condensed">
                    ${tier.price}
                  </span>
                  <span className="text-white/60 font-mono">
                    /{tier.period}
                  </span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {tier.features.map((feature, featureIndex) => (
                  <motion.li
                    key={featureIndex}
                    className="flex items-center gap-3"
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: index * 0.1 + featureIndex * 0.05 }}
                  >
                    <div className="flex-shrink-0 w-5 h-5 rounded-full bg-burnt-orange/20 flex items-center justify-center">
                      <Check size={14} className="text-burnt-orange" />
                    </div>
                    <span className="font-sans text-white/80">{feature}</span>
                  </motion.li>
                ))}
              </ul>

              <Button
                variant={tier.popular ? 'primary' : 'outline'}
                className="w-full"
              >
                Get Started
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}


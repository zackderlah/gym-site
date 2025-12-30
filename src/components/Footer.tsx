import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';
import { footerLinks } from '../constants';

export default function Footer() {
  return (
    <footer className="py-16 px-4 border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand Mission */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold font-condensed mb-4">
              AURA FITNESS
            </h3>
            <p className="text-white/60 font-sans leading-relaxed">
              Redefining fitness through elite coaching, cutting-edge facilities,
              and an unwavering commitment to your transformation.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="text-lg font-bold font-condensed mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {footerLinks.quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-white/60 hover:text-burnt-orange transition-colors font-sans"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Locations */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="text-lg font-bold font-condensed mb-4">Locations</h4>
            <ul className="space-y-3">
              {footerLinks.locations.map((location) => (
                <li key={location.name}>
                  <div className="text-white font-sans font-medium">
                    {location.name}
                  </div>
                  <div className="text-white/60 font-sans text-sm">
                    {location.address}
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Newsletter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h4 className="text-lg font-bold font-condensed mb-4">Newsletter</h4>
            <p className="text-white/60 font-sans text-sm mb-4">
              Stay updated with fitness tips and exclusive offers.
            </p>
            <form className="flex flex-col gap-3">
              <div className="relative">
                <Mail
                  size={20}
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/40"
                />
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="w-full pl-10 pr-4 py-3 bg-white/5 border-b-2 border-white/20 focus:border-burnt-orange focus:outline-none transition-colors font-mono text-sm"
                />
              </div>
              <button
                type="submit"
                className="px-6 py-3 bg-burnt-orange text-white rounded-xl font-medium hover:bg-burnt-orange/90 transition-colors"
                data-cursor-hover="true"
              >
                Subscribe
              </button>
            </form>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          className="pt-8 border-t border-white/10 text-center text-white/40 font-mono text-sm"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          © {new Date().getFullYear()} Aura Fitness. All rights reserved.
        </motion.div>
      </div>
    </footer>
  );
}


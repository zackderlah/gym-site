import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  className?: string;
  onClick?: () => void;
}

export default function Button({ 
  children, 
  variant = 'primary', 
  className = '',
  onClick 
}: ButtonProps) {
  const baseStyles = 'px-8 py-4 rounded-2xl font-medium transition-all duration-300 relative overflow-hidden';
  
  const variants = {
    primary: 'bg-burnt-orange text-white hover:bg-burnt-orange/90',
    secondary: 'bg-white/10 text-white hover:bg-white/20 glass',
    outline: 'border border-white/20 text-white hover:bg-white/5',
  };

  return (
    <motion.button
      className={`${baseStyles} ${variants[variant]} ${className}`}
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      data-cursor-hover={variant === 'primary' ? 'true' : undefined}
    >
      {children}
    </motion.button>
  );
}


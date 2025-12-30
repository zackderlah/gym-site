import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function Cursor() {
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 30, stiffness: 1000, mass: 0.1 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    // Only show cursor on desktop (not touch devices)
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice) return;

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX - 16);
      cursorY.set(e.clientY - 16);
      setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const button = target.closest('button');
      const link = target.closest('a');
      
      if (button || link) {
        const element = (button || link) as HTMLElement;
        
        // Check for data attribute first (most reliable)
        const hasCursorHover = element.hasAttribute('data-cursor-hover');
        
        // Also check if element has burnt-orange background
        const styles = window.getComputedStyle(element);
        const bgColor = styles.backgroundColor;
        
        // Check for burnt-orange color (RGB: 255, 95, 31)
        const isBurntOrange = 
          hasCursorHover ||
          bgColor.includes('rgb(255, 95, 31)') ||
          bgColor.includes('rgba(255, 95, 31') ||
          element.classList.contains('bg-burnt-orange') ||
          element.classList.contains('hover:bg-burnt-orange');
        
        setIsHovering(isBurntOrange);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', moveCursor);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseover', handleMouseOver, true);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseover', handleMouseOver, true);
    };
  }, [cursorX, cursorY]);

  // Don't render on touch devices
  if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
    return null;
  }

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 pointer-events-none z-[9999] mix-blend-difference"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: isVisible ? 1 : 0 }}
        transition={{ duration: 0.2 }}
      >
        <motion.div
          className={`w-full h-full rounded-full transition-colors duration-300 ${
            isHovering ? 'bg-burnt-orange' : 'bg-white'
          }`}
          animate={{
            scale: isHovering ? 1.5 : 1,
          }}
          transition={{
            type: 'tween',
            duration: 0.2,
            ease: 'easeOut',
          }}
        />
      </motion.div>
      {/* Hide default cursor */}
      <style>{`
        * {
          cursor: none !important;
        }
      `}</style>
    </>
  );
}


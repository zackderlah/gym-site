import { motion, useInView, useMotionValue, useTransform } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import SectionIndicator from './SectionIndicator';

const categoryImages = {
  'Training area': [
    {
      id: 1,
      src: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1200&q=80',
      alt: 'Weightlifting area with barbells and plates',
    },
    {
      id: 2,
      src: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=1200&q=80',
      alt: 'Strength training machines and racks',
    },
    {
      id: 3,
      src: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=1200&q=80',
      alt: 'Powerlifting and strength training equipment',
    },
    {
      id: 4,
      src: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&q=80',
      alt: 'Free weights and dumbbell area',
    },
    {
      id: 5,
      src: 'https://images.unsplash.com/photo-1576678927484-cc907957088c?w=1200&q=80',
      alt: 'Cardio section with treadmills and running machines',
    },
    {
      id: 6,
      src: 'https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=1200&q=80',
      alt: 'Rowing machines and stationary bikes',
    },
  ],
  'Recovery and amenities': [
    {
      id: 1,
      src: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=1200&q=80',
      alt: 'Yoga studio with mats and meditation space',
    },
    {
      id: 2,
      src: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=1200&q=80',
      alt: 'Stretching area with foam rollers and recovery tools',
    },
    {
      id: 3,
      src: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=1200&q=80',
      alt: 'Recovery zone with massage tables and therapy equipment',
    },
    {
      id: 4,
      src: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=1200&q=80',
      alt: 'Premium locker room with modern amenities',
    },
    {
      id: 5,
      src: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1200&q=80',
      alt: 'Spa and sauna facilities',
    },
    {
      id: 6,
      src: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=1200&q=80',
      alt: 'Lounge area and reception space',
    },
  ],
};

interface CategoryCarouselProps {
  category: string;
  images: Array<{ id: number; src: string; alt: string }>;
  index: number;
  isInView: boolean;
}

function CategoryCarousel({ category, images, index, isInView }: CategoryCarouselProps) {
  // Create enough duplicates for seamless infinite scrolling
  const duplicatedImages = [...images, ...images, ...images, ...images];
  const [isDragging, setIsDragging] = useState(false);
  const x = useMotionValue(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const baseOffset = useMotionValue(0);
  const resetOffset = useRef(0); // Track the reset point
  
  const imageWidthPercent = 100 / duplicatedImages.length;
  const oneSetWidthPercent = imageWidthPercent * images.length;

  // Auto-scroll animation
  useEffect(() => {
    if (!isInView || isDragging || !containerRef.current) return;
    
    const containerWidth = containerRef.current.offsetWidth;
    const oneSetWidthPx = (containerWidth / duplicatedImages.length) * images.length;
    const speed = oneSetWidthPx / (images.length * 1.5 * 20); // Twice as fast: 1.5 seconds per image, 20fps
    
    const animation = setInterval(() => {
      const currentBase = baseOffset.get();
      const newBase = currentBase - speed;
      
      // Reset when we've moved one full set from the reset point
      // This maintains visual continuity while preventing infinite growth
      if (Math.abs(newBase - resetOffset.current) >= oneSetWidthPx * 2) {
        // Reset by subtracting one set width, maintaining visual position
        const adjustedBase = newBase + oneSetWidthPx * 2;
        resetOffset.current = adjustedBase;
        baseOffset.set(adjustedBase);
        x.set(adjustedBase);
      } else {
        baseOffset.set(newBase);
        x.set(newBase);
      }
    }, 50); // Update every 50ms for smooth animation

    return () => clearInterval(animation);
  }, [isInView, isDragging, images.length, duplicatedImages.length, x, baseOffset]);

  return (
    <motion.div
      className="mb-12"
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.2 }}
    >
      {/* Category Header */}
      <div className="mb-6 px-4 md:px-0">
        <h3 className="text-3xl md:text-4xl font-bold font-condensed mb-2">{category}</h3>
        <div className="w-20 h-1 bg-burnt-orange" />
      </div>

      {/* Horizontal Carousel - Screen Wide */}
      <div 
        ref={containerRef}
        className="relative overflow-hidden w-screen -ml-4 md:-ml-0 md:w-full rounded-2xl border border-white/10 glass cursor-grab active:cursor-grabbing"
      >
        <motion.div
          className="flex"
          drag="x"
          dragConstraints={{ left: -2000, right: 0 }}
          dragElastic={0}
          dragMomentum={false}
          onDragStart={() => {
            setIsDragging(true);
            // Capture current position as base for drag
            const currentX = x.get();
            baseOffset.set(currentX);
          }}
          onDrag={(_, info) => {
            // Update position relative to base offset
            const startX = baseOffset.get();
            const newX = startX + info.offset.x;
            x.set(newX);
          }}
          onDragEnd={(_, info) => {
            // Update base offset to the final dragged position
            const startX = baseOffset.get();
            const finalX = startX + info.offset.x;
            
            // Update reset offset relative to the new position
            if (!containerRef.current) {
              baseOffset.set(finalX);
              x.set(finalX);
              setIsDragging(false);
              return;
            }
            
            const containerWidth = containerRef.current.offsetWidth;
            const oneSetWidthPx = (containerWidth / duplicatedImages.length) * images.length;
            
            // Adjust reset offset to be relative to current position
            // This ensures seamless looping from the new position
            const relativeOffset = finalX - resetOffset.current;
            if (Math.abs(relativeOffset) >= oneSetWidthPx * 2) {
              // Adjust reset point to keep it close to current position
              resetOffset.current = finalX - (oneSetWidthPx * 2);
            }
            
            baseOffset.set(finalX);
            x.set(finalX);
            setIsDragging(false);
          }}
          style={{
            width: `${duplicatedImages.length * 100}%`,
            x,
          }}
        >
          {duplicatedImages.map((image, imgIndex) => (
            <div
              key={`${image.id}-${imgIndex}`}
              className="relative h-[300px] md:h-[350px] flex-shrink-0"
              style={{ width: `${imageWidthPercent}%` }}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover pointer-events-none select-none"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-midnight-slate/90 via-midnight-slate/40 to-transparent pointer-events-none" />
            </div>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
}

export default function GymGallery() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const categories = Object.keys(categoryImages) as Array<keyof typeof categoryImages>;

  return (
    <section id="facilities" className="py-24 px-4 relative overflow-hidden" ref={ref}>
      <SectionIndicator currentSection={3} totalSections={5} />
      
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-5xl md:text-6xl font-bold font-condensed mb-4">
            OUR FACILITIES
          </h2>
          <p className="text-white/60 font-sans text-lg max-w-2xl mx-auto">
            State-of-the-art equipment in a premium environment designed for peak performance
          </p>
        </motion.div>

        {/* Category Carousels */}
        <div className="space-y-12">
          {categories.map((category, index) => (
            <CategoryCarousel
              key={category}
              category={category}
              images={categoryImages[category]}
              index={index}
              isInView={isInView}
            />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <a
            href="#pricing"
            className="inline-flex items-center gap-3 px-8 py-4 bg-burnt-orange text-white rounded-2xl font-medium hover:bg-burnt-orange/90 transition-colors group"
            onClick={(e) => {
              e.preventDefault();
              const element = document.querySelector('#pricing');
              if (element) {
                element.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }
            }}
          >
            <span>Explore Membership Options</span>
            <motion.svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              className="group-hover:translate-x-1 transition-transform"
            >
              <path
                d="M7.5 15L12.5 10L7.5 5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </motion.svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}


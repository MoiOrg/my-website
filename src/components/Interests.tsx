import { Mountain } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useState, useRef, useCallback } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import AutoPlay from 'embla-carousel-autoplay';

const interestImages = [
  {
    src: '/images/interest-1.jpg',
    alt: 'Rock climbing in the Alps',
    fallback: 'linear-gradient(135deg, rgba(30, 58, 138, 0.8) 0%, rgba(6, 182, 212, 0.3) 100%)',
  },
  {
    src: '/images/interest-2.jpg',
    alt: 'Ski touring adventure',
    fallback: 'linear-gradient(135deg, rgba(6, 182, 212, 0.4) 0%, rgba(59, 130, 246, 0.3) 100%)',
  },
  {
    src: '/images/interest-3.jpg',
    alt: 'Mountain hiking',
    fallback: 'linear-gradient(135deg, rgba(34, 211, 238, 0.5) 0%, rgba(139, 92, 246, 0.3) 100%)',
  },
  {
    src: '/images/interest-4.jpg',
    alt: 'Alpine landscape',
    fallback: 'linear-gradient(135deg, rgba(16, 185, 129, 0.4) 0%, rgba(6, 182, 212, 0.3) 100%)',
  },
];

export function Interests() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);
  
  const autoplayRef = useRef(
    AutoPlay({ delay: 5000, stopOnInteraction: false, stopOnMouseEnter: true })
  );
  
  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: 'center',
    },
    [autoplayRef.current]
  );

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  const scrollTo = useCallback(
    (index: number) => {
      if (emblaApi) emblaApi.scrollTo(index);
    },
    [emblaApi]
  );

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on('select', onSelect);
    setScrollSnaps(emblaApi.scrollSnapList());
  }, [emblaApi, onSelect]);

  return (
    <div id="interests" className="relative w-full px-6">
      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <div className="inline-flex items-center gap-3 px-5 py-2 bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-lg mb-6">
            <Mountain className="w-4 h-4 text-cyan-400" />
            <span className="font-mono text-sm text-cyan-400 uppercase tracking-wider">
              Beyond Code
            </span>
          </div>
          <h2 className="font-mono text-4xl md:text-5xl font-bold text-white mb-3">
            ./interests
          </h2>
          <div className="w-16 h-px bg-cyan-400" />
        </motion.div>
        
        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Text Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="p-8 bg-slate-900/30 backdrop-blur-sm border border-slate-800 rounded-xl">
              <h3 className="font-mono text-xl font-semibold text-white mb-4">
                Mountain Sports
              </h3>
              <p className="text-slate-300 leading-relaxed mb-4">
                When I'm not debugging code or optimizing algorithms, you'll find me in the mountains. 
                The French Alps offer the perfect escape for climbing, hiking, and skiing.
              </p>
              <p className="text-slate-400 leading-relaxed">
                There's something about tackling a challenging route or summit that mirrors the 
                problem-solving mindset of programming. Both require patience, strategy, and 
                the willingness to learn from failure.
              </p>
            </div>
            
            <div className="flex flex-wrap gap-3">
              {['Rock Climbing', 'Skiing', 'Hiking', 'Mountaineering'].map((activity, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: 0.4 + index * 0.1 }}
                  viewport={{ once: true }}
                  className="px-4 py-2 bg-slate-800/50 border border-slate-700 text-slate-300 text-sm font-mono rounded-lg hover:border-cyan-500/40 transition-colors"
                >
                  {activity}
                </motion.span>
              ))}
            </div>
          </motion.div>
          
          {/* Image Carousel Section */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {/* Carousel Container */}
            <div className="relative">
              <div
                ref={emblaRef}
                className="overflow-hidden rounded-xl border border-slate-800"
              >
                <div className="flex">
                  {interestImages.map((image, index) => (
                    <motion.div
                      key={index}
                      className="flex-[0_0_100%] min-w-0"
                      initial={{ opacity: 0, scale: 0.95 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5 }}
                      viewport={{ once: true }}
                    >
                      <div
                        className="relative h-[500px] bg-slate-950 flex items-center justify-center overflow-hidden group"
                        style={{ background: image.fallback }}
                      >
                        {/* Image */}
                        <img
                          src={image.src}
                          alt={image.alt}
                          className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                          }}
                        />
                        
                        {/* Fallback content when image missing */}
                        <div className="relative z-10 text-center px-6">
                          <Mountain className="w-16 h-16 text-cyan-400/40 mx-auto mb-4" />
                          <p className="text-slate-400 font-mono text-sm">
                            {image.alt}
                          </p>
                        </div>

                        {/* Gradient overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Navigation Dots */}
              <div className="flex justify-center gap-3 mt-6">
                {scrollSnaps.map((_, index) => (
                  <motion.button
                    key={index}
                    onClick={() => scrollTo(index)}
                    className="interactive group relative w-3 h-3"
                    whileHover={{ scale: 1.3 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {/* Outer ring */}
                    <div
                      className={`absolute inset-0 rounded-full border-2 transition-all duration-300 ${
                        index === selectedIndex
                          ? 'border-cyan-400 scale-125'
                          : 'border-slate-700 hover:border-cyan-500/60'
                      }`}
                    />
                    
                    {/* Inner dot */}
                    <div
                      className={`absolute inset-1 rounded-full transition-all duration-300 ${
                        index === selectedIndex
                          ? 'bg-cyan-400 scale-100'
                          : 'bg-slate-700 scale-0 group-hover:scale-75'
                      }`}
                    />
                  </motion.button>
                ))}
              </div>

              {/* Image counter */}
              <div className="text-center mt-4">
                <span className="text-slate-500 font-mono text-xs">
                  {selectedIndex + 1} / {interestImages.length}
                </span>
              </div>
            </div>

            {/* Auto-play indicator */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="p-4 bg-slate-900/20 backdrop-blur-sm border border-slate-800/50 rounded-lg text-center"
            >
              <p className="text-slate-400 font-mono text-xs">
                ▶ Auto-playing slideshow • Click dots to navigate
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
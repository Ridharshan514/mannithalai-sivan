import { motion } from 'framer-motion';

interface ScrollProgressProps {
  scrollProgress: number;
}

const sections = [
  { id: 'home', label: 'முகப்பு', labelEn: 'Home', range: [0, 0.12] },
  { id: 'about', label: 'பற்றி', labelEn: 'About', range: [0.10, 0.24] },
  { id: 'history', label: 'வரலாறு', labelEn: 'Heritage', range: [0.22, 0.36] },
  { id: 'spiritual', label: 'ஆன்மீகம்', labelEn: 'Spiritual', range: [0.34, 0.50] },
  { id: 'rituals', label: 'பூஜை', labelEn: 'Rituals', range: [0.48, 0.64] },
  { id: 'festivals', label: 'திருவிழா', labelEn: 'Festivals', range: [0.62, 0.78] },
  { id: 'visit', label: 'தரிசனம்', labelEn: 'Visit', range: [0.76, 1.0] },
];

const ScrollProgress = ({ scrollProgress }: ScrollProgressProps) => {
  const getActive = (range: number[]) => {
    return scrollProgress >= range[0] && scrollProgress <= range[1];
  };

  return (
    <>
      {/* Vertical progress line */}
      <div className="fixed right-6 top-1/2 -translate-y-1/2 z-30 flex flex-col items-center gap-3">
        {sections.map((section, i) => {
          const active = getActive(section.range);
          return (
            <div key={section.id} className="relative group flex items-center">
              {/* Label tooltip */}
              <motion.div
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: active ? 1 : 0, x: active ? 0 : 10 }}
                className="absolute right-6 whitespace-nowrap pointer-events-none"
              >
                <span className="text-xs font-sanskrit text-manjal/80 block text-right">{section.label}</span>
                <span className="text-[10px] text-gold/50 block text-right">{section.labelEn}</span>
              </motion.div>
              
              {/* Dot */}
              <motion.div
                animate={{
                  scale: active ? 1.4 : 1,
                  backgroundColor: active ? 'hsl(43 74% 49%)' : 'hsla(43, 74%, 49%, 0.25)',
                }}
                transition={{ duration: 0.3 }}
                className="w-2 h-2 rounded-full cursor-pointer"
                onClick={() => {
                  const targetScroll = section.range[0] * (document.documentElement.scrollHeight - window.innerHeight);
                  window.scrollTo({ top: targetScroll, behavior: 'smooth' });
                }}
              />
            </div>
          );
        })}
      </div>

      {/* Top progress bar */}
      <motion.div 
        className="fixed top-0 left-0 h-[2px] z-50"
        style={{ 
          width: `${scrollProgress * 100}%`,
          background: 'linear-gradient(90deg, hsl(348 83% 30%), hsl(24 95% 53%), hsl(43 74% 49%))',
        }}
      />
    </>
  );
};

export default ScrollProgress;

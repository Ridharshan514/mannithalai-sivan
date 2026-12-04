import { motion } from 'framer-motion';

// Animated Kolam (கோலம்) - Traditional Tamil floor art patterns
export const KolamBorder = ({ className = '' }: { className?: string }) => {
  return (
    <svg 
      viewBox="0 0 200 20" 
      className={`w-full h-5 ${className}`}
      preserveAspectRatio="none"
    >
      <defs>
        <pattern id="kolam-dots" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
          <circle cx="10" cy="10" r="2" fill="currentColor" opacity="0.6"/>
        </pattern>
        <linearGradient id="kolam-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0"/>
          <stop offset="20%" stopColor="currentColor" stopOpacity="0.8"/>
          <stop offset="50%" stopColor="currentColor" stopOpacity="1"/>
          <stop offset="80%" stopColor="currentColor" stopOpacity="0.8"/>
          <stop offset="100%" stopColor="currentColor" stopOpacity="0"/>
        </linearGradient>
      </defs>
      
      {/* Main kolam line pattern */}
      <path 
        d="M0,10 Q25,0 50,10 T100,10 T150,10 T200,10" 
        stroke="url(#kolam-gradient)" 
        strokeWidth="1.5" 
        fill="none"
      />
      <path 
        d="M0,10 Q25,20 50,10 T100,10 T150,10 T200,10" 
        stroke="url(#kolam-gradient)" 
        strokeWidth="1.5" 
        fill="none"
      />
      
      {/* Kolam dots */}
      {[0, 25, 50, 75, 100, 125, 150, 175, 200].map((x, i) => (
        <motion.circle 
          key={i}
          cx={x} 
          cy="10" 
          r="2" 
          fill="currentColor"
          initial={{ opacity: 0.3 }}
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 2, repeat: Infinity, delay: i * 0.1 }}
        />
      ))}
    </svg>
  );
};

// Large decorative kolam for section backgrounds
export const KolamMandala = ({ className = '', size = 200 }: { className?: string; size?: number }) => {
  return (
    <motion.svg 
      viewBox="0 0 100 100" 
      className={className}
      width={size}
      height={size}
      initial={{ rotate: 0, opacity: 0.3 }}
      animate={{ rotate: 360, opacity: [0.3, 0.5, 0.3] }}
      transition={{ rotate: { duration: 60, repeat: Infinity, ease: "linear" }, opacity: { duration: 4, repeat: Infinity } }}
    >
      <defs>
        <radialGradient id="kolam-center-glow">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.8"/>
          <stop offset="100%" stopColor="currentColor" stopOpacity="0"/>
        </radialGradient>
      </defs>
      
      {/* Center dot */}
      <circle cx="50" cy="50" r="3" fill="currentColor"/>
      
      {/* Inner ring - 6 points */}
      {[0, 60, 120, 180, 240, 300].map((angle, i) => (
        <g key={`inner-${i}`} transform={`rotate(${angle} 50 50)`}>
          <circle cx="50" cy="35" r="2" fill="currentColor" opacity="0.8"/>
          <line x1="50" y1="47" x2="50" y2="37" stroke="currentColor" strokeWidth="0.5" opacity="0.6"/>
        </g>
      ))}
      
      {/* Middle ring - 12 points with curves */}
      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle, i) => (
        <g key={`middle-${i}`} transform={`rotate(${angle} 50 50)`}>
          <circle cx="50" cy="25" r="1.5" fill="currentColor" opacity="0.7"/>
          <path 
            d="M50,47 Q55,35 50,27" 
            stroke="currentColor" 
            strokeWidth="0.5" 
            fill="none" 
            opacity="0.5"
          />
        </g>
      ))}
      
      {/* Outer ring - lotus petal shapes */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
        <g key={`outer-${i}`} transform={`rotate(${angle} 50 50)`}>
          <path 
            d="M50,10 Q55,15 50,20 Q45,15 50,10" 
            fill="currentColor" 
            opacity="0.6"
          />
          <circle cx="50" cy="8" r="1" fill="currentColor" opacity="0.8"/>
        </g>
      ))}
      
      {/* Connecting curves */}
      <circle cx="50" cy="50" r="15" stroke="currentColor" strokeWidth="0.3" fill="none" opacity="0.4"/>
      <circle cx="50" cy="50" r="25" stroke="currentColor" strokeWidth="0.3" fill="none" opacity="0.3"/>
      <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="0.3" fill="none" opacity="0.2"/>
    </motion.svg>
  );
};

// Corner kolam decoration
export const KolamCorner = ({ className = '', position = 'top-left' }: { className?: string; position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' }) => {
  const rotations = {
    'top-left': 0,
    'top-right': 90,
    'bottom-right': 180,
    'bottom-left': 270
  };
  
  return (
    <svg 
      viewBox="0 0 50 50" 
      className={`w-12 h-12 ${className}`}
      style={{ transform: `rotate(${rotations[position]}deg)` }}
    >
      {/* Corner kolam pattern */}
      <path 
        d="M5,5 Q15,5 15,15 Q15,25 25,25 Q35,25 35,35 Q35,45 45,45" 
        stroke="currentColor" 
        strokeWidth="1" 
        fill="none"
        opacity="0.6"
      />
      <path 
        d="M5,15 Q10,15 15,20 Q20,25 25,25" 
        stroke="currentColor" 
        strokeWidth="0.5" 
        fill="none"
        opacity="0.4"
      />
      
      {/* Dots */}
      <circle cx="5" cy="5" r="2" fill="currentColor" opacity="0.8"/>
      <circle cx="15" cy="15" r="1.5" fill="currentColor" opacity="0.7"/>
      <circle cx="25" cy="25" r="1.5" fill="currentColor" opacity="0.7"/>
      <circle cx="35" cy="35" r="1.5" fill="currentColor" opacity="0.7"/>
      <circle cx="45" cy="45" r="2" fill="currentColor" opacity="0.8"/>
    </svg>
  );
};

// Simple kolam divider with animation
export const KolamDivider = ({ className = '' }: { className?: string }) => {
  return (
    <div className={`flex items-center justify-center gap-4 ${className}`}>
      <motion.div 
        className="flex-1 h-px bg-gradient-to-r from-transparent via-current to-current opacity-30"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      />
      
      <motion.svg 
        viewBox="0 0 40 40" 
        className="w-8 h-8"
        initial={{ scale: 0, rotate: -180 }}
        whileInView={{ scale: 1, rotate: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        {/* Central lotus kolam */}
        <circle cx="20" cy="20" r="3" fill="currentColor"/>
        {[0, 60, 120, 180, 240, 300].map((angle, i) => (
          <g key={i} transform={`rotate(${angle} 20 20)`}>
            <path 
              d="M20,8 Q24,14 20,17 Q16,14 20,8" 
              fill="currentColor" 
              opacity="0.7"
            />
          </g>
        ))}
        <circle cx="20" cy="20" r="8" stroke="currentColor" strokeWidth="0.5" fill="none" opacity="0.5"/>
      </motion.svg>
      
      <motion.div 
        className="flex-1 h-px bg-gradient-to-l from-transparent via-current to-current opacity-30"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      />
    </div>
  );
};

export default KolamMandala;

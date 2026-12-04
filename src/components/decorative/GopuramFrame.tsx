import { motion } from 'framer-motion';

// Gopuram (கோபுரம்) - Temple tower inspired frame elements
export const GopuramTop = ({ className = '' }: { className?: string }) => {
  return (
    <svg 
      viewBox="0 0 200 60" 
      className={`w-full ${className}`}
      preserveAspectRatio="xMidYMax meet"
    >
      <defs>
        <linearGradient id="gopuram-gold" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="hsl(43 74% 49%)" stopOpacity="1"/>
          <stop offset="100%" stopColor="hsl(43 74% 35%)" stopOpacity="0.8"/>
        </linearGradient>
      </defs>
      
      {/* Main gopuram silhouette */}
      <path 
        d="M100,5 L105,15 L95,15 Z" 
        fill="currentColor" 
        opacity="0.9"
      />
      
      {/* Kalasam (pot) on top */}
      <ellipse cx="100" cy="18" rx="4" ry="2" fill="currentColor" opacity="0.8"/>
      
      {/* Upper tier */}
      <path 
        d="M90,20 L85,30 L115,30 L110,20 Z" 
        fill="currentColor" 
        opacity="0.7"
      />
      
      {/* Middle tier with details */}
      <path 
        d="M80,30 L75,42 L125,42 L120,30 Z" 
        fill="currentColor" 
        opacity="0.6"
      />
      
      {/* Lower tier */}
      <path 
        d="M70,42 L65,55 L135,55 L130,42 Z" 
        fill="currentColor" 
        opacity="0.5"
      />
      
      {/* Base extensions */}
      <path 
        d="M0,55 L65,55 L60,60 L0,60 Z" 
        fill="currentColor" 
        opacity="0.3"
      />
      <path 
        d="M200,55 L135,55 L140,60 L200,60 Z" 
        fill="currentColor" 
        opacity="0.3"
      />
      
      {/* Decorative elements */}
      {[85, 95, 105, 115].map((x, i) => (
        <rect key={i} x={x-1} y="32" width="2" height="8" fill="currentColor" opacity="0.4"/>
      ))}
    </svg>
  );
};

// Dravidian pillar design
export const DravidianPillar = ({ className = '', height = 300 }: { className?: string; height?: number }) => {
  return (
    <motion.svg 
      viewBox="0 0 40 200" 
      className={className}
      height={height}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      {/* Pillar capital */}
      <path 
        d="M5,10 L10,0 L30,0 L35,10 Z" 
        fill="currentColor" 
        opacity="0.8"
      />
      <rect x="8" y="10" width="24" height="5" fill="currentColor" opacity="0.7"/>
      
      {/* Neck decoration */}
      <path d="M10,15 Q20,20 30,15 L30,25 Q20,30 10,25 Z" fill="currentColor" opacity="0.6"/>
      
      {/* Main shaft */}
      <rect x="12" y="30" width="16" height="140" fill="currentColor" opacity="0.5"/>
      
      {/* Shaft decorations */}
      {[50, 80, 110, 140].map((y, i) => (
        <g key={i}>
          <rect x="10" y={y} width="20" height="2" fill="currentColor" opacity="0.4"/>
          <circle cx="20" cy={y+5} r="3" fill="currentColor" opacity="0.3"/>
        </g>
      ))}
      
      {/* Base */}
      <path d="M10,170 Q20,175 30,170 L30,180 Q20,185 10,180 Z" fill="currentColor" opacity="0.6"/>
      <rect x="5" y="180" width="30" height="10" fill="currentColor" opacity="0.7"/>
      <rect x="2" y="190" width="36" height="10" fill="currentColor" opacity="0.8"/>
    </motion.svg>
  );
};

// Temple entrance arch (வாயில்)
export const TempleArch = ({ className = '', children }: { className?: string; children?: React.ReactNode }) => {
  return (
    <div className={`relative ${className}`}>
      {/* Top arch decoration */}
      <svg 
        viewBox="0 0 300 40" 
        className="absolute -top-8 left-0 right-0 w-full h-10"
        preserveAspectRatio="none"
      >
        {/* Arch shape */}
        <path 
          d="M0,40 L0,30 Q150,0 300,30 L300,40 Z" 
          fill="currentColor" 
          opacity="0.15"
        />
        
        {/* Decorative beads */}
        {[30, 60, 90, 120, 150, 180, 210, 240, 270].map((x, i) => (
          <motion.circle 
            key={i}
            cx={x} 
            cy={40 - Math.sin((x / 300) * Math.PI) * 25} 
            r="2" 
            fill="currentColor"
            opacity="0.6"
            animate={{ opacity: [0.4, 0.8, 0.4] }}
            transition={{ duration: 2, repeat: Infinity, delay: i * 0.1 }}
          />
        ))}
      </svg>
      
      {/* Side pillars */}
      <div className="absolute -left-4 top-0 bottom-0 w-3 bg-current opacity-10 rounded-t-sm"/>
      <div className="absolute -right-4 top-0 bottom-0 w-3 bg-current opacity-10 rounded-t-sm"/>
      
      {/* Content */}
      {children}
    </div>
  );
};

// Trishul (திரிசூலம்) - Shiva's trident
export const Trishul = ({ className = '', size = 40 }: { className?: string; size?: number }) => {
  return (
    <motion.svg 
      viewBox="0 0 40 60" 
      className={className}
      width={size}
      height={size * 1.5}
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      {/* Central prong */}
      <path 
        d="M20,0 L22,15 L20,12 L18,15 Z" 
        fill="currentColor"
      />
      
      {/* Left prong */}
      <path 
        d="M10,8 L14,18 L12,16 L10,20 Q15,20 18,18 L18,18 L14,18 Z" 
        fill="currentColor"
        opacity="0.9"
      />
      
      {/* Right prong */}
      <path 
        d="M30,8 L26,18 L28,16 L30,20 Q25,20 22,18 L22,18 L26,18 Z" 
        fill="currentColor"
        opacity="0.9"
      />
      
      {/* Shaft */}
      <rect x="19" y="18" width="2" height="40" fill="currentColor" opacity="0.8"/>
      
      {/* Decorative binding */}
      <rect x="17" y="20" width="6" height="3" fill="currentColor" opacity="0.6"/>
      <rect x="18" y="25" width="4" height="2" fill="currentColor" opacity="0.5"/>
    </motion.svg>
  );
};

// Nandi (நந்தி) - Sacred bull silhouette
export const NandiSilhouette = ({ className = '', size = 60 }: { className?: string; size?: number }) => {
  return (
    <motion.svg 
      viewBox="0 0 80 50" 
      className={className}
      width={size}
      height={size * 0.625}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      {/* Body */}
      <ellipse cx="40" cy="35" rx="25" ry="12" fill="currentColor" opacity="0.8"/>
      
      {/* Hump */}
      <ellipse cx="25" cy="28" rx="10" ry="8" fill="currentColor" opacity="0.85"/>
      
      {/* Head */}
      <ellipse cx="58" cy="25" rx="12" ry="10" fill="currentColor" opacity="0.8"/>
      
      {/* Horns */}
      <path d="M52,18 Q48,8 45,12" stroke="currentColor" strokeWidth="2" fill="none"/>
      <path d="M64,18 Q68,8 71,12" stroke="currentColor" strokeWidth="2" fill="none"/>
      
      {/* Ear */}
      <ellipse cx="55" cy="18" rx="3" ry="4" fill="currentColor" opacity="0.7"/>
      
      {/* Legs */}
      <rect x="20" y="42" width="4" height="8" rx="1" fill="currentColor" opacity="0.7"/>
      <rect x="32" y="42" width="4" height="8" rx="1" fill="currentColor" opacity="0.7"/>
      <rect x="44" y="42" width="4" height="8" rx="1" fill="currentColor" opacity="0.7"/>
      <rect x="56" y="42" width="4" height="8" rx="1" fill="currentColor" opacity="0.7"/>
      
      {/* Tail */}
      <path d="M15,35 Q10,40 12,48" stroke="currentColor" strokeWidth="2" fill="none" opacity="0.6"/>
    </motion.svg>
  );
};

export default GopuramTop;

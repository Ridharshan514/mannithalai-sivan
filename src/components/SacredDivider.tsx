import { motion } from 'framer-motion';

const OmSymbol = () => (
  <svg viewBox="0 0 100 100" className="w-8 h-8 fill-gold lamp-glow">
    <path d="M50 5C25.1 5 5 25.1 5 50s20.1 45 45 45 45-20.1 45-45S74.9 5 50 5zm0 82c-20.4 0-37-16.6-37-37s16.6-37 37-37 37 16.6 37 37-16.6 37-37 37z"/>
    <text x="50" y="62" textAnchor="middle" fontSize="36" className="fill-gold font-sanskrit">ॐ</text>
  </svg>
);

const LotusSymbol = () => (
  <svg viewBox="0 0 60 40" className="w-12 h-8 fill-gold/80">
    <ellipse cx="30" cy="35" rx="8" ry="4" className="fill-gold/60"/>
    <path d="M30 35 C25 25, 15 20, 10 25 C15 15, 25 15, 30 10 C35 15, 45 15, 50 25 C45 20, 35 25, 30 35Z"/>
    <path d="M30 35 C28 28, 20 23, 15 28 C20 20, 28 18, 30 12 C32 18, 40 20, 45 28 C40 23, 32 28, 30 35Z" className="fill-gold"/>
  </svg>
);

interface SacredDividerProps {
  variant?: 'om' | 'lotus' | 'simple';
  className?: string;
}

const SacredDivider = ({ variant = 'om', className = '' }: SacredDividerProps) => {
  return (
    <motion.div 
      className={`flex items-center justify-center my-16 ${className}`}
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gold/50 to-gold/30" />
      <div className="mx-6 om-pulse">
        {variant === 'om' && <OmSymbol />}
        {variant === 'lotus' && <LotusSymbol />}
        {variant === 'simple' && (
          <div className="w-3 h-3 rounded-full bg-gold lamp-glow" />
        )}
      </div>
      <div className="flex-1 h-px bg-gradient-to-l from-transparent via-gold/50 to-gold/30" />
    </motion.div>
  );
};

export default SacredDivider;

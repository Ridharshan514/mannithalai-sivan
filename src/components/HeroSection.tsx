import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import heroTemple from '@/assets/hero-temple.jpg';
import FloatingParticles from './FloatingParticles';

const HeroSection = () => {
  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src={heroTemple}
          alt="Manniththalai Sivan Kovil - Sacred Temple"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-cosmic/60 via-cosmic/40 to-cosmic/80" />
        
        {/* Divine Light Rays */}
        <div className="absolute inset-0 divine-rays opacity-30">
          <div 
            className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full"
            style={{
              background: 'conic-gradient(from 180deg at 50% 0%, transparent 40%, hsla(43, 74%, 49%, 0.1) 45%, transparent 50%, hsla(43, 74%, 49%, 0.1) 55%, transparent 60%)',
            }}
          />
        </div>
      </div>

      {/* Floating Particles */}
      <FloatingParticles />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
        {/* Om Symbol */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="om-pulse mb-6"
        >
          <span className="text-6xl md:text-7xl text-gold font-sanskrit">ॐ</span>
        </motion.div>

        {/* Temple Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="font-sacred text-5xl md:text-7xl lg:text-8xl font-bold text-gold-light tracking-wide mb-4"
          style={{ textShadow: '0 0 60px hsla(43, 74%, 49%, 0.5)' }}
        >
          மண்ணித்தலை சிவன் கோவில்
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="font-sanskrit text-lg md:text-xl text-gold/80 tracking-[0.3em] uppercase mb-6"
        >
          A Sacred Abode of Divine Blessings
        </motion.p>

        {/* Mantra */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 1 }}
          className="font-sacred italic text-xl md:text-2xl text-cosmic-foreground/80 max-w-2xl"
        >
          "सर्वे भवन्तु सुखिनः सर्वे सन्तु निरामयाः"
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 1.2 }}
          className="text-sm md:text-base text-cosmic-foreground/60 mt-2"
        >
          May all beings be happy, may all beings be free from illness
        </motion.p>

        {/* Scroll Indicator */}
        <motion.button
          onClick={scrollToAbout}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="absolute bottom-12 scroll-indicator cursor-pointer group"
        >
          <div className="flex flex-col items-center gap-2">
            <span className="text-sm text-gold/70 uppercase tracking-widest group-hover:text-gold transition-colors">
              Explore
            </span>
            <ChevronDown className="w-6 h-6 text-gold/70 group-hover:text-gold transition-colors" />
          </div>
        </motion.button>
      </div>
    </section>
  );
};

export default HeroSection;

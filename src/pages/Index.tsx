import { motion } from 'framer-motion';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import MobileBottomNav from '@/components/MobileBottomNav';
import { KolamMandala } from '@/components/decorative/KolamPattern';
import { Trishul } from '@/components/decorative/GopuramFrame';
import { useLanguage, useSiteData } from '@/contexts/LanguageContext';
import { useState, useRef, useEffect } from 'react';
import heroTemple from '@/assets/hero-temple.jpg';
import { useSEO, SEO_PAGES } from '@/hooks/useSEO';
import AboutSection from '@/components/AboutSection';
import DeitiesSection from '@/components/DeitiesSection';
import PoojaSection from '@/components/PoojaSection';
import FestivalsSection from '@/components/FestivalsSection';
import GallerySection from '@/components/GallerySection';
import VisitSection from '@/components/VisitSection';

const HomeHero = () => {
  const { t } = useLanguage();
  const { settings } = useSiteData();
  const [videoFailed, setVideoFailed] = useState(false);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const [imgError, setImgError] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const heroVideoType = settings.hero_video_type || 'upload';
  const heroVideoUrl = settings.hero_video_url || '/videos/hero-30s.mp4';
  const heroVideoEmbed = settings.hero_video_embed || '';
  const heroPoster = (!imgError && settings.hero_image_url) ? settings.hero_image_url : heroTemple;

  // Guarantee muted autoplay across all browsers (Chrome, Safari, Edge, Mobile)
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = true;
      videoRef.current.defaultMuted = true;
      const playPromise = videoRef.current.play();
      if (playPromise !== undefined) {
        playPromise.then(() => setVideoPlaying(true)).catch(() => {
          // Autoplay will activate on first user interaction if blocked
        });
      }
    }
  }, [heroVideoUrl]);

  return (
    <div className="relative h-screen w-full overflow-hidden flex flex-col items-center justify-center text-center px-6">
      {/* ── Fullscreen Background Video ── */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {/* Fallback hero image — always visible until video plays */}
        <img
          src={heroPoster}
          alt="Manniththalai Sivan Kovil"
          className="absolute inset-0 w-full h-full object-cover transition-opacity duration-700"
          onError={() => setImgError(true)}
        />

        {/* Dynamic Video: Direct MP4 or YouTube/Vimeo embed */}
        {heroVideoType === 'embed' && heroVideoEmbed ? (
          <iframe
            src={heroVideoEmbed}
            className="absolute inset-0 w-full h-full object-cover scale-150 pointer-events-none"
            allow="autoplay; muted"
            frameBorder="0"
          />
        ) : (
          !videoFailed && (
            <video
              ref={videoRef}
              src={heroVideoUrl}
              poster={heroPoster}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              className="absolute inset-0 w-full h-full object-cover"
              onPlaying={() => setVideoPlaying(true)}
              onError={() => setVideoFailed(true)}
            />
          )
        )}
        {/* Dark overlay so text is readable */}
        <div className="absolute inset-0 bg-cosmic/60" />
      </div>

      {/* Decorative Kolam mandalas in corners */}
      <div className="absolute top-24 left-4 md:left-8 text-gold/30 z-10 pointer-events-none">
        <KolamMandala size={120} />
      </div>
      <div className="absolute top-24 right-4 md:right-8 text-gold/30 z-10 pointer-events-none">
        <KolamMandala size={120} />
      </div>
      <div className="absolute bottom-12 left-4 md:left-8 text-gold/15 z-10 pointer-events-none hidden md:block">
        <KolamMandala size={80} />
      </div>
      <div className="absolute bottom-12 right-4 md:right-8 text-gold/15 z-10 pointer-events-none hidden md:block">
        <KolamMandala size={80} />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 flex flex-col items-center mt-12">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, delay: 0.2 }}
          className="flex flex-col items-center mb-6"
        >
          <Trishul className="text-gold/60 mx-auto mb-3" size={42} />
          <span className="text-5xl md:text-6xl text-gold/80 font-sanskrit om-pulse shadow-glow">
            ॐ
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.5 }}
          className="mb-4"
        >
          <h1
            className="font-sanskrit text-xl md:text-2xl lg:text-3xl text-manjal mb-2"
            style={{ textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}
          >
            {t('hero.subtitle')}
          </h1>
          <h2
            className="font-sacred text-3xl md:text-5xl lg:text-6xl font-bold tracking-wide text-center leading-snug"
            style={{
              color: 'hsl(40 30% 90%)',
              textShadow: '0 2px 20px rgba(0,0,0,0.6)',
              wordBreak: 'break-word',
              overflowWrap: 'break-word',
            }}
          >
            {t('hero.title')}
          </h2>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.8 }}
          className="font-sanskrit text-sm md:text-lg tracking-[0.3em] uppercase mb-8"
          style={{ color: 'hsl(43 40% 70%)', textShadow: '0 2px 8px rgba(0,0,0,0.5)' }}
        >
          {t('hero.location')}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
          className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto px-6 sm:px-0 max-w-xs sm:max-w-none"
        >
          <a href="#poojas" className="w-full sm:w-auto text-center px-6 py-3 bg-gold text-cosmic font-semibold rounded-full hover:bg-gold-light transition-colors text-sm md:text-base shadow-lg">
            {t('hero.cta.poojas')}
          </a>
          <a href="#about" className="w-full sm:w-auto text-center px-6 py-3 border border-gold text-gold font-semibold rounded-full hover:bg-gold/10 transition-colors text-sm md:text-base backdrop-blur-sm">
            {t('hero.cta.visit')}
          </a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2, delay: 1.5 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center"
        >
          <span className="text-gold/50 text-xs font-sanskrit tracking-widest uppercase mb-2">
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="w-px h-12 bg-gradient-to-b from-gold/50 to-transparent"
          />
        </motion.div>
      </div>

      {/* Gradient fade at bottom to blend with rest of page */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-10" />
    </div>
  );
};

const Index = () => {
  useSEO(SEO_PAGES.home);
  const { sections } = useSiteData();

  const isSectionActive = (key: string, defaultActive = true) => {
    if (!sections || sections.length === 0) return defaultActive;
    const sec = sections.find(s => s.section_key === key);
    if (!sec) return defaultActive;
    return sec.is_active === 1 || sec.is_active === true;
  };

  return (
    <>
      <Navigation />
      <main className="relative bg-background min-h-screen pb-16 md:pb-0">
        {isSectionActive('hero') && <HomeHero />}

        <div className="relative z-20 bg-background">
          {isSectionActive('about') && (
            <div className="py-8 md:py-12">
              <AboutSection />
            </div>
          )}
          {isSectionActive('deities') && (
            <div className="py-8 md:py-12 bg-muted/30">
              <DeitiesSection />
            </div>
          )}
          {isSectionActive('pooja') && (
            <div className="py-8 md:py-24">
              <PoojaSection />
            </div>
          )}
          {isSectionActive('festivals', false) && (
            <div className="py-8 md:py-16 bg-muted/20">
              <FestivalsSection />
            </div>
          )}
          {isSectionActive('gallery', false) && (
            <div className="py-8 md:py-16">
              <GallerySection />
            </div>
          )}
          {isSectionActive('visit', false) && (
            <div className="py-8 md:py-16 bg-muted/30">
              <VisitSection />
            </div>
          )}
        </div>
      </main>
      <Footer />
      <MobileBottomNav />
    </>
  );
};

export default Index;

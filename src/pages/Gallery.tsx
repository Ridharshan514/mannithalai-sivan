import { useState, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, 
  ChevronLeft, 
  ChevronRight, 
  Grid3X3, 
  Layers, 
  Maximize2, 
  Sparkles, 
  ArrowRight, 
  ArrowLeft,
  Flame,
  Landmark,
  Compass,
  Users,
  Camera,
  Music,
  Hammer,
  Sun,
  Eye,
  Check
} from 'lucide-react';
import Layout from '@/components/Layout';
import { KolamMandala } from '@/components/decorative/KolamPattern';
import SacredDivider from '@/components/SacredDivider';
import { useLanguage } from '@/contexts/LanguageContext';
import { useSEO, SEO_PAGES } from '@/hooks/useSEO';
import { 
  ALL_CURATED_PHOTOS, 
  EVENT_GROUPS, 
  CuratedPhoto, 
  EventGroup 
} from '@/data/galleryData';

// Map authentic event IDs to sacred devotional icons
const getEventIcon = (eventId: string) => {
  switch (eventId) {
    case 'kumbhabhishekham': return Flame;
    case 'chariot-festival': return Sparkles;
    case 'stage-performances': return Music;
    case 'construction': return Hammer;
    case 'yagasala-poojas': return Flame;
    case 'aerial-drone': return Compass;
    case 'mulaipaari': return Sun;
    case 'ancient-heritage': return Landmark;
    default: return Camera;
  }
};

const romanNumerals = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];

const Gallery = () => {
  useSEO(SEO_PAGES.gallery);
  const { t, language } = useLanguage();

  // Navigation & Filter states
  const [viewMode, setViewMode] = useState<'collections' | 'masonry'>('collections');
  const [activeEvent, setActiveEvent] = useState<string>('all');
  const [lightboxPhoto, setLightboxPhoto] = useState<CuratedPhoto | null>(null);

  // Grouped photos map for Visual Chapters
  const photosByEvent = useMemo(() => {
    const map = new Map<string, CuratedPhoto[]>();
    EVENT_GROUPS.forEach(eg => map.set(eg.id, []));
    ALL_CURATED_PHOTOS.forEach(photo => {
      const list = map.get(photo.eventGroup);
      if (list) {
        list.push(photo);
      } else {
        map.set(photo.eventGroup, [photo]);
      }
    });
    return map;
  }, []);

  // Filtered dataset when an individual event is selected
  const activeEventGroup = useMemo(() => {
    return EVENT_GROUPS.find(eg => eg.id === activeEvent);
  }, [activeEvent]);

  const displayedStreamPhotos = useMemo(() => {
    if (activeEvent === 'all') {
      return ALL_CURATED_PHOTOS;
    }
    return ALL_CURATED_PHOTOS.filter(p => p.eventGroup === activeEvent);
  }, [activeEvent]);

  // Handle opening an event from Collection Cards view
  const handleOpenEventChapter = (eventId: string) => {
    setActiveEvent(eventId);
    setViewMode('masonry');
    window.scrollTo({ top: 460, behavior: 'smooth' });
  };

  // Keyboard navigation for Lightbox
  const activePhotosList = useMemo(() => {
    if (!lightboxPhoto) return [];
    if (activeEvent !== 'all') {
      return ALL_CURATED_PHOTOS.filter(p => p.eventGroup === activeEvent);
    }
    // If in all mode, navigate within the current photo's event group
    return ALL_CURATED_PHOTOS.filter(p => p.eventGroup === lightboxPhoto.eventGroup);
  }, [lightboxPhoto, activeEvent]);

  const currentPhotoIndex = useMemo(() => {
    if (!lightboxPhoto || activePhotosList.length === 0) return -1;
    return activePhotosList.findIndex(p => p.id === lightboxPhoto.id);
  }, [lightboxPhoto, activePhotosList]);

  const handleNextPhoto = useCallback(() => {
    if (currentPhotoIndex === -1 || activePhotosList.length === 0) return;
    const nextIdx = (currentPhotoIndex + 1) % activePhotosList.length;
    setLightboxPhoto(activePhotosList[nextIdx]);
  }, [currentPhotoIndex, activePhotosList]);

  const handlePrevPhoto = useCallback(() => {
    if (currentPhotoIndex === -1 || activePhotosList.length === 0) return;
    const prevIdx = (currentPhotoIndex - 1 + activePhotosList.length) % activePhotosList.length;
    setLightboxPhoto(activePhotosList[prevIdx]);
  }, [currentPhotoIndex, activePhotosList]);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (!lightboxPhoto) return;
    if (e.key === 'ArrowLeft') {
      handlePrevPhoto();
    } else if (e.key === 'ArrowRight') {
      handleNextPhoto();
    } else if (e.key === 'Escape') {
      setLightboxPhoto(null);
    }
  }, [lightboxPhoto, handlePrevPhoto, handleNextPhoto]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  // Lock body scroll when Lightbox is active
  useEffect(() => {
    if (lightboxPhoto) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [lightboxPhoto]);

  const getPhotoTitle = (photo: CuratedPhoto) => language === 'ta' ? photo.titleTa : photo.titleEn;
  const getEventTitle = (eg: EventGroup) => language === 'ta' ? eg.titleTa : eg.titleEn;
  const getEventDesc = (eg: EventGroup) => language === 'ta' ? eg.descTa : eg.descEn;

  return (
    <Layout>
      {/* 1. SACRED EDITORIAL HERO SECTION */}
      <div className="relative min-h-[46vh] sm:min-h-[48vh] flex items-center justify-center overflow-hidden bg-cosmic pt-20 sm:pt-24 pb-12 sm:pb-16 px-4">
        {/* Ambient background glows */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gold/15 via-cosmic/90 to-background pointer-events-none" />
        
        {/* Subtle decorative Kolams */}
        <div className="absolute top-12 left-6 md:left-16 text-gold/10 pointer-events-none hidden sm:block">
          <KolamMandala size={160} />
        </div>
        <div className="absolute top-12 right-6 md:right-16 text-gold/10 pointer-events-none hidden sm:block">
          <KolamMandala size={160} />
        </div>

        <div className="container mx-auto max-w-5xl relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            {/* Top Archive Badge */}
            <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-4 py-1.5 rounded-full bg-gold/10 border border-gold/30 text-gold text-[11px] sm:text-xs font-sanskrit uppercase tracking-[0.2em] sm:tracking-[0.25em] mb-4 backdrop-blur-md shadow-sm">
              <Sparkles className="w-3.5 h-3.5 flex-shrink-0" />
              <span>{t('gallery.badge')}</span>
              <span className="w-1 h-1 rounded-full bg-gold" />
              <span className="font-semibold text-gold">{ALL_CURATED_PHOTOS.length} {language === 'ta' ? 'படங்கள்' : 'Photos'}</span>
              <span className="w-1 h-1 rounded-full bg-gold hidden xs:inline-block" />
              <span className="font-medium text-gold/80 hidden xs:inline-block">{EVENT_GROUPS.length} {language === 'ta' ? 'அத்தியாயங்கள்' : 'Chapters'}</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-sacred text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-cosmic-foreground tracking-wide leading-tight mb-3 sm:mb-4">
              {t('gallery.title')}
            </h1>

            {/* Supporting Tagline */}
            <p className="text-cosmic-foreground/80 max-w-2xl mx-auto text-xs sm:text-base md:text-lg font-body font-light leading-relaxed mb-6 sm:mb-8 px-2">
              {t('gallery.desc')}
            </p>

            {/* Quick Authentic Hero Preview (4 Visual Pillars) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 max-w-3xl mx-auto pt-1 sm:pt-2">
              {[
                { src: '/gallery/kumbhabhishekham/kumbhabhishekham-01.webp', labelEn: 'Kumbhabhishekham', labelTa: 'மகா கும்பாபிஷேகம்', id: 'kumbhabhishekham' },
                { src: '/gallery/chariot-festival/chariot-festival-01.webp', labelEn: 'Ther Chariot', labelTa: 'தேர்த் திருவிழா', id: 'chariot-festival' },
                { src: '/gallery/yagasala-poojas/yagasala-poojas-01.webp', labelEn: 'Yagasala Havans', labelTa: 'யாகசாலை வேள்வி', id: 'yagasala-poojas' },
                { src: '/gallery/aerial-drone/aerial-drone-01.webp', labelEn: 'Coastal Drone', labelTa: 'வான்வழித் தோற்றம்', id: 'aerial-drone' },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.15 + i * 0.08 }}
                  onClick={() => handleOpenEventChapter(item.id)}
                  className="group relative h-20 sm:h-28 rounded-xl overflow-hidden border border-gold/25 shadow-md cursor-pointer hover:border-gold transition-all active:scale-95"
                >
                  <img 
                    src={item.src} 
                    alt={language === 'ta' ? item.labelTa : item.labelEn} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-cosmic/95 via-cosmic/25 to-transparent flex items-end p-2 sm:p-2.5">
                    <span className="text-[10px] sm:text-xs font-sanskrit text-gold font-medium group-hover:text-gold-light line-clamp-1">
                      {language === 'ta' ? item.labelTa : item.labelEn}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="w-20 sm:w-24 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-8 sm:mt-10" />
          </motion.div>
        </div>
      </div>

      {/* 2. MAIN GALLERY WORKSPACE */}
      <div className="relative bg-background overflow-hidden py-8 sm:py-16">
        
        {/* Navigation & Controls Bar */}
        <div className="container mx-auto px-4 sm:px-6 mb-8 sm:mb-12">
          <div className="max-w-7xl mx-auto space-y-4 sm:space-y-6">

            {/* Top Bar: View Mode Switcher + Current Chapter Headline */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pb-5 sm:pb-6 border-b border-gold/15">
              <div>
                <h2 className="font-sacred text-xl sm:text-2xl md:text-3xl font-bold text-foreground">
                  {viewMode === 'collections' ? t('gallery.albums.heading') : t('gallery.heading')}
                </h2>
                <p className="text-muted-foreground text-xs sm:text-sm mt-0.5">
                  {viewMode === 'collections' 
                    ? t('gallery.albums.sub')
                    : (
                      <span>
                        {activeEvent === 'all' 
                          ? (language === 'ta' ? '8 புனித அத்தியாயங்களில் வரிசைப்படுத்தப்பட்ட புகைப்படங்கள்' : 'Organized across 8 authentic visual chapters')
                          : (
                            <span>
                              {language === 'ta' ? 'அத்தியாயம்: ' : 'Chapter: '}
                              <strong className="text-gold font-semibold">
                                {activeEventGroup ? getEventTitle(activeEventGroup) : ''}
                              </strong>
                              {' '}({displayedStreamPhotos.length} {language === 'ta' ? 'படங்கள்' : 'photos'})
                            </span>
                          )
                        }
                      </span>
                    )
                  }
                </p>
              </div>

              {/* View Mode Toggle: Visual Chapters vs Event Story Stream */}
              <div className="grid grid-cols-2 sm:flex items-center gap-1.5 p-1 bg-card/80 border border-gold/25 rounded-xl backdrop-blur-md shadow-sm w-full sm:w-auto">
                <button
                  onClick={() => setViewMode('collections')}
                  className={`flex items-center justify-center gap-2 px-3.5 py-2 rounded-lg text-xs md:text-sm font-sanskrit transition-all duration-300 ${
                    viewMode === 'collections'
                      ? 'bg-gold text-cosmic font-semibold shadow-glow'
                      : 'text-muted-foreground hover:text-foreground hover:bg-gold/5'
                  }`}
                >
                  <Layers className="w-4 h-4 flex-shrink-0" />
                  <span>{t('gallery.view.albums')}</span>
                </button>

                <button
                  onClick={() => {
                    setViewMode('masonry');
                    setActiveEvent('all');
                  }}
                  className={`flex items-center justify-center gap-2 px-3.5 py-2 rounded-lg text-xs md:text-sm font-sanskrit transition-all duration-300 ${
                    viewMode === 'masonry'
                      ? 'bg-gold text-cosmic font-semibold shadow-glow'
                      : 'text-muted-foreground hover:text-foreground hover:bg-gold/5'
                  }`}
                >
                  <Grid3X3 className="w-4 h-4 flex-shrink-0" />
                  <span>{t('gallery.view.all')}</span>
                </button>
              </div>
            </div>

            {/* Event Chapter Filter Pills (Touch-scrollable on mobile, wrapped on desktop) */}
            {viewMode === 'masonry' && (
              <motion.div 
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center sm:justify-center gap-2 pt-1 pb-2 overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap"
              >
                <button
                  onClick={() => setActiveEvent('all')}
                  className={`flex-shrink-0 px-3.5 sm:px-4 py-1.5 rounded-full text-xs font-sanskrit transition-all duration-300 border flex items-center gap-1.5 sm:gap-2 active:scale-95 ${
                    activeEvent === 'all'
                      ? 'bg-gold text-cosmic font-semibold border-gold shadow-glow'
                      : 'bg-card/70 border-gold/20 text-muted-foreground hover:text-foreground hover:border-gold/50'
                  }`}
                >
                  <Layers className="w-3.5 h-3.5" />
                  <span className="whitespace-nowrap">{t('gallery.filter.all')}</span>
                  <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                    activeEvent === 'all' ? 'bg-cosmic/20 text-cosmic' : 'bg-gold/10 text-gold'
                  }`}>
                    {ALL_CURATED_PHOTOS.length}
                  </span>
                </button>

                {EVENT_GROUPS.map((eg) => {
                  const Icon = getEventIcon(eg.id);
                  const isSelected = activeEvent === eg.id;
                  return (
                    <button
                      key={eg.id}
                      onClick={() => setActiveEvent(eg.id)}
                      className={`flex-shrink-0 px-3 sm:px-3.5 py-1.5 rounded-full text-xs font-sanskrit transition-all duration-300 border flex items-center gap-1.5 active:scale-95 ${
                        isSelected
                          ? 'bg-gold text-cosmic font-semibold border-gold shadow-glow'
                          : 'bg-card/70 border-gold/20 text-muted-foreground hover:text-foreground hover:border-gold/50'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5 flex-shrink-0" />
                      <span className="whitespace-nowrap">{getEventTitle(eg)}</span>
                      <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                        isSelected ? 'bg-cosmic/20 text-cosmic' : 'bg-gold/10 text-gold'
                      }`}>
                        {eg.count}
                      </span>
                    </button>
                  );
                })}
              </motion.div>
            )}

          </div>
        </div>

        {/* 3. MODE A: CURATED CHAPTER CARDS (ALBUMS) */}
        {viewMode === 'collections' && (
          <div className="container mx-auto px-4 sm:px-6">
            <div className="max-w-7xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8">
                {EVENT_GROUPS.map((eg, idx) => {
                  const Icon = getEventIcon(eg.id);
                  const title = getEventTitle(eg);
                  const desc = getEventDesc(eg);
                  const isHero = idx === 0;

                  return (
                    <motion.div
                      key={eg.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: idx * 0.05 }}
                      whileHover={{ y: -6 }}
                      className={`group relative rounded-2xl overflow-hidden bg-card/85 border border-gold/20 hover:border-gold/60 transition-all duration-500 shadow-md hover:shadow-2xl flex flex-col ${
                        isHero ? 'md:col-span-2 lg:col-span-2' : ''
                      }`}
                    >
                      {/* Cover Photo */}
                      <div className={`relative overflow-hidden ${isHero ? 'h-52 sm:h-80' : 'h-48 sm:h-64'}`}>
                        <img
                          src={eg.cover}
                          alt={title}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-cosmic via-cosmic/40 to-transparent opacity-85 group-hover:opacity-65 transition-opacity duration-500" />

                        {/* Chapter Number Badge (Zero year display) */}
                        <div className="absolute top-3 sm:top-4 left-3 sm:left-4 flex items-center gap-2">
                          <span className="px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full bg-cosmic/80 border border-gold/40 text-gold text-[11px] sm:text-xs font-sanskrit font-bold tracking-widest backdrop-blur-md shadow-sm">
                            {language === 'ta' ? `அத்தியாயம் ${romanNumerals[idx]}` : `CHAPTER ${romanNumerals[idx]}`}
                          </span>
                        </div>

                        {/* Photo Count Badge */}
                        <div className="absolute top-3 sm:top-4 right-3 sm:right-4 px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full bg-cosmic/80 border border-gold/30 text-gold text-[11px] sm:text-xs font-sanskrit tracking-wider flex items-center gap-1.5 backdrop-blur-md">
                          <Icon className="w-3.5 h-3.5" />
                          <span>{eg.count} {language === 'ta' ? 'படங்கள்' : 'Photos'}</span>
                        </div>

                        {/* Brass Corner Motifs */}
                        <div className="absolute top-3 left-3 w-4 sm:w-5 h-4 sm:h-5 border-l-2 border-t-2 border-gold/40 group-hover:border-gold transition-colors duration-300 pointer-events-none" />
                        <div className="absolute bottom-3 right-3 w-4 sm:w-5 h-4 sm:h-5 border-r-2 border-b-2 border-gold/40 group-hover:border-gold transition-colors duration-300 pointer-events-none" />
                      </div>

                      {/* Details Area */}
                      <div className="p-4 sm:p-6 flex-1 flex flex-col justify-between bg-card/90">
                        <div>
                          <div className="flex items-center gap-2 text-gold text-[11px] sm:text-xs font-sanskrit tracking-widest uppercase mb-1">
                            <Icon className="w-3.5 h-3.5" />
                            <span>{language === 'ta' ? 'புனித நிகழ்வு' : 'Visual Chapter'}</span>
                          </div>
                          <h3 className="font-sacred text-lg sm:text-2xl font-bold text-foreground mb-1.5 group-hover:text-gold transition-colors">
                            {title}
                          </h3>
                          <p className="text-muted-foreground text-xs sm:text-sm font-body font-light line-clamp-2 leading-relaxed">
                            {desc}
                          </p>
                        </div>

                        <div className="mt-4 sm:mt-6 pt-3 sm:pt-4 border-t border-gold/10 flex items-center justify-between">
                          <span className="text-[11px] sm:text-xs text-muted-foreground font-sanskrit">
                            {eg.count} {language === 'ta' ? 'படங்கள்' : 'High-Res Photos'}
                          </span>
                          <button
                            onClick={() => handleOpenEventChapter(eg.id)}
                            className="inline-flex items-center gap-1.5 text-xs font-sanskrit font-semibold text-gold hover:text-gold/80 transition-colors group-hover:translate-x-1 duration-300 py-1"
                          >
                            <span>{language === 'ta' ? 'அத்தியாயத்தைக் காண்க' : 'Explore Chapter'}</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Bottom Jump-to-All Banner */}
              <div className="mt-10 sm:mt-14 text-center px-2">
                <button
                  onClick={() => {
                    setViewMode('masonry');
                    setActiveEvent('all');
                    window.scrollTo({ top: 460, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-3.5 rounded-full bg-gold/10 hover:bg-gold/20 border border-gold/40 text-gold font-sanskrit text-xs sm:text-sm transition-all duration-300 shadow-sm hover:shadow-glow w-full sm:w-auto"
                >
                  <Grid3X3 className="w-4 h-4 flex-shrink-0" />
                  <span className="truncate">
                    {language === 'ta' 
                      ? `அனைத்து ${ALL_CURATED_PHOTOS.length} புகைப்படங்களையும் வரிசையாகக் காண்க` 
                      : `Explore All ${ALL_CURATED_PHOTOS.length} Photographs in Chapter Stream`}
                  </span>
                  <ArrowRight className="w-4 h-4 flex-shrink-0" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* 4. MODE B: EVENT-BASED STORY STREAM (2 COLUMNS ON MOBILE) */}
        {viewMode === 'masonry' && (
          <div className="container mx-auto px-3 sm:px-6">
            <div className="max-w-7xl mx-auto space-y-12 sm:space-y-16">
              
              {/* Back to Albums button */}
              <div className="flex items-center justify-between px-1">
                <button
                  onClick={() => setViewMode('collections')}
                  className="inline-flex items-center gap-1.5 text-xs md:text-sm font-sanskrit text-gold hover:text-gold/80 transition-colors active:scale-95"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>{t('gallery.backToAlbums')}</span>
                </button>

                <p className="text-[11px] sm:text-xs font-sanskrit text-muted-foreground">
                  {language === 'ta' ? 'அமைக்கப்பட்ட கட்டமைப்பு:' : 'Structure:'}{' '}
                  <span className="text-gold font-medium">
                    {language === 'ta' ? 'உண்மையான நிகழ்வு அத்தியாயங்கள்' : 'Authentic Event Chapters'}
                  </span>
                </p>
              </div>

              {/* If Single Event Selected: Render just that Event's Grid */}
              {activeEvent !== 'all' && activeEventGroup && (
                <div className="space-y-6 sm:space-y-8">
                  {/* Event Header Banner */}
                  <div className="p-4 sm:p-8 rounded-2xl bg-card/60 border border-gold/25 relative overflow-hidden backdrop-blur-sm">
                    <div className="relative z-10 max-w-3xl">
                      <div className="flex items-center gap-2 text-gold text-[11px] sm:text-xs font-sanskrit tracking-widest uppercase mb-1.5">
                        {(() => {
                          const Icon = getEventIcon(activeEventGroup.id);
                          return <Icon className="w-3.5 h-3.5" />;
                        })()}
                        <span>{language === 'ta' ? 'தேர்ந்தெடுக்கப்பட்ட அத்தியாயம்' : 'Selected Visual Chapter'}</span>
                        <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                        <span className="text-gold font-bold">{activeEventGroup.count} {language === 'ta' ? 'படங்கள்' : 'Photos'}</span>
                      </div>
                      <h2 className="font-sacred text-xl sm:text-3xl md:text-4xl font-bold text-foreground mb-2">
                        {getEventTitle(activeEventGroup)}
                      </h2>
                      <p className="text-muted-foreground text-xs sm:text-base font-body font-light leading-relaxed">
                        {getEventDesc(activeEventGroup)}
                      </p>
                    </div>
                  </div>

                  {/* 2-Columns on Mobile for clean, rich visual presentation */}
                  <div className="columns-2 sm:columns-2 lg:columns-3 xl:columns-4 gap-3 sm:gap-5 space-y-3 sm:space-y-5">
                    {displayedStreamPhotos.map((photo, pIdx) => {
                      const Icon = getEventIcon(photo.eventGroup);
                      return (
                        <motion.div
                          key={photo.id}
                          layout
                          initial={{ opacity: 0, scale: 0.94 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.35, delay: Math.min(pIdx * 0.015, 0.2) }}
                          whileHover={{ y: -4 }}
                          className="group relative cursor-pointer break-inside-avoid rounded-xl overflow-hidden bg-card border border-gold/15 hover:border-gold/60 transition-all duration-300 shadow-sm hover:shadow-xl active:scale-98"
                          onClick={() => setLightboxPhoto(photo)}
                        >
                          <img
                            src={photo.thumb}
                            alt={getPhotoTitle(photo)}
                            className="w-full h-auto object-cover block transition-transform duration-500 group-hover:scale-105"
                            loading="lazy"
                          />

                          {/* Hover / Tap Overlay */}
                          <div className="absolute inset-0 bg-gradient-to-t from-cosmic/95 via-cosmic/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-2.5 sm:p-4">
                            <div className="flex items-center justify-between gap-1 mb-1">
                              <span className="text-[9px] sm:text-[10px] text-gold uppercase tracking-widest font-sanskrit font-medium flex items-center gap-1 line-clamp-1">
                                <Icon className="w-2.5 h-2.5 sm:w-3 sm:h-3 flex-shrink-0" />
                                <span>{getPhotoTitle(photo)}</span>
                              </span>
                              <div className="p-1 rounded-full bg-gold/25 text-gold shadow-sm flex-shrink-0">
                                <Maximize2 className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5" />
                              </div>
                            </div>
                          </div>

                          {/* Brass Corner Accents */}
                          <div className="absolute top-1.5 left-1.5 sm:top-2 sm:left-2 w-2.5 sm:w-3.5 h-2.5 sm:h-3.5 border-l border-t border-gold/0 group-hover:border-gold/60 transition-colors duration-300 pointer-events-none" />
                          <div className="absolute bottom-1.5 right-1.5 sm:bottom-2 sm:right-2 w-2.5 sm:w-3.5 h-2.5 sm:h-3.5 border-r border-b border-gold/0 group-hover:border-gold/60 transition-colors duration-300 pointer-events-none" />
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* If "All Visual Chapters" is selected: Render Event-by-Event Chapters (NO RANDOM MIXING) */}
              {activeEvent === 'all' && (
                <div className="space-y-14 sm:space-y-20">
                  {EVENT_GROUPS.map((eg, chapterIdx) => {
                    const eventPhotos = photosByEvent.get(eg.id) || [];
                    const Icon = getEventIcon(eg.id);
                    const title = getEventTitle(eg);
                    const desc = getEventDesc(eg);

                    return (
                      <div key={eg.id} className="space-y-4 sm:space-y-6 pt-4 first:pt-0">
                        {/* Chapter Header */}
                        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-3 sm:pb-4 border-b border-gold/20">
                          <div>
                            <div className="flex items-center gap-2 text-gold text-[11px] sm:text-xs font-sanskrit tracking-widest uppercase mb-1">
                              <span className="px-2 py-0.5 rounded-full bg-gold/15 text-gold font-bold">
                                {language === 'ta' ? `அத்தியாயம் ${romanNumerals[chapterIdx]}` : `CHAPTER ${romanNumerals[chapterIdx]}`}
                              </span>
                              <span className="w-1 h-1 rounded-full bg-gold/50" />
                              <Icon className="w-3.5 h-3.5" />
                              <span className="text-gold/90">{eg.count} {language === 'ta' ? 'படங்கள்' : 'Photos'}</span>
                            </div>
                            <h3 className="font-sacred text-xl sm:text-3xl font-bold text-foreground">
                              {title}
                            </h3>
                            <p className="text-muted-foreground text-xs sm:text-sm font-body font-light max-w-2xl mt-1">
                              {desc}
                            </p>
                          </div>

                          <button
                            onClick={() => {
                              setActiveEvent(eg.id);
                              window.scrollTo({ top: 460, behavior: 'smooth' });
                            }}
                            className="inline-flex items-center gap-1.5 text-xs font-sanskrit text-gold hover:text-gold/80 transition-colors self-start sm:self-end py-1 active:scale-95"
                          >
                            <span>{language === 'ta' ? 'இந்த அத்தியாயத்தை மட்டும் பார்' : 'Focus this Chapter'}</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        {/* Dedicated Event Photos Masonry Grid (2 Columns on Mobile) */}
                        <div className="columns-2 sm:columns-2 lg:columns-3 xl:columns-4 gap-3 sm:gap-5 space-y-3 sm:space-y-5">
                          {eventPhotos.map((photo, pIdx) => (
                            <motion.div
                              key={photo.id}
                              layout
                              initial={{ opacity: 0, scale: 0.94 }}
                              whileInView={{ opacity: 1, scale: 1 }}
                              viewport={{ once: true }}
                              transition={{ duration: 0.35, delay: Math.min(pIdx * 0.015, 0.15) }}
                              whileHover={{ y: -4 }}
                              className="group relative cursor-pointer break-inside-avoid rounded-xl overflow-hidden bg-card border border-gold/15 hover:border-gold/60 transition-all duration-300 shadow-sm hover:shadow-xl active:scale-98"
                              onClick={() => setLightboxPhoto(photo)}
                            >
                              <img
                                src={photo.thumb}
                                alt={getPhotoTitle(photo)}
                                className="w-full h-auto object-cover block transition-transform duration-500 group-hover:scale-105"
                                loading="lazy"
                              />

                              {/* Hover / Tap Overlay */}
                              <div className="absolute inset-0 bg-gradient-to-t from-cosmic/95 via-cosmic/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-2.5 sm:p-4">
                                <div className="flex items-center justify-between gap-1 mb-1">
                                  <span className="text-[9px] sm:text-[10px] text-gold uppercase tracking-widest font-sanskrit font-medium flex items-center gap-1 line-clamp-1">
                                    <Icon className="w-2.5 h-2.5 sm:w-3 sm:h-3 flex-shrink-0" />
                                    <span>{getPhotoTitle(photo)}</span>
                                  </span>
                                  <div className="p-1 rounded-full bg-gold/25 text-gold shadow-sm flex-shrink-0">
                                    <Maximize2 className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5" />
                                  </div>
                                </div>
                              </div>

                              {/* Brass Corner Accents */}
                              <div className="absolute top-1.5 left-1.5 sm:top-2 sm:left-2 w-2.5 sm:w-3.5 h-2.5 sm:h-3.5 border-l border-t border-gold/0 group-hover:border-gold/60 transition-colors duration-300 pointer-events-none" />
                              <div className="absolute bottom-1.5 right-1.5 sm:bottom-2 sm:right-2 w-2.5 sm:w-3.5 h-2.5 sm:h-3.5 border-r border-b border-gold/0 group-hover:border-gold/60 transition-colors duration-300 pointer-events-none" />
                            </motion.div>
                          ))}
                        </div>

                        {/* Sacred Divider between chapters */}
                        {chapterIdx < EVENT_GROUPS.length - 1 && (
                          <div className="pt-8 sm:pt-10">
                            <SacredDivider variant="lotus" />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

            </div>
          </div>
        )}

        <div className="mt-16 sm:mt-24">
          <SacredDivider variant="lotus" />
        </div>
      </div>

      {/* 5. DEVOTIONAL FULLSCREEN LIGHTBOX VIEWER WITH TOUCH SWIPE */}
      <AnimatePresence>
        {lightboxPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-between bg-cosmic/98 backdrop-blur-2xl p-2 sm:p-6 select-none"
            onClick={() => setLightboxPhoto(null)}
          >
            {/* Top Bar: Counter, Event Badge, and Close */}
            <div className="w-full max-w-6xl flex items-center justify-between py-2 px-1 z-30" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center gap-2 sm:gap-3">
                <span className="font-sanskrit text-xs text-gold font-medium bg-cosmic/80 px-3 py-1 rounded-full border border-gold/30">
                  {currentPhotoIndex + 1} / {activePhotosList.length}
                </span>
                <span className="font-sanskrit text-[11px] sm:text-xs text-cosmic-foreground/80 uppercase tracking-wider truncate max-w-[180px] sm:max-w-none">
                  {(() => {
                    const eg = EVENT_GROUPS.find(g => g.id === lightboxPhoto.eventGroup);
                    return eg ? getEventTitle(eg) : lightboxPhoto.eventGroup;
                  })()}
                </span>
              </div>

              {/* Close Button */}
              <motion.button
                className="p-2 sm:p-2.5 rounded-full bg-white/10 hover:bg-gold/25 text-cosmic-foreground hover:text-gold transition-colors border border-gold/30 active:scale-95"
                onClick={() => setLightboxPhoto(null)}
                whileHover={{ scale: 1.05 }}
                aria-label="Close viewer"
              >
                <X className="w-5 h-5 sm:w-6 sm:h-6" />
              </motion.button>
            </div>

            {/* Left Nav Button */}
            <button
              className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 p-2 sm:p-3.5 rounded-full bg-cosmic/85 sm:bg-white/10 hover:bg-gold/30 text-cosmic-foreground hover:text-gold transition-all z-30 border border-gold/30 shadow-xl active:scale-90"
              onClick={(e) => {
                e.stopPropagation();
                handlePrevPhoto();
              }}
              aria-label="Previous photo"
            >
              <ChevronLeft className="w-4 h-4 sm:w-7 sm:h-7" />
            </button>

            {/* Right Nav Button */}
            <button
              className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 p-2 sm:p-3.5 rounded-full bg-cosmic/85 sm:bg-white/10 hover:bg-gold/30 text-cosmic-foreground hover:text-gold transition-all z-30 border border-gold/30 shadow-xl active:scale-90"
              onClick={(e) => {
                e.stopPropagation();
                handleNextPhoto();
              }}
              aria-label="Next photo"
            >
              <ChevronRight className="w-4 h-4 sm:w-7 sm:h-7" />
            </button>

            {/* Center Stage: Full High-Res WebP Image with Touch Swipe Support */}
            <motion.div
              key={lightboxPhoto.id}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.25}
              onDragEnd={(_, info) => {
                if (info.offset.x > 60) {
                  handlePrevPhoto();
                } else if (info.offset.x < -60) {
                  handleNextPhoto();
                }
              }}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="max-w-5xl max-h-[64vh] sm:max-h-[68vh] flex flex-col items-center justify-center my-auto relative px-2 cursor-grab active:cursor-grabbing"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={lightboxPhoto.src}
                alt={getPhotoTitle(lightboxPhoto)}
                className="max-w-full max-h-[54vh] sm:max-h-[62vh] object-contain rounded-xl shadow-2xl border border-gold/30"
                style={{ boxShadow: '0 0 80px hsla(43, 74%, 49%, 0.22)' }}
              />

              {/* Title / Caption */}
              <div className="text-center mt-2.5 sm:mt-3 max-w-2xl px-3">
                <p className="text-cosmic-foreground font-sanskrit text-xs sm:text-base font-medium">
                  {getPhotoTitle(lightboxPhoto)}
                </p>
                <p className="text-cosmic-foreground/60 text-[11px] sm:text-xs font-light mt-0.5">
                  {language === 'ta' ? 'மண்ணித்தலை சிவன் கோவில் புனித ஆவணம்' : 'Manniththalai Sivan Kovil Sacred Archive'}
                </p>
              </div>
            </motion.div>

            {/* Bottom Interactive Thumbnail Filmstrip (Touch-scrollable) */}
            <div 
              className="w-full max-w-4xl overflow-x-auto py-2 px-3 sm:px-4 flex items-center justify-start sm:justify-center gap-2 z-30 no-scrollbar"
              onClick={(e) => e.stopPropagation()}
            >
              {activePhotosList.map((thumb) => (
                <button
                  key={thumb.id}
                  onClick={() => setLightboxPhoto(thumb)}
                  className={`relative flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-lg overflow-hidden border transition-all duration-300 active:scale-95 ${
                    lightboxPhoto.id === thumb.id
                      ? 'border-gold scale-110 shadow-glow ring-2 ring-gold/50'
                      : 'border-white/20 opacity-50 hover:opacity-100'
                  }`}
                >
                  <img src={thumb.thumb} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </Layout>
  );
};

export default Gallery;

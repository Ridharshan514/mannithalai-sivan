import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SacredDivider from './SacredDivider';
import ParallaxImage from './premium/ParallaxImage';
import RevealText from './premium/RevealText';
import kovilImg from '@/assets/kovil-08.jpg';
import mainPriestsImg from '@/assets/priests-main.jpg';
import { useLanguage } from '@/contexts/LanguageContext';
import { Sparkles, Image as ImageIcon } from 'lucide-react';

const AboutSection = () => {
  const { t, language } = useLanguage();
  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);

  const images = [
    {
      src: mainPriestsImg,
      alt: language === 'ta' ? 'மண்ணித்தலை கோவில் சிவாச்சாரியார்கள்' : 'Manniththalai Sivan Kovil Head Priests',
      titleTa: 'மண்ணித்தலை சிவன் கோவில் சிவாச்சாரியார்கள்',
      titleEn: 'Manniththalai Sivan Kovil Priests',
      subtitleTa: 'முதன்மைப் தரிசனம்',
      subtitleEn: 'Featured Sacred Image',
      isPrimary: true,
    },
    {
      src: kovilImg,
      alt: language === 'ta' ? 'மண்ணித்தலை சிவன் கோவில் பக்தர்கள்' : 'Manniththalai Sivan Kovil Devotees',
      titleTa: 'மண்ணித்தலை கோவில் பக்தர்கள்',
      titleEn: 'Manniththalai Kovil Devotees',
      subtitleTa: 'பாரம்பரியப் படங்கள்',
      subtitleEn: 'Heritage View',
      isPrimary: false,
    },
  ];

  const primaryImage = images[activeImageIndex];
  const secondaryImage = images[1 - activeImageIndex];

  const stats = [
    {
      val:   language === 'ta' ? 'நூறாண்டுகள்' : 'Centuries',
      label: language === 'ta' ? 'தொன்மையான வரலாறு' : 'Of Sacred Heritage',
    },
    {
      val:   language === 'ta' ? 'ஆயிரக்கணக்கான' : 'Thousands',
      label: language === 'ta' ? 'பக்தர்கள் தினமும்' : 'Devotees Every Year',
    },
  ];

  return (
    <section id="about" className="relative py-10 md:py-32 bg-background overflow-hidden border-t border-b border-black/5">
      <div className="container mx-auto px-6 max-w-7xl">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-6 md:mb-24 gap-4 md:gap-8">
          <div className="max-w-2xl">
            <RevealText
              text={language === 'ta' ? 'மண்ணித்தலை கோவில்' : 'Manniththalai Kovil'}
              className="font-sacred text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-[1.2] mb-4 md:mb-6"
              delay={0.2}
              highlightWords={['Manniththalai', 'மண்ணித்தலை']}
            />
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 1, duration: 1 }}
              className="font-sanskrit text-xs md:text-sm tracking-[0.3em] uppercase text-gold"
            >
              {language === 'ta' ? 'புனிதமான சிவன் ஆலயம்' : 'A Sacred Abode of Lord Shiva'}
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6, duration: 1 }}
            className="hidden md:block w-32 h-[1px] bg-gold/30 mb-8"
          />
        </div>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-center">

          {/* Left: Real Kovil Photos (Dual featured setup with priority to main image) */}
          <div className="lg:col-span-5 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 1 }}
              className="relative p-2 sm:p-4 md:p-6"
            >
              {/* Decorative tilted borders */}
              <div className="absolute inset-0 border border-gold/30 -rotate-2 rounded-2xl pointer-events-none" />
              <div className="absolute inset-0 border border-gold/20 rotate-3 rounded-2xl pointer-events-none" />

              {/* MAIN FEATURED IMAGE (GIVEN PRIMARY IMPORTANCE) */}
              <div className="relative rounded-xl overflow-hidden aspect-[4/5] shadow-2xl border-2 border-gold/30 group">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeImageIndex}
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.04 }}
                    transition={{ duration: 0.5 }}
                    className="w-full h-full"
                  >
                    <ParallaxImage
                      src={primaryImage.src}
                      alt={primaryImage.alt}
                      speed={0.35}
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                </AnimatePresence>

                <div className="absolute inset-0 bg-gradient-to-t from-cosmic/80 via-transparent to-transparent pointer-events-none" />

                {/* Primary Badge */}
                <div className="absolute top-4 left-4 bg-gold/90 backdrop-blur-md text-cosmic text-[11px] font-sanskrit uppercase tracking-widest px-3 py-1 rounded-full font-bold shadow-lg flex items-center gap-1.5 z-20">
                  <Sparkles className="w-3 h-3 text-cosmic fill-cosmic" />
                  {language === 'ta' ? 'முக்கிய தரிசனம்' : 'Featured Image'}
                </div>

                {/* Kovil name overlay */}
                <div className="absolute bottom-4 left-4 right-4 z-20">
                  <p className="font-sacred text-cosmic-foreground text-base font-bold drop-shadow-md">
                    {language === 'ta' ? primaryImage.titleTa : primaryImage.titleEn}
                  </p>
                  <p className="font-sanskrit text-gold/90 text-xs tracking-widest uppercase mt-0.5">
                    Manniththalai Sivan Kovil
                  </p>
                </div>
              </div>

              {/* OVERLAPPING SECONDARY IMAGE CARD (CLICKABLE TO SWAP VIEWS) */}
              <motion.button
                whileHover={{ scale: 1.05, y: -4 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveImageIndex(activeImageIndex === 0 ? 1 : 0)}
                className="absolute -bottom-6 -right-2 sm:-right-4 w-32 sm:w-40 aspect-[4/5] rounded-lg overflow-hidden border-2 border-gold bg-black/80 shadow-2xl z-30 group cursor-pointer"
                title={language === 'ta' ? 'படத்தை மாற்ற கிளிக் செய்க' : 'Click to view second image'}
              >
                <img
                  src={secondaryImage.src}
                  alt={secondaryImage.alt}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between text-[10px] font-sanskrit text-gold font-semibold">
                  <span className="truncate">{language === 'ta' ? 'அடுத்த படம்' : 'View Other'}</span>
                  <ImageIcon className="w-3 h-3 text-gold shrink-0 ml-1" />
                </div>
              </motion.button>
            </motion.div>
          </div>

          {/* Right: Content */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h3 className="font-sacred text-2xl sm:text-3xl md:text-4xl text-primary mb-6 md:mb-8 italic">
                {language === 'ta'
                  ? 'சிவனின் புனிதமான சன்னதி'
                  : 'The Sacred Sanctum of Lord Shiva'}
              </h3>

              <div className="space-y-4 md:space-y-6 font-body text-base md:text-lg text-muted-foreground leading-relaxed font-light">
                {language === 'ta' ? (
                  <>
                    <p>
                      <span className="text-3xl sm:text-4xl text-gold font-sacred float-left mr-3 leading-none mt-1">ம</span>
                      ண்ணித்தலை சிவன் கோவில் என்பது தமிழ் மரபின் வாழும் சின்னம். பல தலைமுறைகளாக பக்தர்களின் நம்பிக்கையும் அர்ப்பணிப்பும் இக்கோவிலை காத்து வருகிறது. சிவபெருமானின் அருளால் ஆசீர்வதிக்கப்பட்ட இந்த புனித தலம், ஆன்மீக தேடல் கொண்ட அனைவருக்கும் ஆறுதலும் அமைதியும் அளிக்கிறது.
                    </p>
                    <p>
                      ஆண்டுதோறும் நடைபெறும் திருவிழாக்கள், நித்திய பூஜைகள், மற்றும் சமுதாய நிகழ்வுகள் மூலம் இக்கோவில் மண்ணித்தலை மக்களின் வாழ்வின் இதயமாக திகழ்கிறது. அனைத்து சமூகத்தினரும் இங்கு வரவேற்கப்படுகின்றனர்.
                    </p>
                  </>
                ) : (
                  <>
                    <p>
                      <span className="text-3xl sm:text-4xl text-gold font-sacred float-left mr-3 leading-none mt-1">M</span>
                      anniththalai Sivan Kovil stands as a living testament to Tamil spiritual heritage. For generations, the faith and devotion of countless devotees have preserved and strengthened this sacred space, where Lord Shiva's divine grace continues to bless all who seek solace and inner peace.
                    </p>
                    <p>
                      Through grand annual festivals, daily poojas, and vibrant community events, the Kovil serves as the heartbeat of Manniththalai — a place where traditions are alive, families gather in devotion, and every soul is warmly welcomed in the presence of the divine.
                    </p>
                  </>
                )}
              </div>
            </motion.div>

            {/* Stats */}
            <div className="mt-10 md:mt-16 grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8 border-t border-black/10 pt-8 md:pt-12">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  className="flex flex-col"
                >
                  <div className="font-sacred text-3xl md:text-4xl font-bold text-gold mb-2">
                    {stat.val}
                  </div>
                  <div className="font-sanskrit text-xs tracking-widest uppercase text-muted-foreground">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 md:mt-32">
          <SacredDivider variant="lotus" />
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

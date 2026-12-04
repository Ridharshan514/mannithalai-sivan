import { motion } from 'framer-motion';
import { Calendar, Star } from 'lucide-react';
import SacredDivider from './SacredDivider';
import festivalImg from '@/assets/festival.jpg';
import { useLanguage } from '@/contexts/LanguageContext';

const FestivalsSection = () => {
  const { t } = useLanguage();

  const festivals = [
    { nameKey: 'festivals.thai.name', monthKey: 'festivals.thai.month', descKey: 'festivals.thai.desc', isMain: true },
    { nameKey: 'festivals.panguni.name', monthKey: 'festivals.panguni.month', descKey: 'festivals.panguni.desc', isMain: true },
    { nameKey: 'festivals.navaratri.name', monthKey: 'festivals.navaratri.month', descKey: 'festivals.navaratri.desc', isMain: true },
    { nameKey: 'festivals.deepavali.name', monthKey: 'festivals.deepavali.month', descKey: 'festivals.deepavali.desc', isMain: false },
    { nameKey: 'festivals.vinayagar.name', monthKey: 'festivals.vinayagar.month', descKey: 'festivals.vinayagar.desc', isMain: false },
    { nameKey: 'festivals.pongal.name', monthKey: 'festivals.pongal.month', descKey: 'festivals.pongal.desc', isMain: false },
  ];

  return (
    <section id="festivals" className="relative py-16 md:py-32 bg-background overflow-hidden border-t border-black/5">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={festivalImg}
          alt={t('festivals.title')}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-cosmic/90" />
        <div className="absolute inset-0 bg-gradient-to-b from-cosmic via-transparent to-cosmic" />
      </div>

      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-8"
        >
          <h2 className="font-sacred text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-cosmic-foreground mb-4">
            <span className="text-gradient-gold">{t('festivals.title')}</span>
          </h2>
          <p className="text-cosmic-foreground/70 max-w-2xl mx-auto text-sm md:text-base">
            {t('festivals.subtitle')}
          </p>
        </motion.div>

        <SacredDivider variant="lotus" className="[&_.fill-gold]:fill-gold-light [&_div]:from-gold-light/50 [&_div]:via-gold-light/50" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {festivals.map((festival, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <div className={`relative h-full rounded-xl border transition-all duration-500 overflow-hidden ${festival.isMain
                ? 'bg-gold/5 border-gold/30 hover:border-gold/60 shadow-sm'
                : 'bg-card border-black/5 hover:border-gold/30 hover:shadow-md'
                }`}>
                {/* Main Festival Badge */}
                {festival.isMain && (
                  <div className="absolute top-3 right-3">
                    <Star className="w-5 h-5 text-gold fill-gold/50" />
                  </div>
                )}

                <div className="p-6">
                  <div className="flex items-center gap-2 text-gold/80 text-sm mb-3">
                    <Calendar className="w-4 h-4" />
                    <span>{t(festival.monthKey)}</span>
                  </div>
                  <h3 className="font-sacred text-xl font-bold text-foreground mb-2 group-hover:text-gold transition-colors">
                    {t(festival.nameKey)}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {t(festival.descKey)}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FestivalsSection;

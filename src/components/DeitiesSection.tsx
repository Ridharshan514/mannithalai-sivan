import { motion } from 'framer-motion';
import SacredDivider from './SacredDivider';
import RevealText from './premium/RevealText';
import shivaImg from '@/assets/deity-shiva.png';
import muruganImg from '@/assets/deity-murugan-new.png';
import ganapathiImg from '@/assets/deity-ganapathi.png';
import lakshmiImg from '@/assets/deity-lakshmi.png';
import { useLanguage } from '@/contexts/LanguageContext';

interface DeityCardProps {
  nameKey: string;
  descKey: string;
  image: string;
  index: number;
}

const DeityCard = ({ nameKey, descKey, image, index }: DeityCardProps) => {
  const { t, language } = useLanguage();
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 1, delay: index * 0.2, ease: "easeOut" }}
      className="group relative flex flex-col md:flex-row gap-4 md:gap-8 items-center bg-transparent py-4 md:py-12 border-b border-black/5 last:border-0 hover:bg-black/[0.02] transition-colors duration-500 rounded-2xl px-2 sm:px-4 md:px-8"
    >
      {/* Image */}
      <div className="relative w-full md:w-1/2 overflow-hidden rounded-xl aspect-[4/5] sm:aspect-square shadow-xl max-h-[380px] md:max-h-none">
        <motion.img
          src={image}
          alt={t(nameKey)}
          className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-background/80 via-transparent to-transparent" />
        <div className="absolute top-4 left-4 w-8 h-8 border-l border-t border-gold/40 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
        <div className="absolute bottom-4 right-4 w-8 h-8 border-r border-b border-gold/40 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
      </div>

      {/* Content */}
      <div className="w-full md:w-1/2 flex flex-col justify-center text-center md:text-left px-2 sm:px-4 md:px-8 mt-2 md:mt-0">
        <p className="font-sanskrit text-xs sm:text-sm text-gold tracking-[0.3em] uppercase mb-2 sm:mb-4 opacity-80">
          {language === 'ta' ? 'ஸ்ரீ' : 'Śrī'}
        </p>
        <RevealText
          text={t(nameKey)}
          className="font-sacred text-2xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 md:mb-6"
          delay={0.2 + (index * 0.2)}
        />
        <p className="font-body text-muted-foreground text-base md:text-lg leading-relaxed font-light">{t(descKey)}</p>

        <motion.div
          className="mt-6 md:mt-8 w-12 h-[1px] bg-gold/50 mx-auto md:mx-0"
          initial={{ width: 0 }}
          whileInView={{ width: 48 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 + (index * 0.2) }}
        />
      </div>
    </motion.div>
  );
};

const DeitiesSection = () => {
  const { t } = useLanguage();
  const deities = [
    {
      nameKey: 'deities.shiva.name',
      descKey: 'deities.shiva.desc',
      image: shivaImg,
    },
    {
      nameKey: 'deities.murugan.name',
      descKey: 'deities.murugan.desc',
      image: muruganImg,
    },
    {
      nameKey: 'deities.ganapathi.name',
      descKey: 'deities.ganapathi.desc',
      image: ganapathiImg,
    },
    {
      nameKey: 'deities.lakshmi.name',
      descKey: 'deities.lakshmi.desc',
      image: lakshmiImg,
    },
  ];

  return (
    <section id="deities" className="relative py-10 md:py-32 bg-background overflow-hidden border-b border-black/5">
      <div className="container mx-auto px-6 max-w-6xl relative z-10">

        {/* Section Header */}
        <div className="text-center mb-6 md:mb-24">
          <RevealText
            text={t('deities.title')}
            className="font-sacred text-3xl sm:text-4xl md:text-6xl font-bold text-foreground mb-4 md:mb-6 justify-center w-full"
            highlightWords={["Divine", "தெய்வீக"]}
            delay={0.1}
          />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col items-center"
          >
            <p className="font-sanskrit text-xs sm:text-sm tracking-[0.3em] uppercase text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              {t('deities.subtitle')}
            </p>
            <div className="w-px h-12 md:h-16 bg-gradient-to-b from-gold/30 to-transparent mt-6 md:mt-8" />
          </motion.div>
        </div>

        {/* Editorial Feed of Deities */}
        <div className="flex flex-col gap-4 md:gap-24">
          {deities.map((deity, index) => (
            <DeityCard key={index} {...deity} index={index} />
          ))}
        </div>

        <div className="mt-8 md:mt-32">
          <SacredDivider variant="lotus" />
        </div>
      </div>
    </section>
  );
};

export default DeitiesSection;

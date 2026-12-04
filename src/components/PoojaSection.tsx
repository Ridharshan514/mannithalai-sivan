import { motion } from 'framer-motion';
import { Clock, Bell, Sparkles } from 'lucide-react';
import SacredDivider from './SacredDivider';
import { DiyaIcon } from './premium/Icons';
import poojaImg from '@/assets/pooja-ceremony.jpg';
import { useLanguage } from '@/contexts/LanguageContext';

const PoojaSection = () => {
  const { t } = useLanguage();

  const poojas = [
    {
      nameKey: 'poojas.suprabhatham.name',
      descKey: 'poojas.suprabhatham.desc',
      time: '5:30 AM',
      icon: Sparkles,
    },
    {
      nameKey: 'poojas.kalasanthi.name',
      descKey: 'poojas.kalasanthi.desc',
      time: '8:00 AM',
      icon: DiyaIcon,
    },
    {
      nameKey: 'poojas.uchikala.name',
      descKey: 'poojas.uchikala.desc',
      time: '12:00 PM',
      icon: Bell,
    },
    {
      nameKey: 'poojas.sayaratchai.name',
      descKey: 'poojas.sayaratchai.desc',
      time: '6:00 PM',
      icon: Clock,
    },
  ];

  return (
    <section id="poojas" className="relative py-16 md:py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={poojaImg}
          alt={t('poojas.title')}
          className="w-full h-full object-cover opacity-[0.03] mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background" />
      </div>

      <div className="container mx-auto px-6 max-w-6xl relative">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-8"
        >
          <h2 className="font-sacred text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4">
            <span className="text-gradient-divine">{t('poojas.title')}</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-sm md:text-base">
            {t('poojas.subtitle')}
          </p>
        </motion.div>

        <SacredDivider variant="simple" />

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-gold/0 via-gold/20 to-gold/0 hidden md:block" />

          <div className="space-y-8 md:space-y-12">
            {poojas.map((pooja, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className={`relative flex flex-col md:flex-row items-center gap-6 md:gap-8 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
              >
                {/* Content Card */}
                <div className="flex-1 w-full">
                  <div className={`p-5 sm:p-8 bg-card shadow-sm border border-black/5 rounded-2xl hover:border-gold/20 hover:shadow-md transition-all duration-300 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                    <div className={`flex items-center gap-3 mb-4 ${index % 2 === 0 ? 'md:justify-end' : 'md:justify-start'}`}>
                      <pooja.icon className="w-5 h-5 text-gold" />
                      <span className="text-sm font-medium text-gold">{pooja.time}</span>
                    </div>
                    <h3 className="font-sacred text-2xl font-bold text-foreground mb-1">{t(pooja.nameKey)}</h3>
                    <p className="font-sanskrit text-xs text-gold/70 tracking-wider mb-3"></p>
                    <p className="text-muted-foreground text-sm">{t(pooja.descKey)}</p>
                  </div>
                </div>

                {/* Center Dot */}
                <div className="relative z-10 w-3 h-3 rounded-full bg-gold/50 ring-4 ring-background shrink-0 hidden md:block" />

                {/* Spacer */}
                <div className="flex-1 hidden md:block" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Special Poojas Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-16 text-center"
        >
          <div className="inline-block temple-card p-6">
            <h4 className="font-sacred text-xl text-primary mb-2">{t('poojas.special.title')}</h4>
            <p className="text-sm text-muted-foreground">
              {t('poojas.special.desc')}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PoojaSection;

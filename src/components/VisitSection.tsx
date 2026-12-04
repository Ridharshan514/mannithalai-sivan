import { motion } from 'framer-motion';
import { Clock, Phone, Mail, Navigation } from 'lucide-react';
import SacredDivider from './SacredDivider';
import RevealText from './premium/RevealText';
import { useLanguage } from '@/contexts/LanguageContext';

const VisitSection = () => {
  const { t, language } = useLanguage();

  return (
    <section id="visit" className="relative py-32 bg-background overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="text-center mb-24">
          <RevealText
            text={t('visit.title')}
            className="font-sacred text-5xl md:text-6xl font-bold text-foreground justify-center mb-6 w-full"
            delay={0.1}
          />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-muted-foreground font-body text-lg font-light max-w-2xl mx-auto"
          >
            {t('visit.subtitle')}
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-start">

          {/* Left Column: Info Cards */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="group relative p-8 md:p-10 rounded-2xl bg-card shadow-sm border border-black/5 hover:bg-muted hover:border-gold/20 transition-all duration-500 overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-8 opacity-5">
                <Clock className="w-32 h-32" />
              </div>
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 rounded-full border border-gold/20 flex items-center justify-center bg-gold/5 group-hover:bg-gold/10 transition-colors duration-300">
                    <Clock className="w-5 h-5 text-gold" />
                  </div>
                  <h3 className="font-sacred text-3xl text-foreground">{t('visit.hours.title')}</h3>
                </div>

                <div className="space-y-4 font-body text-muted-foreground">
                  <div className="flex justify-between items-center pb-4 border-b border-border/50">
                    <span className="tracking-wide">{t('visit.hours.morning')}</span>
                    <span className="font-medium text-foreground">{t('visit.hours.morning.time')}</span>
                  </div>
                  <div className="flex justify-between items-center pb-4 border-b border-border/50">
                    <span className="tracking-wide">{t('visit.hours.evening')}</span>
                    <span className="font-medium text-foreground">{t('visit.hours.evening.time')}</span>
                  </div>
                  <div className="flex justify-between items-center pb-4 border-b border-border/50">
                    <span className="tracking-wide">{t('visit.hours.special')}</span>
                    <span className="font-medium text-foreground">{t('visit.hours.special.time')}</span>
                  </div>
                  <div className="p-4 mt-6 rounded-xl bg-gold/5 border border-gold/20 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-gold/10 to-transparent opacity-50" />
                    <p className="relative z-10 text-sm">
                      <strong className="text-gold font-medium mr-2">Note:</strong>
                      {t('visit.hours.note')}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="group relative p-8 md:p-10 rounded-2xl bg-card shadow-sm border border-black/5 hover:bg-muted hover:border-gold/20 transition-all duration-500 overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-8 opacity-5">
                <Phone className="w-32 h-32" />
              </div>
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 rounded-full border border-gold/20 flex items-center justify-center bg-gold/5 group-hover:bg-gold/10 transition-colors duration-300">
                    <Phone className="w-5 h-5 text-gold" />
                  </div>
                  <h3 className="font-sacred text-3xl text-foreground">{t('visit.contact.title')}</h3>
                </div>

                <div className="space-y-6 font-body text-muted-foreground">
                  <a href="tel:+94123456789" className="flex items-center gap-4 hover:text-gold transition-colors p-2 -ml-2 rounded-lg hover:bg-gold/5">
                    <Phone className="w-5 h-5 opacity-70" />
                    <span className="text-lg tracking-wide">+94 (123) 456 789</span>
                  </a>
                  <a href="mailto:info@shivaaalayam.org" className="flex items-center gap-4 hover:text-gold transition-colors p-2 -ml-2 rounded-lg hover:bg-gold/5">
                    <Mail className="w-5 h-5 opacity-70" />
                    <span className="text-lg tracking-wide">info@shivaaalayam.org</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Premium Map/Location Area */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 1, delay: 0.4 }}
            className="lg:h-full min-h-[380px] sm:min-h-[460px] md:min-h-[500px] relative rounded-3xl overflow-hidden border border-gold/20 shadow-2xl group flex flex-col"
          >
            {/* Interactive Map Placeholder - using a premium dark styled map embed or stylized image */}
            <div className="absolute inset-0 bg-cosmic">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3961.5!2d80.0944532!3d9.589623!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zOcKwMzUnMjIuNiJOIDgwwrAwNSc0MC4wIkU!5e0!3m2!1sen!2slk!4v1700000000000!5m2!1sen!2slk"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) contrast(85%) opacity(0.8)' }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 pointer-events-auto transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent pointer-events-none" />
            </div>

            {/* Overlaid Location Info Card */}
            <div className="mt-auto relative z-10 p-5 sm:p-8 md:p-12 mr-4 sm:mr-8 md:mr-12 mb-4 sm:mb-8 md:mb-12 rounded-tr-3xl bg-background/95 backdrop-blur-xl border-t border-r border-gold/20 shadow-[0_0_40px_rgba(0,0,0,0.5)]">
              <div className="flex items-start gap-4 mb-4">
                <Navigation className="w-6 h-6 text-gold mt-1 shrink-0" />
                <div>
                  <h4 className="font-sacred text-2xl text-foreground mb-2">{t('visit.location.title')}</h4>
                  <p className="font-body text-muted-foreground leading-relaxed font-light">
                    {language === 'ta' ? (
                      <>
                        மண்ணித்தலை, பூநகரி<br />
                        கிளிநொச்சி மாவட்டம், இலங்கை
                      </>
                    ) : (
                      <>
                        Manniththalai, Poonakary<br />
                        Kilinochchi District, Sri Lanka
                      </>
                    )}
                  </p>
                </div>
              </div>

              <a
                href="https://maps.app.goo.gl/vNhYUXVNnJkEreCv9"
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center gap-2 font-sanskrit uppercase tracking-widest text-xs font-bold text-gold hover:text-gold-light transition-colors relative after:absolute after:bottom-0 after:left-0 after:w-full after:h-px after:bg-gold/50 after:origin-right hover:after:origin-left hover:after:scale-x-0 transition-all"
              >
                {t('visit.location.directions')} <Navigation className="w-3 h-3" />
              </a>
            </div>
          </motion.div>

        </div>

        <div className="mt-32">
          <SacredDivider variant="lotus" />
        </div>
      </div>
    </section>
  );
};

export default VisitSection;

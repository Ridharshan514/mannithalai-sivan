import { motion } from 'framer-motion';
import Layout from '@/components/Layout';
import heroTemple from '@/assets/hero-temple.jpg';
import ruinsImage1 from '@/assets/ruins-01.jpg';
import ruinsImage3 from '@/assets/ruins-03.jpg';
import ruinsImage4 from '@/assets/ruins-04.jpg';
import ParallaxImage from '@/components/premium/ParallaxImage';
import SacredDivider from '@/components/SacredDivider';
import { useLanguage } from '@/contexts/LanguageContext';
import { ShieldCheck, Compass, Sparkles, BookOpen } from 'lucide-react';
import { useSEO, SEO_PAGES } from '@/hooks/useSEO';

const About = () => {
    useSEO(SEO_PAGES.about);
    const { t, language } = useLanguage();

    const researchCards = [
        {
            icon: Sparkles,
            title: t('research.feature1.title'),
            desc: t('research.feature1.desc'),
        },
        {
            icon: Compass,
            title: t('research.feature2.title'),
            desc: t('research.feature2.desc'),
        },
        {
            icon: BookOpen,
            title: t('research.feature3.title'),
            desc: t('research.feature3.desc'),
        },
        {
            icon: ShieldCheck,
            title: t('research.feature4.title'),
            desc: t('research.feature4.desc'),
        },
    ];

    return (
        <Layout>
            {/* Page Hero Banner */}
            <div className="relative h-[55vh] min-h-[380px] overflow-hidden">
                <img src={heroTemple} alt={t('about.page.title')} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-cosmic/80 to-cosmic/60" />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 pt-16">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.2 }}
                    >
                        <p className="font-sanskrit text-gold/80 text-sm md:text-base tracking-[0.4em] uppercase mb-3">
                            {t('about.page.subtitle')}
                        </p>
                        <h1 className="font-sacred text-4xl md:text-6xl font-bold text-cosmic-foreground mb-4" style={{ textShadow: '0 4px 20px rgba(0,0,0,0.5)' }}>
                            {t('about.page.title')}
                        </h1>
                        <div className="w-24 h-0.5 bg-gold/50 mx-auto rounded-full" />
                    </motion.div>
                </div>
            </div>

            <article className="relative bg-background overflow-hidden pb-12 md:pb-32">
                <div className="container mx-auto px-6 max-w-6xl">
                    
                    {/* Chapter 1: The Journey to the Sand Bar */}
                    <div className="py-8 md:py-20 border-b border-gold/10">
                        <div className="text-center mb-12">
                            <span className="font-sanskrit text-gold text-xs tracking-[0.5em] uppercase">{t('about.chapter1.badge')}</span>
                            <h2 className="font-sacred text-3xl md:text-5xl mt-3 mb-8 text-foreground">{t('about.chapter1.title')}</h2>
                            <p className="font-body text-muted-foreground leading-relaxed max-w-4xl mx-auto text-lg text-justify md:text-center">
                                {t('about.chapter1.p1')}
                            </p>
                        </div>
                    </div>

                    {/* Chapter 2: Ancient Ruins & Coral Stone Architecture */}
                    <div className="py-8 md:py-20 border-b border-gold/10">
                        <div className="grid lg:grid-cols-2 gap-12 items-center">
                            <motion.div 
                                initial={{ opacity: 0, x: -40 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 1 }}
                                className="order-2 lg:order-1"
                            >
                                <span className="font-sanskrit text-gold text-xs tracking-[0.5em] uppercase">{t('about.chapter2.badge')}</span>
                                <h3 className="font-sacred text-3xl md:text-4xl mt-3 mb-6 text-foreground">{t('about.chapter2.title')}</h3>
                                <div className="space-y-6 font-body text-muted-foreground leading-relaxed">
                                    <p>{t('about.chapter2.p1')}</p>
                                    <p>{t('about.chapter2.p2')}</p>
                                </div>
                            </motion.div>
                            <div className="order-1 lg:order-2 w-full h-[320px] sm:h-[420px] md:h-[480px] rounded-2xl overflow-hidden relative shadow-2xl border border-gold/20">
                                <ParallaxImage 
                                    src={ruinsImage1} 
                                    alt={t('about.chapter2.title')}
                                    speed={0.3} 
                                    className="w-full h-full"
                                />
                                <div className="absolute inset-0 border border-gold/20 rounded-2xl mix-blend-overlay"></div>
                                <div className="absolute bottom-4 left-4 right-4 bg-cosmic/80 backdrop-blur-md border border-gold/20 p-3 rounded-lg text-xs font-sanskrit text-cosmic-foreground/80">
                                    Historical Coral-Stone Ruins of Manniththalai Shiva Kovil
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Research Features Grid */}
                    <div className="py-8 md:py-20 border-b border-gold/10">
                        <div className="text-center mb-14">
                            <span className="font-sanskrit text-gold text-xs tracking-[0.4em] uppercase">
                                {language === 'ta' ? 'தொல்பொருள் ஆய்வுச் சான்றுகள்' : 'Archaeological Evidence'}
                            </span>
                            <h3 className="font-sacred text-3xl md:text-4xl mt-3 mb-4 text-foreground">
                                {t('research.title')}
                            </h3>
                            <p className="font-body text-muted-foreground max-w-2xl mx-auto text-sm">
                                {t('research.subtitle')}
                            </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {researchCards.map((card, idx) => {
                                const IconComp = card.icon;
                                return (
                                    <motion.div
                                        key={idx}
                                        initial={{ opacity: 0, y: 30 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.5, delay: idx * 0.1 }}
                                        className="bg-card/40 backdrop-blur-md border border-gold/15 p-6 rounded-xl hover:border-gold/40 transition-colors"
                                    >
                                        <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center mb-4 text-gold">
                                            <IconComp className="w-5 h-5" />
                                        </div>
                                        <h4 className="font-sacred text-lg font-bold text-foreground mb-2">
                                            {card.title}
                                        </h4>
                                        <p className="font-body text-xs text-muted-foreground leading-relaxed">
                                            {card.desc}
                                        </p>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Chapter 3: Archaeological Protection & Modern Kovil */}
                    <div className="py-8 md:py-20">
                        <div className="grid lg:grid-cols-2 gap-12 items-center">
                            <div className="w-full h-[320px] sm:h-[420px] md:h-[480px] rounded-2xl overflow-hidden relative shadow-2xl border border-gold/20">
                                <ParallaxImage 
                                    src={ruinsImage3} 
                                    alt={t('about.chapter3.title')} 
                                    speed={0.4} 
                                    className="w-full h-full"
                                />
                                <div className="absolute inset-0 bg-cosmic/20 mix-blend-multiply"></div>
                                <div className="absolute bottom-4 left-4 right-4 bg-cosmic/80 backdrop-blur-md border border-gold/20 p-3 rounded-lg text-xs font-sanskrit text-cosmic-foreground/80">
                                    Protected Archaeological Monument (Gazetted June 2015)
                                </div>
                            </div>
                            <motion.div 
                                initial={{ opacity: 0, x: 40 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 1 }}
                            >
                                <span className="font-sanskrit text-gold text-xs tracking-[0.5em] uppercase">{t('about.chapter3.badge')}</span>
                                <h3 className="font-sacred text-3xl md:text-4xl mt-3 mb-6 text-foreground">{t('about.chapter3.title')}</h3>
                                <div className="space-y-6 font-body text-muted-foreground leading-relaxed">
                                    <p>{t('about.chapter3.p1')}</p>
                                    <p>{t('about.chapter3.p2')}</p>
                                </div>
                            </motion.div>
                        </div>
                    </div>

                    <div className="pt-6 pb-4 md:pt-16 md:pb-8">
                        <SacredDivider variant="lotus" />
                    </div>
                </div>
            </article>
        </Layout>
    );
};

export default About;

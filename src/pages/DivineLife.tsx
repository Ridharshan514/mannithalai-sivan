import { motion } from 'framer-motion';
import Layout from '@/components/Layout';
import SacredDivider from '@/components/SacredDivider';
import ParallaxImage from '@/components/premium/ParallaxImage';
import { useLanguage } from '@/contexts/LanguageContext';
import { useSEO, SEO_PAGES } from '@/hooks/useSEO';

// Real Kovil Images
import poojaImg from '@/assets/kovil-13.jpg';
import festivalImg from '@/assets/kovil-07.jpg';
import processionImg from '@/assets/kovil-20.jpg';
import heroImg from '@/assets/kovil-01.jpg';
import ruinsImg from '@/assets/ruins-01.jpg';

import { Clock, Calendar, Sparkles, MapPin, ExternalLink, Sun, Flame, Music, HeartHandshake } from 'lucide-react';

const DivineLife = () => {
    useSEO(SEO_PAGES.legacy);
    const { t, language } = useLanguage();

    const poojas = [
        {
            time: '5:30 AM',
            nameTa: 'திருப்பள்ளி எழுச்சி & சுப்ரபாதம்',
            nameEn: 'Suprabhatham & Dawn Chants',
            descTa: 'அதிகாலை வேளையில் திருமுறை ஓதல்களுடன் இறைவனை திருப்பள்ளி எழுச்சி செய்யும் மங்கல வழிபாடு.',
            descEn: 'Sacred awakening ceremony at dawn welcoming the new day with holy Shaivite hymns.',
            icon: Sun,
        },
        {
            time: '8:00 AM',
            nameTa: 'காலசந்தி பூஜை & அபிஷேகம்',
            nameEn: 'Kalasanthi Pooja & Abhishekam',
            descTa: 'பால், இளநீர், சந்தனம் கொண்டு மூலவருக்கு நடைபெறும் புனித நீரட்டு மற்றும் மலர் அலங்கார பூஜை.',
            descEn: 'Holy bath (abhishekam) and fresh floral alankaram offered to Lord Shiva at morning.',
            icon: Sparkles,
        },
        {
            time: '12:00 PM',
            nameTa: 'உச்சிகால பூஜை & நிவேதனம்',
            nameEn: 'Uchikala Pooja & Offerings',
            descTa: 'நண்பகலில் அண்ட சராசரங்களின் அதிபதியான சிவபெருமானுக்கு வழங்கப்படும் மகா நிவேதன வழிபாடு.',
            descEn: 'Auspicious midday worship and sacred naivedyam food offerings at the noon hour.',
            icon: Flame,
        },
        {
            time: '6:00 PM',
            nameTa: 'சாயரட்சை தீபாராதனை',
            nameEn: 'Sayaratchai Evening Aarti',
            descTa: 'மாலை அந்தி வேளையில் மங்கல வாத்தியங்கள், தீப தூப ஆராதனைகள் மற்றும் தேவாரம் ஓதலுடன் நடைபெறும் சிறப்பு வழிபாடு.',
            descEn: 'Evening lamp-lighting ceremony accompanied by temple bells, incense, and classical chants.',
            icon: Music,
        },
    ];

    const festivals = [
        {
            nameTa: 'தைப்பூச மகோற்சவம்',
            nameEn: 'Thai Poosam Festival',
            monthTa: 'ஜனவரி - பிப்ரவரி',
            monthEn: 'January - February',
            descTa: 'மண்ணித்தலை கடற்கரை வழியே சுவாமி தேர் ஊர்வலம், காவடி எடுத்தல் மற்றும் தீர்த்தோற்சவம் கோலாகலமாக நடைபெறும்.',
            descEn: 'Grand chariot procession along the Manniththalai coast with kavadi offerings and holy water baths.',
        },
        {
            nameTa: 'மகா சிவராத்திரி',
            nameEn: 'Maha Shivaratri',
            monthTa: 'பிப்ரவரி - மார்ச்',
            monthEn: 'February - March',
            descTa: 'இரவு முழுவதும் நான்கு கால சிறப்பு அபிஷேகங்கள், ருத்திர ஜபம் மற்றும் சிவ நாம சங்கீர்த்தனம் நடைபெறும்.',
            descEn: 'All-night spiritual vigil featuring four-stage holy abhishekam and continuous Om Namah Shivaya chants.',
        },
        {
            nameTa: 'பங்குனி உத்திரத் திருக்கல்யாணம்',
            nameEn: 'Panguni Uthiram Celestial Wedding',
            monthTa: 'மார்ச் - ஏப்ரல்',
            monthEn: 'March - April',
            descTa: 'இறைவனின் தெய்வீகத் திருக்கல்யாண வைபவம் மற்றும் பக்தர்களுக்கு பெருமளவில் வழங்கப்படும் மகா அன்னதானம்.',
            descEn: 'Divine marriage ceremony celebrated with elaborate traditional Vedic rituals and mass community feasts.',
        },
        {
            nameTa: 'சாரதா நவராத்திரி விழா',
            nameEn: 'Navaratri Cultural Nights',
            monthTa: 'செப்டம்பர் - அக்டோபர்',
            monthEn: 'September - October',
            descTa: 'தேவி பராசக்தியை போற்றும் ஒன்பது நாட்கள் சங்கீத, நடன மற்றும் திருமுறை வழிபாடுகள்.',
            descEn: 'Nine nights dedicated to Shakti featuring classical music performances, dance, and special pujas.',
        },
    ];

    return (
        <Layout>
            {/* Hero Banner */}
            <div className="relative h-[50vh] min-h-[360px] overflow-hidden">
                <img
                    src={heroImg}
                    alt={language === 'ta' ? 'தெய்வீக பாரம்பரியம்' : 'Spiritual Legacy'}
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-cosmic/85 to-cosmic/70" />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 pt-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <p className="font-sanskrit text-gold/80 text-xs md:text-sm tracking-[0.4em] uppercase mb-3">
                            {language === 'ta' ? 'மண்ணித்தலை சிவன் கோவில்' : 'Manniththalai Sivan Kovil'}
                        </p>
                        <h1 className="font-sacred text-4xl md:text-6xl font-bold text-cosmic-foreground mb-4 drop-shadow-md">
                            {language === 'ta' ? 'தெய்வீக பாரம்பரியம்' : 'Spiritual & Cultural Legacy'}
                        </h1>
                        <p className="font-body text-cosmic-foreground/70 text-sm md:text-base max-w-xl mx-auto">
                            {language === 'ta'
                                ? 'பண்டைய சடங்குகள், வழிபாட்டு முறைகள் மற்றும் திருவிழாக்கள்'
                                : 'Living Shaivite Traditions, Daily Sacred Rituals & Annual Festivals'}
                        </p>
                        <div className="w-20 h-0.5 bg-gold/60 mx-auto rounded-full mt-4" />
                    </motion.div>
                </div>
            </div>

            {/* Content Container */}
            <div className="relative bg-background text-foreground py-16 md:py-24">
                <div className="container mx-auto px-6 max-w-6xl">

                    {/* Section 1: Overview & Spiritual Traditions */}
                    <div className="grid lg:grid-cols-2 gap-12 items-center mb-16 md:mb-24">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <span className="font-sanskrit text-gold text-xs tracking-[0.4em] uppercase">
                                {language === 'ta' ? 'சைவ சமய மரபு' : 'Shaiva Traditions'}
                            </span>
                            <h2 className="font-sacred text-2xl sm:text-3xl md:text-4xl font-bold mt-2 mb-4 md:mb-6">
                                {language === 'ta'
                                    ? 'கடற்கரைச் சூழலில் வாழும் ஆன்மீக பாரம்பரியம்'
                                    : 'A Living Heritage on the Northern Shores'}
                            </h2>
                            <div className="space-y-4 font-body text-muted-foreground leading-relaxed text-sm md:text-base">
                                {language === 'ta' ? (
                                    <>
                                        <p>
                                            மண்ணித்தலை சிவன் கோவில் என்பது வெறும் வழிபாட்டுத் தலம் மட்டுமல்ல; அது பூநகரி மணல் பாதையில் நூற்றாண்டுகளாக தொடரும் சைவ கலாச்சாரத்தின் பிறப்பிடமாகும்.
                                        </p>
                                        <p>
                                            தினசரி முக்கால பூஜைகள், கடலோரக் காற்றின் அமைதியில் ஒலிக்கும் தேவாரம், மற்றும் பக்தர்களின் அர்ப்பணிப்பு உணர்வு இக்கோவிலை ஒரு புனிதமான ஆன்மீக மையமாக மாற்றுகிறது.
                                        </p>
                                    </>
                                ) : (
                                    <>
                                        <p>
                                            Manniththalai Sivan Kovil is more than a place of worship; it is the spiritual heartbeat of the Pooneryn coastal peninsula, preserving centuries of authentic Shaivite traditions.
                                        </p>
                                        <p>
                                            From dawn hymns resonating over the sea breezes to four-stage daily pujas and grand coastal chariot processions, the Kovil maintains an unbroken connection between ancient rituals and modern devotion.
                                        </p>
                                    </>
                                )}
                            </div>
                        </motion.div>

                        <div className="w-full h-[280px] sm:h-[360px] md:h-[400px] rounded-2xl overflow-hidden relative shadow-xl border border-gold/20">
                            <ParallaxImage
                                src={poojaImg}
                                alt="Pooja ceremony at Manniththalai Kovil"
                                speed={0.3}
                                className="w-full h-full"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-cosmic/80 via-transparent to-transparent" />
                            <div className="absolute bottom-4 left-4 right-4 text-cosmic-foreground text-xs font-sanskrit">
                                {language === 'ta' ? 'சுவாமிஜியுடன் புனித பூஜை சடங்கு' : 'Sacred Worship & Blessing Ceremony with Swamiji'}
                            </div>
                        </div>
                    </div>

                    <SacredDivider variant="lotus" className="mb-16 md:mb-24" />

                    {/* Section 2: Daily Poojas & Timings Timeline */}
                    <div className="mb-16 md:mb-24">
                        <div className="text-center mb-12 md:mb-16">
                            <span className="font-sanskrit text-gold text-xs tracking-[0.4em] uppercase">
                                {language === 'ta' ? 'நித்திய வழிபாடுகள்' : 'Daily Ritual Schedule'}
                            </span>
                            <h2 className="font-sacred text-3xl sm:text-4xl md:text-5xl font-bold mt-2 mb-4">
                                {language === 'ta' ? 'தினசரி முக்கால பூஜைகள்' : 'Daily Nithya Poojas & Aarti'}
                            </h2>
                            <p className="font-body text-muted-foreground max-w-2xl mx-auto text-sm">
                                {language === 'ta'
                                    ? 'தினமும் குறித்த நேரங்களில் சிவபெருமானுக்கு நடைபெறும் புனித அபிஷேகங்கள் மற்றும் ஆராதனைகள்.'
                                    : 'Experience sacred tranquility during our daily morning, noon, and evening worship hours.'}
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {poojas.map((pooja, index) => {
                                const IconComp = pooja.icon;
                                return (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.5, delay: index * 0.1 }}
                                        className="bg-card/40 backdrop-blur-md border border-gold/15 p-5 sm:p-6 rounded-xl hover:border-gold/40 transition-all flex gap-4 sm:gap-5 items-start"
                                    >
                                        <div className="p-2.5 sm:p-3 rounded-xl bg-gold/10 text-gold shrink-0 mt-1">
                                            <IconComp className="w-5 h-5 sm:w-6 sm:h-6" />
                                        </div>
                                        <div>
                                            <div className="inline-block px-2.5 py-0.5 rounded-md bg-gold/10 text-gold text-xs font-sanskrit tracking-wider mb-2 font-bold">
                                                {pooja.time}
                                            </div>
                                            <h3 className="font-sacred text-lg sm:text-xl font-bold mb-2">
                                                {language === 'ta' ? pooja.nameTa : pooja.nameEn}
                                            </h3>
                                            <p className="font-body text-xs text-muted-foreground leading-relaxed">
                                                {language === 'ta' ? pooja.descTa : pooja.descEn}
                                            </p>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Section 3: Annual Festival Calendar */}
                    <div className="mb-16 md:mb-24 bg-cosmic/90 border border-gold/20 rounded-2xl p-6 sm:p-8 md:p-12 text-cosmic-foreground relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-gold/5 rounded-full blur-3xl pointer-events-none" />

                        <div className="text-center mb-8 md:mb-12 relative z-10">
                            <span className="font-sanskrit text-gold text-xs tracking-[0.4em] uppercase">
                                {language === 'ta' ? 'வருடாந்த விழாக்கள்' : 'Annual Sacred Festivals'}
                            </span>
                            <h2 className="font-sacred text-3xl sm:text-4xl md:text-5xl font-bold mt-2 mb-3 text-gold-light">
                                {language === 'ta' ? 'திருவிழாக்கள் & மகோற்சவம்' : 'Festival Calendar'}
                            </h2>
                            <p className="font-body text-cosmic-foreground/70 max-w-2xl mx-auto text-sm">
                                {language === 'ta'
                                    ? 'ஆண்டுதோறும் மண்ணித்தலை மண்ணில் கோலாகலமாக நடைபெறும் புண்ணிய விழாக்கள்.'
                                    : 'Join thousands of pilgrims in our annual temple festivals and seaside chariot processions.'}
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
                            {festivals.map((fest, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.4, delay: idx * 0.1 }}
                                    className="bg-black/30 backdrop-blur-md border border-gold/15 p-5 sm:p-6 rounded-xl hover:border-gold/40 transition-colors"
                                >
                                    <div className="flex justify-between items-start mb-3 gap-2">
                                        <h3 className="font-sacred text-base sm:text-lg font-bold text-cosmic-foreground">
                                            {language === 'ta' ? fest.nameTa : fest.nameEn}
                                        </h3>
                                        <span className="text-[10px] font-sanskrit text-gold/80 bg-gold/10 px-2 py-1 rounded shrink-0">
                                            {language === 'ta' ? fest.monthTa : fest.monthEn}
                                        </span>
                                    </div>
                                    <p className="font-body text-xs text-cosmic-foreground/60 leading-relaxed">
                                        {language === 'ta' ? fest.descTa : fest.descEn}
                                    </p>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Section 4: Visit & Timings Summary */}
                    <div className="bg-card/40 border border-gold/15 rounded-2xl p-6 sm:p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 md:gap-8">
                        <div>
                            <div className="flex items-center gap-2 text-gold font-sanskrit text-xs tracking-widest uppercase mb-2">
                                <MapPin className="w-4 h-4" />
                                {language === 'ta' ? 'மண்ணித்தலை, பூநகரி' : 'Manniththalai, Pooneryn'}
                            </div>
                            <h3 className="font-sacred text-xl sm:text-2xl font-bold mb-2">
                                {language === 'ta' ? 'கோவில் தரிசன நேரம் & அமைவிடம்' : 'Darshan Hours & Location'}
                            </h3>
                            <p className="font-body text-xs text-muted-foreground max-w-lg">
                                {language === 'ta'
                                    ? 'காலை 5:00 - 12:00 | மாலை 4:00 - 9:30. பூநகரி மணல் பாதையில் 12 கி.மீ தொலைவில் அமைந்துள்ளது.'
                                    : 'Morning: 5:00 AM – 12:00 PM | Evening: 4:00 PM – 9:30 PM. Located 12km along the Pooneryn coastal road.'}
                            </p>
                        </div>

                        <a
                            href="https://maps.app.goo.gl/vNhYUXVNnJkEreCv9"
                            target="_blank"
                            rel="noreferrer"
                            className="w-full sm:w-auto px-6 py-3 bg-gold text-cosmic font-sanskrit font-bold text-xs rounded-full hover:bg-gold-light transition-colors shrink-0 flex items-center justify-center gap-2 shadow-lg"
                        >
                            <ExternalLink className="w-4 h-4" />
                            {language === 'ta' ? 'கூகுள் வரைபடத்தில் வழி காண்க' : 'Open Google Maps'}
                        </a>
                    </div>

                </div>
            </div>
        </Layout>
    );
};

export default DivineLife;

import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, ExternalLink } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const Footer = () => {
  const { t, language } = useLanguage();

  const footerLinks = [
    { labelKey: 'nav.home', href: '/' },
    { labelKey: 'nav.about', href: '/about' },
    { labelKey: 'nav.gallery', href: '/gallery' },
    { labelKey: 'nav.divineLife', href: '/divine-life' },
    { labelKey: 'nav.blog', href: '/blog' },
  ];

  return (
    <footer className="relative bg-cosmic overflow-hidden border-t border-gold/10">
      <div className="absolute inset-0 bg-lotus-pattern opacity-5" />

      <div className="container mx-auto px-6 max-w-7xl relative">

        {/* Map Strip — full width above main content */}
        <div className="w-full -mx-0 border-b border-gold/10">
          <div className="relative w-full h-48 sm:h-56 md:h-72 group overflow-hidden">
            <iframe
              title="Manniththalai Sivan Kovil Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3961.5!2d80.0944532!3d9.589623!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zOcKwMzUnMjIuNiJOIDgwwrAwNSc0MC4wIkU!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{
                border: 0,
                filter: 'grayscale(40%) contrast(90%) opacity(0.85)',
              }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full transition-all duration-700 group-hover:filter-none"
            />
            {/* Gradient overlays for premium fade-in effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-cosmic/60 via-transparent to-cosmic/60 pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-b from-cosmic/40 via-transparent to-cosmic/80 pointer-events-none" />

            {/* Floating label */}
            <div className="absolute bottom-3 sm:bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-cosmic/85 backdrop-blur-md border border-gold/20 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full pointer-events-none max-w-[90%] truncate">
              <MapPin className="w-3.5 h-3.5 text-gold shrink-0" />
              <span className="font-sanskrit text-[11px] sm:text-xs text-cosmic-foreground/80 tracking-widest whitespace-nowrap truncate">
                {language === 'ta' ? 'மண்ணித்தலை சிவன் கோவில்' : 'Manniththalai Sivan Kovil'}
              </span>
            </div>

            {/* Get Directions button */}
            <a
              href="https://maps.app.goo.gl/vNhYUXVNnJkEreCv9"
              target="_blank"
              rel="noreferrer"
              className="absolute top-3 sm:top-4 right-3 sm:right-4 flex items-center gap-1.5 bg-gold text-cosmic font-sanskrit text-[11px] sm:text-xs font-bold px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full hover:bg-gold-light transition-colors shadow-lg"
            >
              <ExternalLink className="w-3 h-3" />
              {language === 'ta' ? 'வழி காண்க' : 'Get Directions'}
            </a>
          </div>
        </div>

        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 md:gap-12 py-10 md:py-16 border-b border-gold/10">
          {/* Brand */}
          <div className="sm:col-span-2 md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-3xl text-gold font-sanskrit">ॐ</span>
              <div>
                <p className="font-sacred text-base md:text-lg font-bold text-cosmic-foreground">
                  {t('hero.title')}
                </p>
                <p className="font-sanskrit text-[10px] md:text-xs text-gold/60 tracking-widest mt-1">
                  {t('hero.subtitle')}
                </p>
              </div>
            </div>
            <p className="text-cosmic-foreground/50 text-sm leading-relaxed">
              {language === 'ta'
                ? 'பூநகரி, கிளிநொச்சி மாவட்டத்தில் அமைந்துள்ள புனித சிவன் ஆலயம்.'
                : 'A sacred abode of Lord Shiva in Manniththalai, Poonakary, Kilinochchi District.'}
            </p>
            <p className="font-sacred italic text-gold/40 text-sm mt-4">
              "ஓம் நமசிவாய" — Om Namah Shivaya
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-sacred text-cosmic-foreground text-sm font-bold uppercase tracking-widest mb-5 text-gold/80">
              {language === 'ta' ? 'விரைவு இணைப்புகள்' : 'Quick Links'}
            </h4>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-cosmic-foreground/50 hover:text-gold text-sm transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-gold/30 group-hover:bg-gold transition-colors" />
                    {t(link.labelKey)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-sacred text-sm font-bold uppercase tracking-widest mb-5 text-gold/80">
              {language === 'ta' ? 'தொடர்பு & நேரம்' : 'Contact & Hours'}
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-cosmic-foreground/50">
                <MapPin className="w-4 h-4 text-gold/50 mt-0.5 shrink-0" />
                <span>
                  {language === 'ta'
                    ? 'மண்ணித்தலை, பூநகரி, கிளிநொச்சி'
                    : 'Manniththalai, Poonakary, Kilinochchi'}
                </span>
              </li>
              <li className="flex items-center gap-3 text-sm text-cosmic-foreground/50">
                <Phone className="w-4 h-4 text-gold/50 shrink-0" />
                <span>+94 21 234 5678</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-cosmic-foreground/50">
                <Mail className="w-4 h-4 text-gold/50 shrink-0" />
                <span>info@srishivaalayam.lk</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-cosmic-foreground/50">
                <Clock className="w-4 h-4 text-gold/50 mt-0.5 shrink-0" />
                <div>
                  <p>{language === 'ta' ? 'காலை: 5:00 – 12:00' : 'Morning: 5:00 AM – 12:00 PM'}</p>
                  <p>{language === 'ta' ? 'மாலை: 4:00 – 9:30' : 'Evening: 4:00 PM – 9:30 PM'}</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="py-6 flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-4">
          <p className="text-cosmic-foreground/30 text-xs">
            © {new Date().getFullYear()} {t('hero.title')}. {language === 'ta' ? 'அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.' : 'All rights reserved.'}
          </p>
          <div className="flex flex-wrap justify-center items-center gap-3 sm:gap-4">
            {footerLinks.map((link) => (
              <Link key={link.labelKey} to={link.href} className="text-cosmic-foreground/30 hover:text-gold/60 text-xs transition-colors">
                {t(link.labelKey)}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

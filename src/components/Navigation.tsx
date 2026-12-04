import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import MagneticButton from './premium/MagneticButton';
import { useLanguage } from '@/contexts/LanguageContext';

const navLinks = [
  { name: 'Home', translationKey: 'nav.home', href: '/' },
  { name: 'About', translationKey: 'nav.about', href: '/about' },
  { name: 'Gallery', translationKey: 'nav.gallery', href: '/gallery' },
  { name: 'Divine Life', translationKey: 'nav.divineLife', href: '/divine-life' },
  { name: 'Blog', translationKey: 'nav.blog', href: '/blog' },
];

const Navigation = () => {
  const { t, language, setLanguage } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 80);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const isDark = isHome && !isScrolled;

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isDark
          ? 'bg-transparent'
          : 'bg-background/95 backdrop-blur-md border-b border-gold/10 shadow-md shadow-gold/5'
          }`}
      >
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 sm:gap-3 group max-w-[60%] sm:max-w-none">
              <span className="text-xl sm:text-2xl text-gold font-sanskrit transition-transform group-hover:scale-110 shrink-0">ॐ</span>
              <div className="flex flex-col leading-tight min-w-0">
                <span className={`font-sacred text-xs sm:text-base font-bold transition-colors truncate ${isDark ? 'text-cosmic-foreground' : 'text-foreground'}`}>
                  {t('hero.title')}
                </span>
                <span className={`font-sanskrit text-[9px] sm:text-[10px] tracking-[0.15em] sm:tracking-[0.2em] transition-colors truncate ${isDark ? 'text-gold/60' : 'text-gold/70'}`}>
                  {t('hero.location')}
                </span>
              </div>
            </Link>

            {/* Desktop Navigation & Language Toggle */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.href;
                return (
                  <MagneticButton key={link.name} strength={20}>
                    <Link
                      to={link.href}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 relative ${isActive
                        ? 'text-gold'
                        : isDark
                          ? 'text-cosmic-foreground/80 hover:text-gold'
                          : 'text-muted-foreground hover:text-gold hover:bg-gold/5'
                        }`}
                    >
                      {t(link.translationKey)}
                      {isActive && (
                        <motion.div
                          layoutId="nav-underline"
                          className="absolute bottom-0 left-2 right-2 h-0.5 bg-gold rounded-full"
                        />
                      )}
                    </Link>
                  </MagneticButton>
                );
              })}

              <div className="ml-4 border-l border-gold/20 pl-4">
                <button
                  onClick={() => setLanguage(language === 'en' ? 'ta' : 'en')}
                  className={`px-3 py-1 text-xs font-sanskrit font-bold rounded-full transition-all border ${isDark ? 'border-gold/30 text-gold hover:bg-gold/10' : 'border-gold text-gold hover:bg-gold/10 hover:shadow-glow'}`}
                  aria-label="Toggle Language"
                >
                  {language === 'en' ? 'தமிழ்' : 'EN'}
                </button>
              </div>
            </div>

            {/* Mobile Menu Button & Language Toggle */}
            <div className="flex md:hidden items-center gap-4">
              <button
                onClick={() => setLanguage(language === 'en' ? 'ta' : 'en')}
                className={`px-3 py-1 text-xs font-sanskrit font-bold rounded-full transition-all border ${isDark ? 'border-gold/30 text-gold hover:bg-gold/10' : 'border-gold text-gold hover:bg-gold/10 hover:shadow-glow'}`}
                aria-label="Toggle Language"
              >
                {language === 'en' ? 'தமிழ்' : 'EN'}
              </button>
              <button
                onClick={() => setIsMobileMenuOpen(true)}
                aria-label="Open menu"
                className={`md:hidden p-2 rounded-lg transition-colors ${isDark
                  ? 'text-cosmic-foreground hover:bg-cosmic-foreground/10'
                  : 'text-foreground hover:bg-muted'
                  }`}
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[90] bg-cosmic/90 backdrop-blur-sm md:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 z-[90] w-72 bg-background shadow-2xl md:hidden flex flex-col"
            >
              <div className="flex items-center justify-between px-6 py-5 border-b border-gold/10">
                <div className="flex items-center gap-2">
                  <span className="text-2xl text-gold font-sanskrit">ॐ</span>
                  <span className="font-sacred text-sm font-bold">{t('hero.title')}</span>
                </div>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 rounded-lg text-muted-foreground hover:bg-muted"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="flex-1 overflow-y-auto px-4 py-6 space-y-1">
                {navLinks.map((link, index) => {
                  const isActive = location.pathname === link.href;
                  return (
                    <motion.div
                      key={link.name}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <Link
                        to={link.href}
                        className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${isActive
                          ? 'bg-gold/10 text-gold border border-gold/20'
                          : 'text-foreground hover:bg-gold/5 hover:text-gold'
                          }`}
                      >
                        {t(link.translationKey)}
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>

              <div className="px-6 py-4 border-t border-gold/10 text-center">
                <p className="font-sanskrit text-xs text-muted-foreground">ஓம் நமசிவாய 🙏</p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navigation;

import { Link, useLocation } from 'react-router-dom';
import { Home, Info, Sparkles, Image, BookOpen } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { motion } from 'framer-motion';

const navItems = [
  {
    href: '/',
    icon: Home,
    labelEn: 'Home',
    labelTa: 'முகப்பு',
  },
  {
    href: '/about',
    icon: Info,
    labelEn: 'About',
    labelTa: 'வரலாறு',
  },
  {
    href: '/divine-life',
    icon: Sparkles,
    labelEn: 'Legacy',
    labelTa: 'பாரம்பரியம்',
  },
  {
    href: '/gallery',
    icon: Image,
    labelEn: 'Gallery',
    labelTa: 'படங்கள்',
  },
  {
    href: '/blog',
    icon: BookOpen,
    labelEn: 'Blog',
    labelTa: 'செய்திகள்',
  },
];

const MobileBottomNav = () => {
  const { language } = useLanguage();
  const location = useLocation();

  return (
    <nav
      className="md:hidden fixed bottom-0 left-0 right-0 z-50"
      style={{
        background: 'hsl(var(--background))',
        borderTop: '1px solid rgba(212,175,55,0.2)',
        boxShadow: '0 -2px 20px rgba(0,0,0,0.5)',
      }}
    >
      <div
        className="flex items-center justify-around px-1 pt-2"
        style={{ paddingBottom: 'max(12px, env(safe-area-inset-bottom, 12px))' }}
      >
        {navItems.map((item) => {
          const isActive = location.pathname === item.href;
          const IconComp = item.icon;
          const label = language === 'ta' ? item.labelTa : item.labelEn;

          return (
            <Link
              key={item.href}
              to={item.href}
              className="flex flex-col items-center justify-center flex-1 gap-1 min-w-0 touch-manipulation"
              style={{ WebkitTapHighlightColor: 'transparent' }}
            >
              {/* Icon */}
              <div className="relative flex items-center justify-center w-8 h-8">
                {isActive && (
                  <motion.div
                    layoutId="nav-active-bg"
                    className="absolute inset-0 rounded-full"
                    style={{ background: 'rgba(212,175,55,0.15)' }}
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <IconComp
                  className="w-5 h-5 relative z-10 transition-colors duration-200"
                  style={{ color: isActive ? 'hsl(43,74%,49%)' : 'hsl(var(--muted-foreground))' }}
                  strokeWidth={isActive ? 2.2 : 1.8}
                />
              </div>

              {/* Label */}
              <span
                className="text-center leading-none font-medium transition-colors duration-200"
                style={{
                  fontSize: language === 'ta' ? '9px' : '10px',
                  color: isActive ? 'hsl(43,74%,49%)' : 'hsl(var(--muted-foreground))',
                  fontFamily: language === 'ta' ? 'inherit' : 'inherit',
                  maxWidth: '100%',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                  display: 'block',
                  width: '100%',
                  textAlign: 'center',
                }}
              >
                {label}
              </span>

              {/* Active dot */}
              {isActive && (
                <motion.div
                  layoutId="nav-active-dot"
                  className="w-1 h-1 rounded-full"
                  style={{ background: 'hsl(43,74%,49%)' }}
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
};

export default MobileBottomNav;

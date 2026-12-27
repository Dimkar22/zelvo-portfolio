import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, Globe } from 'lucide-react';
import { contacts } from '../data/contacts';
import { useLanguage } from '../context/LanguageContext';

export const Navbar = () => {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const { lang, toggleLang, t } = useLanguage();

  const links = [
    { name: t.nav.home, path: '/' },
    { name: t.nav.about, path: '/about' },
    { name: t.nav.works, path: '/works' },
    { name: t.nav.pricing, path: '/pricing' },
    { name: t.nav.contact, path: '/contact' },
  ];

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };

    const handleResize = () => {
      if (window.innerWidth >= 768) setIsOpen(false);
    };

    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      window.addEventListener('resize', handleResize);
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [isOpen]);
  return (
    <motion.nav
      aria-label="Основная навигация"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50 px-6 py-4 backdrop-blur-xl bg-zelvo-dark/80 border-b border-white/5"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link
          to="/"
          aria-label="ZELVO — на главную"
          className="text-2xl font-black tracking-tighter group relative z-50 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zelvo-green"
        >
          ZELVO<span className="text-zelvo-green group-hover:animate-pulse">™</span>
        </Link>

        <div className="hidden md:flex items-center gap-7">
          {links.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                aria-current={isActive ? 'page' : undefined}
                className={`relative text-sm font-medium tracking-wide rounded-md px-1 py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zelvo-green transition-colors ${
                  isActive ? 'text-zelvo-green' : 'text-gray-400 hover:text-white'
                }`}
              >
                {link.name}
                {isActive && (
                  <motion.div
                    layoutId="nav-underline"
                    className="absolute -bottom-1.5 left-0 right-0 h-0.5 bg-zelvo-green rounded-full shadow-[0_0_10px_#39FF8B]"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}

          <button
            type="button"
            onClick={toggleLang}
            aria-label="Сменить язык интерфейса"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-bold text-gray-300 hover:border-zelvo-green/50 hover:text-zelvo-green transition-colors cursor-pointer"
          >
            <Globe size={13} className="text-zelvo-green" />
            <span>{lang.toUpperCase()}</span>
          </button>
        </div>

        <div className="flex md:hidden items-center gap-2 relative z-50">
          <button
            type="button"
            onClick={toggleLang}
            aria-label="Сменить язык интерфейса"
            className="px-2.5 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-bold text-zelvo-green cursor-pointer"
          >
            {lang.toUpperCase()}
          </button>

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            className="p-2.5 -mr-2 rounded-xl bg-white/5 border border-white/10 text-white hover:border-zelvo-green/50 hover:text-zelvo-green transition-colors cursor-pointer"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: '100dvh' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="md:hidden fixed inset-0 top-0 left-0 right-0 bg-zelvo-dark/95 backdrop-blur-2xl z-40 flex flex-col justify-between px-6 pt-28 pb-10 overflow-y-auto"
          >
            <div className="flex flex-col space-y-2">
              {links.map((link, index) => {
                const isActive = location.pathname === link.path;
                return (
                  <motion.div
                    key={link.path}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * index }}
                  >
                    <Link
                      to={link.path}
                      aria-current={isActive ? 'page' : undefined}
                      onClick={() => setIsOpen(false)}
                      className={`flex items-center justify-between py-4 px-4 rounded-2xl text-2xl font-bold tracking-tight transition-all ${
                        isActive
                          ? 'bg-zelvo-green/10 text-zelvo-green border border-zelvo-green/30'
                          : 'text-gray-300 hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      <span>{link.name}</span>
                      <ArrowUpRight size={20} className={isActive ? 'text-zelvo-green' : 'text-gray-600'} />
                    </Link>
                  </motion.div>
                );
              })}
            </div>

            <div className="pt-6 border-t border-white/10 flex items-center justify-between">
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-zelvo-green/10 border border-zelvo-green/30 text-zelvo-green text-xs font-medium">
                <span className="w-2 h-2 rounded-full bg-zelvo-green animate-pulse" />
                {t.nav.status}
              </span>
              <a
                href={contacts.telegram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-gray-400 hover:text-zelvo-green transition-colors"
              >
                {contacts.telegram.handle}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

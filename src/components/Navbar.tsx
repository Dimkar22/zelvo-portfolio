import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const links = [
  { name: 'Главная', path: '/' },
  { name: 'О себе', path: '/about' },
  { name: 'Работы', path: '/works' },
  { name: 'Прайс', path: '/pricing' },
  { name: 'Контакты', path: '/contact' },
];

export const Navbar = () => {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  // Закрываем мобильное меню при смене страницы
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  // Блокируем скролл фона и добавляем закрытие по Escape при открытом меню
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };

    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 px-6 py-4 backdrop-blur-xl bg-zelvo-dark/80 border-b border-white/5"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Логотип */}
        <Link to="/" className="text-2xl font-black tracking-tighter group relative z-50">
          ZELVO<span className="text-zelvo-green group-hover:animate-pulse">™</span>
        </Link>

        {/* Десктопное меню (ПК и планшеты) */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link 
                key={link.path} 
                to={link.path}
                className={`relative text-sm font-medium tracking-wide transition-colors ${
                  isActive ? 'text-zelvo-green' : 'text-gray-400 hover:text-white'
                }`}
              >
                {link.name}
                {isActive && (
                  <motion.div
                    layoutId="nav-underline"
                    className="absolute -bottom-1.5 left-0 right-0 h-0.5 bg-zelvo-green rounded-full shadow-[0_0_10px_#39FF8B]"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </div>

        {/* Кнопка бургер-меню для смартфонов */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? 'Закрыть меню' : 'Открыть меню'}
          aria-expanded={isOpen}
          className="md:hidden relative z-50 p-2.5 -mr-2 rounded-xl bg-white/5 border border-white/10 text-white hover:border-zelvo-green/50 hover:text-zelvo-green transition-colors cursor-pointer"
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Выезжающая панель мобильного меню */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: '100dvh' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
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
                      onClick={() => setIsOpen(false)}
                      className={`flex items-center justify-between py-4 px-4 rounded-2xl text-2xl font-bold tracking-tight transition-all ${
                        isActive
                          ? 'bg-zelvo-green/10 text-zelvo-green border border-zelvo-green/30'
                          : 'text-gray-300 hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      <span>{link.name}</span>
                      <ArrowUpRight
                        size={20}
                        className={isActive ? 'text-zelvo-green' : 'text-gray-600'}
                      />
                    </Link>
                  </motion.div>
                );
              })}
            </div>

            {/* Нижний блок в мобильном меню */}
            <div className="pt-6 border-t border-white/10 flex items-center justify-between">
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-zelvo-green/10 border border-zelvo-green/30 text-zelvo-green text-xs font-medium">
                <span className="w-2 h-2 rounded-full bg-zelvo-green animate-pulse" />
                Открыт к заказам
              </span>
              <a
                href="https://t.me"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-gray-400 hover:text-zelvo-green transition-colors"
              >
                @Dimkar22
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

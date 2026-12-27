import { Link } from 'react-router-dom';
import { Send, MessageSquare, Mail, ArrowUpRight } from 'lucide-react';
import { contacts } from '../data/contacts';

const navLinks = [
  { name: 'Главная', path: '/' },
  { name: 'О себе', path: '/about' },
  { name: 'Работы', path: '/works' },
  { name: 'Прайс', path: '/pricing' },
  { name: 'Контакты', path: '/contact' },
];

export const Footer = () => {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-zelvo-dark/90 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-white/10">
          {/* Бренд и статус */}
          <div>
            <Link
              to="/"
              className="inline-block text-2xl font-black tracking-tighter mb-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zelvo-green rounded-lg"
            >
              ZELVO<span className="text-zelvo-green">™</span>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed max-w-xs mb-4">
              Графический и UI/UX-дизайн: айдентика, дизайн-системы, интерфейсы и инфографика.
            </p>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zelvo-green/10 border border-zelvo-green/30 text-zelvo-green text-xs font-medium">
              <span className="w-2 h-2 rounded-full bg-zelvo-green animate-pulse" />
              Открыт к заказам
            </span>
          </div>

          {/* Навигация по сайту */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">
              Разделы сайта
            </h3>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-gray-300 hover:text-zelvo-green transition-colors rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zelvo-green"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          {/* Прямые контакты */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">
              Связаться напрямую
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={contacts.telegram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-gray-300 hover:text-zelvo-green transition-colors"
                >
                  <Send size={15} className="text-zelvo-green" />
                  <span>Telegram: {contacts.telegram.handle}</span>
                  <ArrowUpRight size={14} className="opacity-60" />
                </a>
              </li>
              <li>
                <a
                  href={contacts.telegramChannel.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-gray-300 hover:text-zelvo-green transition-colors"
                >
                  <Send size={15} className="text-zelvo-green" />
                  <span>Канал: {contacts.telegramChannel.handle}</span>
                  <ArrowUpRight size={14} className="opacity-60" />
                </a>
              </li>
              <li>
                <a
                  href={contacts.whatsapp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-gray-300 hover:text-zelvo-green transition-colors"
                >
                  <MessageSquare size={15} className="text-zelvo-green" />
                  <span>WhatsApp: {contacts.whatsapp.label}</span>
                </a>
              </li>
              <li>
                <a
                  href={contacts.email.url}
                  className="inline-flex items-center gap-2 text-gray-300 hover:text-zelvo-green transition-colors"
                >
                  <Mail size={15} className="text-zelvo-green" />
                  <span>{contacts.email.handle}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Нижняя строка */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} ZELVO™. Все права защищены.</p>
          <div className="flex flex-wrap items-center gap-4">
            <Link to="/privacy" className="hover:text-zelvo-green transition-colors">
              Политика конфиденциальности
            </Link>
            <span>·</span>
            <span>Текстовое общение: Telegram / Email</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

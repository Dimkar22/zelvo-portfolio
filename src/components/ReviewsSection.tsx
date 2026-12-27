import { motion } from 'framer-motion';
import { MessageSquareQuote, ArrowUpRight, Send } from 'lucide-react';
import { reviews } from '../data/reviews';
import { contacts } from '../data/contacts';
import { useLanguage } from '../context/LanguageContext';

export const ReviewsSection = () => {
  const { lang, t } = useLanguage();

  return (
    <section className="relative z-10 max-w-7xl mx-auto px-6 py-20 border-t border-white/10">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
        <div>
          <span className="text-zelvo-green text-xs font-bold uppercase tracking-widest block mb-2">
            {t.reviews.label}
          </span>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight">
            {t.reviews.titleStart} <span className="text-zelvo-green">{t.reviews.titleAccent}</span>
          </h2>
        </div>

        <a
          href={contacts.telegramChannel.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-gray-300 hover:text-zelvo-green transition-colors"
        >
          {t.reviews.channelCta} {contacts.telegramChannel.handle} <ArrowUpRight size={16} />
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {reviews.map((review) => (
          <motion.article
            key={review.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-6 md:p-8 rounded-2xl bg-white/[0.03] border border-white/10 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-3 mb-5">
                <span className="inline-flex items-center gap-2 text-zelvo-green text-xs font-bold uppercase tracking-wider">
                  <MessageSquareQuote size={18} />
                  {lang === 'en' ? 'ZELVO™ Portfolio Website' : review.project}
                </span>
                <span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-zelvo-green/10 text-zelvo-green border border-zelvo-green/20">
                  {lang === 'en' ? 'Expert Review' : review.badge}
                </span>
              </div>
              <p className="text-gray-200 text-base md:text-lg leading-relaxed mb-6">
                {lang === 'en'
                  ? '“Looks really great — thoughtful modular grid, high-contrast typography, and clean case presentation. Shows a systematic approach to UI and details.”'
                  : review.text}
              </p>
            </div>

            <div className="pt-4 border-t border-white/10">
              <p className="text-sm font-bold text-white">
                {lang === 'en' ? 'Design Program Curator' : review.author}
              </p>
              <p className="text-xs text-gray-400">
                {lang === 'en' ? 'Graphic Design Lecturer' : review.role}
              </p>
            </div>
          </motion.article>
        ))}

        <div className="p-6 md:p-8 rounded-2xl bg-zelvo-green/[0.04] border border-zelvo-green/25 flex flex-col justify-between">
          <div>
            <span className="inline-block px-2.5 py-1 rounded-full text-[11px] font-semibold bg-zelvo-green/15 text-zelvo-green mb-4">
              {t.reviews.inviteBadge}
            </span>
            <h3 className="text-xl md:text-2xl font-bold text-white mb-3">
              {t.reviews.inviteTitle}
            </h3>
            <p className="text-sm md:text-base text-gray-300 leading-relaxed mb-6">
              {t.reviews.inviteDesc}
            </p>
          </div>

          <div>
            <a
              href={contacts.telegram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-zelvo-green text-zelvo-dark text-sm font-bold hover:shadow-[0_0_25px_rgba(57,255,139,0.4)] transition-all"
            >
              {t.reviews.inviteBtn} <Send size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

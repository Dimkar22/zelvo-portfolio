import { motion } from 'framer-motion';
import { ZLogo } from '../components/ZLogo';
import { Layers, GraduationCap, Ear, ArrowUpRight, Sparkles } from 'lucide-react';
import { contacts } from '../data/contacts';
import { useLanguage } from '../context/LanguageContext';

export const About = () => {
  const { lang, t } = useLanguage();

  const skills =
    lang === 'en'
      ? ['Figma', 'Pixso', 'Android Studio', 'Brand Identity', 'Typography', 'UI/UX Design', 'Infographics']
      : ['Figma', 'Pixso', 'Android Studio', 'Бренд-айдентика', 'Типографика', 'UI/UX Дизайн', 'Инфографика'];

  const profiles = [
    { name: contacts.telegram.label, url: contacts.telegram.url },
    { name: lang === 'en' ? 'Telegram Channel' : contacts.telegramChannel.label, url: contacts.telegramChannel.url },
    { name: contacts.whatsapp.label, url: contacts.whatsapp.url },
    { name: contacts.email.label, url: contacts.email.url },
  ];

  return (
    <section className="min-h-screen px-6 py-32 max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-6 mb-14"
      >
        <ZLogo variant="outline" className="w-16 h-16 md:w-20 md:h-20" />
        <h1 className="text-5xl md:text-7xl font-black tracking-tight">
          {t.about.title} <span className="text-zelvo-green">.</span>
        </h1>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="mb-16 p-6 md:p-8 rounded-3xl bg-gradient-to-br from-zelvo-gray/80 via-zelvo-dark to-zelvo-dark border border-white/10 flex flex-col sm:flex-row items-center gap-6 md:gap-8"
      >
        <div className="relative w-28 h-28 md:w-32 md:h-32 shrink-0 rounded-2xl bg-zelvo-dark border border-zelvo-green/40 flex items-center justify-center overflow-hidden shadow-[0_0_30px_rgba(57,255,139,0.15)]">
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: 'radial-gradient(circle at 1px 1px, #39FF8B 1px, transparent 0)',
              backgroundSize: '12px 12px',
            }}
          />
          <ZLogo variant="gradient" className="w-16 h-16 md:w-20 md:h-20 relative z-10" />
        </div>

        <div className="text-center sm:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zelvo-green/10 border border-zelvo-green/30 text-zelvo-green text-xs font-semibold mb-3">
            <Sparkles size={13} />
            {t.about.badge}
          </div>
          <h2 className="text-2xl md:text-3xl font-black text-white mb-2">
            {t.about.headline}
          </h2>
          <p className="text-sm md:text-base text-gray-400 max-w-2xl">
            {t.about.location}
          </p>
        </div>
      </motion.div>
      <div className="grid md:grid-cols-2 gap-12 mb-20">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-6"
        >
          <p className="text-xl text-gray-300 leading-relaxed">{t.about.bio}</p>

          <div className="p-6 rounded-xl bg-zelvo-gray/50 border border-white/5">
            <div className="flex items-center gap-3 mb-3">
              <Layers className="text-zelvo-green w-5 h-5" />
              <h3 className="font-bold text-lg">{t.about.focusTitle}</h3>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">{t.about.focusDesc}</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="space-y-8"
        >
          <div className="flex items-start gap-4">
            <GraduationCap className="text-zelvo-green w-6 h-6 mt-1 shrink-0" />
            <div>
              <h4 className="font-bold text-white">{t.about.eduTitle}</h4>
              <p className="text-gray-400 text-sm">{t.about.eduSub}</p>
              <p className="text-gray-500 text-xs mt-1">{t.about.eduDesc}</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <Ear className="text-zelvo-green w-6 h-6 mt-1 shrink-0" />
            <div>
              <h4 className="font-bold text-white">{t.about.workTitle}</h4>
              <p className="text-gray-400 text-sm leading-relaxed">{t.about.workDesc}</p>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mb-16"
      >
        <h2 className="text-xl font-bold uppercase tracking-widest text-zelvo-green mb-8">
          {t.about.skillsTitle}
        </h2>
        <div className="flex flex-wrap gap-3">
          {skills.map((skill) => (
            <span
              key={skill}
              className="px-4 py-2 rounded-full border border-white/10 text-sm hover:border-zelvo-green/50 hover:text-zelvo-green transition-colors"
            >
              {skill}
            </span>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <h2 className="text-xl font-bold uppercase tracking-widest text-zelvo-green mb-8">
          {t.about.linksTitle}
        </h2>
        <div className="flex flex-wrap gap-3">
          {profiles.map((profile) => (
            <a
              key={profile.name}
              href={profile.url}
              target={profile.url.startsWith('mailto:') ? undefined : '_blank'}
              rel={profile.url.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/5 border border-white/10 text-sm text-gray-300 hover:border-zelvo-green/50 hover:text-zelvo-green transition-all"
            >
              <span>{profile.name}</span>
              <ArrowUpRight size={16} />
            </a>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

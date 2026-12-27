import { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Mail, Phone, Check, Copy } from 'lucide-react';
import { contacts } from '../data/contacts';
import { useLanguage } from '../context/LanguageContext';

export const Contact = () => {
  const { lang, t } = useLanguage();
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const handleCopy = (e: React.MouseEvent, text: string, field: 'email' | 'phone') => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <section className="min-h-screen px-6 py-32 max-w-6xl mx-auto flex flex-col justify-center">
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-5xl md:text-7xl font-black mb-8 tracking-tight"
      >
        {t.contact.titleStart} <span className="text-zelvo-green">{t.contact.titleAccent}</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-xl text-gray-400 mb-16 max-w-2xl"
      >
        {t.contact.subtitle}
      </motion.p>

      <div className="grid md:grid-cols-3 gap-6">
        <motion.a
          href={contacts.telegram.url}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="group p-7 rounded-2xl bg-white/5 border border-white/10 hover:border-zelvo-green/50 transition-all flex flex-col justify-between gap-6"
        >
          <div className="p-3.5 w-fit rounded-xl bg-zelvo-green/10 text-zelvo-green group-hover:bg-zelvo-green group-hover:text-zelvo-dark transition-colors">
            <MessageCircle size={28} />
          </div>
          <div>
            <h3 className="text-2xl font-bold mb-1.5 group-hover:text-zelvo-green transition-colors">
              {contacts.telegram.label}
            </h3>
            <p className="text-gray-300 font-medium">{contacts.telegram.handle}</p>
            <p className="text-sm text-gray-500 mt-2">
              {lang === 'en' ? 'Preferred channel · fastest response' : contacts.telegram.note}
            </p>
          </div>
        </motion.a>
        <motion.a
          href={contacts.whatsapp.url}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="group p-7 rounded-2xl bg-white/5 border border-white/10 hover:border-zelvo-green/50 transition-all flex flex-col justify-between gap-6"
        >
          <div className="flex items-center justify-between">
            <div className="p-3.5 w-fit rounded-xl bg-zelvo-green/10 text-zelvo-green group-hover:bg-zelvo-green group-hover:text-zelvo-dark transition-colors">
              <Phone size={28} />
            </div>
            <button
              type="button"
              onClick={(e) => handleCopy(e, contacts.whatsapp.handle, 'phone')}
              aria-label="Copy phone number"
              className="p-2 rounded-lg bg-white/5 text-gray-400 hover:text-zelvo-green hover:bg-white/10 transition-colors cursor-pointer"
            >
              {copiedField === 'phone' ? <Check size={18} className="text-zelvo-green" /> : <Copy size={18} />}
            </button>
          </div>
          <div>
            <h3 className="text-2xl font-bold mb-1.5 group-hover:text-zelvo-green transition-colors">
              {contacts.whatsapp.label}
            </h3>
            <p className="text-gray-300 font-medium">{contacts.whatsapp.handle}</p>
            <p className="text-sm text-gray-500 mt-2">
              {copiedField === 'phone'
                ? t.contact.copiedPhone
                : lang === 'en'
                  ? 'Text messages & files'
                  : contacts.whatsapp.note}
            </p>
          </div>
        </motion.a>

        <motion.a
          href={contacts.email.url}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="group p-7 rounded-2xl bg-white/5 border border-white/10 hover:border-zelvo-green/50 transition-all flex flex-col justify-between gap-6"
        >
          <div className="flex items-center justify-between">
            <div className="p-3.5 w-fit rounded-xl bg-zelvo-green/10 text-zelvo-green group-hover:bg-zelvo-green group-hover:text-zelvo-dark transition-colors">
              <Mail size={28} />
            </div>
            <button
              type="button"
              onClick={(e) => handleCopy(e, contacts.email.handle, 'email')}
              aria-label="Copy email"
              className="p-2 rounded-lg bg-white/5 text-gray-400 hover:text-zelvo-green hover:bg-white/10 transition-colors cursor-pointer"
            >
              {copiedField === 'email' ? <Check size={18} className="text-zelvo-green" /> : <Copy size={18} />}
            </button>
          </div>
          <div>
            <h3 className="text-2xl font-bold mb-1.5 group-hover:text-zelvo-green transition-colors">
              {contacts.email.label}
            </h3>
            <p className="text-gray-300 font-medium break-all">{contacts.email.handle}</p>
            <p className="text-sm text-gray-500 mt-2">
              {copiedField === 'email'
                ? t.contact.copiedEmail
                : lang === 'en'
                  ? 'For briefs, documents & proposals'
                  : contacts.email.note}
            </p>
          </div>
        </motion.a>
      </div>
    </section>
  );
};

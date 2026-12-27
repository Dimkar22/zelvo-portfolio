import { motion } from 'framer-motion';
import { FileText, Sparkles, SlidersHorizontal, FolderCheck, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

const stepIcons = [FileText, Sparkles, SlidersHorizontal, FolderCheck];

export const ProcessSection = () => {
  const { t } = useLanguage();

  return (
    <section className="relative z-10 max-w-7xl mx-auto px-6 py-20 border-t border-white/10">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-12">
        <div>
          <span className="text-zelvo-green text-xs font-bold uppercase tracking-widest block mb-2">
            {t.process.label}
          </span>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight">
            {t.process.titleStart} <span className="text-zelvo-green">{t.process.titleAccent}</span>
          </h2>
        </div>

        <Link
          to="/pricing"
          className="inline-flex items-center gap-2 text-sm font-semibold text-gray-300 hover:text-zelvo-green transition-colors"
        >
          {t.process.cta} <ArrowRight size={16} />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {t.process.steps.map((step, index) => {
          const Icon = stepIcons[index] || FileText;
          return (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-zelvo-green/40 transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-11 h-11 rounded-xl bg-zelvo-green/10 text-zelvo-green flex items-center justify-center">
                    <Icon size={20} />
                  </div>
                  <span className="text-2xl font-black text-white/15">{step.num}</span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2.5">{step.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed mb-6">{step.desc}</p>
              </div>
              <div className="pt-3.5 border-t border-white/10">
                <span className="text-xs font-medium text-zelvo-green">{step.note}</span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

import { useState, useEffect } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, Share2, Check } from 'lucide-react';
import { projects, type Project } from '../data/projects';
import { OrderModal } from '../components/OrderModal';

const categoryPrices: Record<Project['category'], string> = {
  branding: 'от 8 000 ₽',
  'ui/ux': 'от 15 000 ₽',
  infographic: 'от 1 200 ₽',
};

export const ProjectDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = projects.find((p) => p.slug === slug);

  const [activeSlide, setActiveSlide] = useState(0);
  const [isOrderOpen, setIsOrderOpen] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    setActiveSlide(0);
  }, [slug]);

  if (!project) {
    return <Navigate to="/works" replace />;
  }

  const slides =
    project.gallery && project.gallery.length > 0 ? project.gallery : [project.image];

  const handleCopyUrl = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };
  return (
    <section className="min-h-screen px-6 py-28 max-w-5xl mx-auto">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <Link
          to="/works"
          className="inline-flex items-center gap-2 text-sm font-semibold text-gray-300 hover:text-zelvo-green transition-colors"
        >
          <ArrowLeft size={16} /> Назад ко всем работам
        </Link>

        <button
          type="button"
          onClick={handleCopyUrl}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-medium text-gray-300 hover:border-zelvo-green/50 hover:text-zelvo-green transition-colors cursor-pointer"
        >
          {copiedLink ? <Check size={14} className="text-zelvo-green" /> : <Share2 size={14} />}
          {copiedLink ? 'Ссылка скопирована!' : 'Поделиться ссылкой на кейс'}
        </button>
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span className="text-zelvo-green text-xs uppercase tracking-widest font-bold">
            {project.category}
          </span>
          {project.tag && (
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-white/10 text-gray-300 border border-white/10">
              {project.tag}
            </span>
          )}
        </div>

        <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight mb-4">
          {project.title}
        </h1>
        <p className="text-lg md:text-xl text-gray-300 leading-relaxed mb-8">
          {project.description}
        </p>
      </motion.div>

      <div className="rounded-2xl bg-black/50 border border-white/10 p-4 md:p-6 mb-8">
        <div className="relative flex items-center justify-center">
          <img
            src={slides[activeSlide]}
            alt={`${project.title} — кадр ${activeSlide + 1}`}
            className="w-full max-h-[70vh] object-contain rounded-xl"
          />

          {slides.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => setActiveSlide((p) => (p - 1 + slides.length) % slides.length)}
                aria-label="Предыдущий кадр"
                className="absolute left-3 p-2.5 rounded-full bg-black/75 text-white border border-white/10 hover:bg-zelvo-green hover:text-zelvo-dark transition-colors cursor-pointer"
              >
                <ChevronLeft size={22} />
              </button>
              <button
                type="button"
                onClick={() => setActiveSlide((p) => (p + 1) % slides.length)}
                aria-label="Следующий кадр"
                className="absolute right-3 p-2.5 rounded-full bg-black/75 text-white border border-white/10 hover:bg-zelvo-green hover:text-zelvo-dark transition-colors cursor-pointer"
              >
                <ChevronRight size={22} />
              </button>
            </>
          )}
        </div>
      </div>
      <div className="grid sm:grid-cols-3 gap-4 p-5 rounded-2xl bg-white/[0.03] border border-white/10 mb-8">
        <div>
          <span className="block text-[11px] uppercase tracking-wider text-gray-500 mb-1">
            Роль в проекте
          </span>
          <span className="text-sm font-medium text-white">{project.role}</span>
        </div>
        <div>
          <span className="block text-[11px] uppercase tracking-wider text-gray-500 mb-1">
            Срок реализации
          </span>
          <span className="text-sm font-medium text-zelvo-green">{project.duration}</span>
        </div>
        <div>
          <span className="block text-[11px] uppercase tracking-wider text-gray-500 mb-1">
            Инструменты
          </span>
          <div className="flex flex-wrap gap-1.5 mt-0.5">
            {project.tools.map((tool) => (
              <span
                key={tool}
                className="px-2 py-0.5 rounded-md text-xs bg-white/5 border border-white/10 text-gray-200"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4 mb-10">
        <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10">
          <h2 className="text-xs font-bold uppercase tracking-wider text-zelvo-green mb-2">
            01. Задача
          </h2>
          <p className="text-sm text-gray-300 leading-relaxed">{project.task}</p>
        </div>
        <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10">
          <h2 className="text-xs font-bold uppercase tracking-wider text-zelvo-green mb-2">
            02. Процесс
          </h2>
          <p className="text-sm text-gray-300 leading-relaxed">{project.process}</p>
        </div>
        <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10">
          <h2 className="text-xs font-bold uppercase tracking-wider text-zelvo-green mb-2">
            03. Решение
          </h2>
          <p className="text-sm text-gray-300 leading-relaxed">{project.solution}</p>
        </div>
        <div className="p-5 rounded-2xl bg-zelvo-green/5 border border-zelvo-green/20">
          <h2 className="text-xs font-bold uppercase tracking-wider text-zelvo-green mb-2">
            04. Итог
          </h2>
          <p className="text-sm text-gray-200 leading-relaxed">{project.result}</p>
        </div>
      </div>

      <div className="p-6 rounded-2xl bg-zelvo-green/10 border border-zelvo-green/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <p className="text-lg font-bold text-white">Нужен похожий проект?</p>
          <p className="text-xs text-gray-300">
            Обсудим задачу и зафиксируем сроки ({categoryPrices[project.category]}).
          </p>
        </div>
        <button
          type="button"
          onClick={() => setIsOrderOpen(true)}
          className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-zelvo-green text-zelvo-dark font-bold text-sm inline-flex items-center justify-center gap-2 hover:shadow-[0_0_25px_rgba(57,255,139,0.4)] transition-all cursor-pointer"
        >
          Хочу похожий проект <ArrowRight size={17} />
        </button>
      </div>

      <OrderModal
        isOpen={isOrderOpen}
        onClose={() => setIsOrderOpen(false)}
        packageName={`Похожий проект на «${project.title}»`}
        price={categoryPrices[project.category]}
      />
    </section>
  );
};

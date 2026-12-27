import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { OrderModal } from './OrderModal';
import type { Project } from '../data/projects';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

const categoryPrices: Record<Project['category'], string> = {
  branding: 'от 8 000 ₽',
  'ui/ux': 'от 15 000 ₽',
  infographic: 'от 1 200 ₽',
};

export const ProjectModal = ({ project, onClose }: ProjectModalProps) => {
  const [activeSlide, setActiveSlide] = useState<number>(0);
  const [isOrderOpen, setIsOrderOpen] = useState<boolean>(false);

  const slides = project
    ? project.gallery && project.gallery.length > 0
      ? project.gallery
      : [project.image]
    : [];

  useEffect(() => {
    setActiveSlide(0);
    setIsOrderOpen(false);
  }, [project]);

  useEffect(() => {
    if (!project) return;

    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isOrderOpen) onClose();
      if (slides.length > 1 && !isOrderOpen) {
        if (e.key === 'ArrowRight') {
          setActiveSlide((prev) => (prev + 1) % slides.length);
        }
        if (e.key === 'ArrowLeft') {
          setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, slides.length, onClose, isOrderOpen]);

  return (
    <>
      <AnimatePresence>
        {project && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-black/90 backdrop-blur-md"
            onClick={onClose}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-project-title"
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="bg-zelvo-gray border border-white/10 rounded-2xl max-w-4xl w-full relative shadow-2xl max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={onClose}
                aria-label="Закрыть кейс"
                className="sticky top-4 float-right mr-4 mt-4 z-20 p-2 rounded-full bg-black/70 text-white hover:bg-zelvo-green hover:text-zelvo-dark transition-colors cursor-pointer"
              >
                <X size={22} />
              </button>

              <div className="w-full bg-black/50 relative border-b border-white/10 p-4 md:p-6 clear-both">
                <div className="relative flex items-center justify-center">
                  <img
                    src={slides[activeSlide]}
                    alt={`${project.title} — кадр ${activeSlide + 1}`}
                    className="w-full max-h-[65vh] object-contain rounded-lg transition-opacity duration-200"
                  />

                  {slides.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length)
                        }
                        aria-label="Предыдущий кадр"
                        className="absolute left-2 md:left-4 p-2.5 rounded-full bg-black/70 text-white border border-white/10 hover:bg-zelvo-green hover:text-zelvo-dark transition-colors cursor-pointer"
                      >
                        <ChevronLeft size={22} />
                      </button>

                      <button
                        type="button"
                        onClick={() => setActiveSlide((prev) => (prev + 1) % slides.length)}
                        aria-label="Следующий кадр"
                        className="absolute right-2 md:right-4 p-2.5 rounded-full bg-black/70 text-white border border-white/10 hover:bg-zelvo-green hover:text-zelvo-dark transition-colors cursor-pointer"
                      >
                        <ChevronRight size={22} />
                      </button>

                      <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-black/75 text-xs font-medium text-gray-200 border border-white/10">
                        {activeSlide + 1} / {slides.length}
                      </span>
                    </>
                  )}
                </div>

                {slides.length > 1 && (
                  <div className="flex gap-2.5 mt-4 overflow-x-auto pb-1 justify-center">
                    {slides.map((src, idx) => (
                      <button
                        key={src + idx}
                        type="button"
                        onClick={() => setActiveSlide(idx)}
                        aria-label={`Открыть кадр ${idx + 1}`}
                        className={`relative h-14 w-24 shrink-0 rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                          activeSlide === idx
                            ? 'border-zelvo-green scale-105 shadow-[0_0_12px_rgba(57,255,139,0.4)]'
                            : 'border-white/10 opacity-50 hover:opacity-90'
                        }`}
                      >
                        <img src={src} alt="" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="p-6 md:p-8">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="text-zelvo-green text-xs uppercase tracking-widest font-bold">
                    {project.category}
                  </span>
                  {project.tag && (
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-white/10 text-gray-300 border border-white/10">
                      {project.tag}
                    </span>
                  )}
                </div>

                <h2 id="modal-project-title" className="text-2xl md:text-4xl font-black mb-3">
                  {project.title}
                </h2>
                <p className="text-gray-300 leading-relaxed text-base md:text-lg mb-6">
                  {project.description}
                </p>

                <div className="grid sm:grid-cols-3 gap-3 p-4 rounded-xl bg-black/40 border border-white/10 mb-8">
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

                <div className="grid sm:grid-cols-2 gap-4 mb-8">
                  <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-zelvo-green mb-2">
                      01. Задача
                    </h3>
                    <p className="text-sm text-gray-300 leading-relaxed">{project.task}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-zelvo-green mb-2">
                      02. Процесс
                    </h3>
                    <p className="text-sm text-gray-300 leading-relaxed">{project.process}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-zelvo-green mb-2">
                      03. Решение
                    </h3>
                    <p className="text-sm text-gray-300 leading-relaxed">{project.solution}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-zelvo-green/5 border border-zelvo-green/20">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-zelvo-green mb-2">
                      04. Итог
                    </h3>
                    <p className="text-sm text-gray-200 leading-relaxed">{project.result}</p>
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-zelvo-green/10 border border-zelvo-green/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <p className="text-base font-bold text-white">Понравился этот кейс?</p>
                    <p className="text-xs text-gray-300">
                      Обсудим похожий формат под задачи вашего проекта ({categoryPrices[project.category]}).
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsOrderOpen(true)}
                    className="w-full sm:w-auto px-6 py-3 rounded-xl bg-zelvo-green text-zelvo-dark font-bold text-sm inline-flex items-center justify-center gap-2 hover:shadow-[0_0_25px_rgba(57,255,139,0.4)] transition-all cursor-pointer"
                  >
                    Хочу похожий проект <ArrowRight size={17} />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {project && (
        <OrderModal
          isOpen={isOrderOpen}
          onClose={() => setIsOrderOpen(false)}
          packageName={`Похожий проект на «${project.title}»`}
          price={categoryPrices[project.category]}
        />
      )}
    </>
  );
};


import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ProjectCard } from '../components/ProjectCard';
import { projects, type Project } from '../data/projects';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

const categories = [
  { id: 'all', label: 'Все работы' },
  { id: 'branding', label: 'Брендинг' },
  { id: 'ui/ux', label: 'UI/UX Дизайн' },
] as const;

export const Works = () => {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeSlide, setActiveSlide] = useState<number>(0);

  const slides = selectedProject
    ? selectedProject.gallery && selectedProject.gallery.length > 0
      ? selectedProject.gallery
      : [selectedProject.image]
    : [];

  useEffect(() => {
    setActiveSlide(0);
  }, [selectedProject]);

  useEffect(() => {
    if (!selectedProject) return;

    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
      if (slides.length > 1) {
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
  }, [selectedProject, slides.length]);
  const filteredProjects =
    activeFilter === 'all'
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section className="min-h-screen px-6 py-32 max-w-7xl mx-auto">
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-5xl md:text-7xl font-black mb-12 tracking-tight"
      >
        ИЗБРАННЫЕ <span className="text-zelvo-green">РАБОТЫ</span>
      </motion.h1>

      <div className="flex flex-wrap gap-3 mb-12" role="group" aria-label="Фильтр проектов">
        {categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            aria-pressed={activeFilter === cat.id}
            onClick={() => setActiveFilter(cat.id)}
            className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all cursor-pointer ${
              activeFilter === cat.id
                ? 'bg-zelvo-green text-zelvo-dark shadow-[0_0_20px_rgba(57,255,139,0.3)]'
                : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onClick={() => setSelectedProject(project)}
            />
          ))}
        </AnimatePresence>
      </motion.div>
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-black/90 backdrop-blur-md"
            onClick={() => setSelectedProject(null)}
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
                onClick={() => setSelectedProject(null)}
                aria-label="Закрыть кейс"
                className="sticky top-4 float-right mr-4 mt-4 z-20 p-2 rounded-full bg-black/70 text-white hover:bg-zelvo-green hover:text-zelvo-dark transition-colors cursor-pointer"
              >
                <X size={22} />
              </button>

              {/* Галерея кадров кейса */}
              <div className="w-full bg-black/50 relative border-b border-white/10 p-4 md:p-6 clear-both">
                <div className="relative flex items-center justify-center">
                  <img
                    src={slides[activeSlide]}
                    alt={`${selectedProject.title} — кадр ${activeSlide + 1}`}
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

                {/* Миниатюры кадров */}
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
                        <img
                          src={src}
                          alt=""
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Детальный разбор кейса */}
              <div className="p-6 md:p-8">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="text-zelvo-green text-xs uppercase tracking-widest font-bold">
                    {selectedProject.category}
                  </span>
                  {selectedProject.tag && (
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-white/10 text-gray-300 border border-white/10">
                      {selectedProject.tag}
                    </span>
                  )}
                </div>

                <h2 id="modal-project-title" className="text-2xl md:text-4xl font-black mb-3">
                  {selectedProject.title}
                </h2>
                <p className="text-gray-300 leading-relaxed text-base md:text-lg mb-8">
                  {selectedProject.description}
                </p>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-zelvo-green mb-2">
                      01. Задача
                    </h3>
                    <p className="text-sm text-gray-300 leading-relaxed">
                      {selectedProject.task}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-zelvo-green mb-2">
                      02. Процесс
                    </h3>
                    <p className="text-sm text-gray-300 leading-relaxed">
                      {selectedProject.process}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-zelvo-green mb-2">
                      03. Решение
                    </h3>
                    <p className="text-sm text-gray-300 leading-relaxed">
                      {selectedProject.solution}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-zelvo-green/5 border border-zelvo-green/20">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-zelvo-green mb-2">
                      04. Итог
                    </h3>
                    <p className="text-sm text-gray-200 leading-relaxed">
                      {selectedProject.result}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

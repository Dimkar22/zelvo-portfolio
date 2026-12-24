import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ProjectCard } from '../components/ProjectCard';
import { projects, type Project } from '../data/projects';
import { X } from 'lucide-react';

const categories = [
  { id: 'all', label: 'Все работы' },
  { id: 'branding', label: 'Брендинг' },
  { id: 'ui/ux', label: 'UI/UX Дизайн' },
] as const;

export const Works = () => {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    if (!selectedProject) return;

    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject]);

  const filteredProjects =
    activeFilter === 'all'
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section className="min-h-screen px-6 py-32 max-w-7xl mx-auto">
      {/* Заголовок */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-5xl md:text-7xl font-black mb-12 tracking-tight"
      >
        ИЗБРАННЫЕ <span className="text-zelvo-green">РАБОТЫ</span>
      </motion.h1>

      {/* Фильтры */}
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

      {/* Сетка проектов */}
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

      {/* Модальное окно полноценного кейса */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-black/90 backdrop-blur-md overflow-y-auto"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-project-title"
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="bg-zelvo-gray border border-white/10 rounded-2xl max-w-4xl w-full overflow-hidden relative shadow-2xl my-auto max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Закрыть кейс"
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/60 text-white hover:bg-zelvo-green hover:text-zelvo-dark transition-colors cursor-pointer"
              >
                <X size={22} />
              </button>

              {/* Обложка кейса */}
              <div className="w-full bg-black/50 relative border-b border-white/10 flex items-center justify-center p-4 md:p-6">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full max-h-[75vh] object-contain rounded-lg"
                />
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

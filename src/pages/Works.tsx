import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ProjectCard } from '../components/ProjectCard';
import { ProjectModal } from '../components/ProjectModal';
import { projects, type Project } from '../data/projects';
import { useLanguage } from '../context/LanguageContext';

export const Works = () => {
  const { t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories = [
    { id: 'all', label: t.works.all },
    { id: 'branding', label: t.works.branding },
    { id: 'ui/ux', label: t.works.uiux },
    { id: 'infographic', label: t.works.infographic },
  ] as const;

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
        {t.works.titleStart} <span className="text-zelvo-green">{t.works.titleAccent}</span>
      </motion.h1>

      <div className="flex flex-wrap gap-3 mb-12" role="group" aria-label="Filter projects">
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

      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
};

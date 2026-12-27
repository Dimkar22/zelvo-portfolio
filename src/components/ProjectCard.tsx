import type { KeyboardEvent } from 'react';
import { motion } from 'framer-motion';
import { Layers } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import type { Project } from '../data/projects';

interface ProjectCardProps {
  project: Project;
  onClick: () => void;
}

export const ProjectCard = ({ project, onClick }: ProjectCardProps) => {
  const { lang } = useLanguage();
  const loc = lang === 'en' ? project.en : project;
  const slidesCount = project.gallery?.length ?? 1;

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onClick();
    }
  };

  return (
    <motion.div
      role="button"
      tabIndex={0}
      aria-label={`${lang === 'en' ? 'Open case' : 'Открыть кейс'}: ${loc.title} (${project.category})`}
      onKeyDown={handleKeyDown}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      whileHover={{ y: -10, scale: 1.02 }}
      onClick={onClick}
      className="group relative aspect-[4/3] rounded-xl overflow-hidden cursor-pointer bg-zelvo-gray border border-white/5 hover:border-zelvo-green/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zelvo-green focus-visible:ring-offset-2 focus-visible:ring-offset-zelvo-dark transition-colors"
    >
      <div className="absolute inset-0 w-full h-full">
        <img
          src={project.image}
          alt={loc.title}
          loading="lazy"
          className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-110"
        />
      </div>

      {(loc.tag || slidesCount > 1) && (
        <div className="absolute top-3.5 right-3.5 z-10 flex items-center gap-2">
          {slidesCount > 1 && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium bg-black/70 backdrop-blur-md text-gray-200 border border-white/10">
              <Layers size={12} className="text-zelvo-green" aria-hidden="true" />
              {slidesCount}
            </span>
          )}
          {loc.tag && (
            <span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-black/70 backdrop-blur-md text-gray-200 border border-white/10">
              {loc.tag}
            </span>
          )}
        </div>
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-50 group-hover:opacity-85 group-focus-visible:opacity-85 transition-opacity duration-300" />

      <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 group-hover:translate-y-0 group-focus-visible:translate-y-0 transition-transform duration-300">
        <span className="text-zelvo-green text-xs uppercase tracking-widest mb-2 block font-bold opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300 delay-100">
          {project.category}
        </span>
        <h3 className="text-xl font-bold text-white leading-snug">{loc.title}</h3>
      </div>
    </motion.div>
  );
};

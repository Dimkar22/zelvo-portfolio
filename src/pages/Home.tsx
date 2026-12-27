import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';
import { ZLogo } from '../components/ZLogo';
import { ProjectCard } from '../components/ProjectCard';
import { ProjectModal } from '../components/ProjectModal';
import { ProcessSection } from '../components/ProcessSection';
import { ReviewsSection } from '../components/ReviewsSection';
import { projects, type Project } from '../data/projects';
import { Link } from 'react-router-dom';

const MotionLink = motion.create(Link);

export const Home = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const featuredProjects = projects.slice(0, 3);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 150, damping: 15 });
  const smoothY = useSpring(mouseY, { stiffness: 150, damping: 15 });

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [5, -5]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-5, 5]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      mouseX.set(e.clientX / innerWidth - 0.5);
      mouseY.set(e.clientY / innerHeight - 0.5);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <div className="relative overflow-hidden">
      <div className="fixed inset-0 z-0 pointer-events-none bg-zelvo-dark/80 backdrop-blur-3xl">
        <motion.div
          animate={{ scale: 1.15, opacity: 0.45 }}
          transition={{ duration: 8, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
          className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-zelvo-green/10 rounded-full blur-[150px]"
        />
        <motion.div
          animate={{ scale: 1.2, opacity: 0.35 }}
          transition={{ duration: 10, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut', delay: 1 }}
          className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-emerald-500/10 rounded-full blur-[120px]"
        />
      </div>
      <section className="relative z-10 flex flex-col justify-center min-h-screen px-6 pt-28 pb-16">
        <motion.div
          style={{ rotateX, rotateY, transformPerspective: 1000 }}
          className="max-w-7xl mx-auto w-full"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="mb-8"
          >
            <ZLogo variant="gradient" className="w-24 h-24 md:w-32 md:h-32" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
          >
            <div className="flex items-center gap-3 mb-5">
              <Sparkles className="text-zelvo-green w-4 h-4 shrink-0" />
              <span className="text-zelvo-green font-medium tracking-widest text-xs uppercase">
                Independent Design Practice
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black leading-[1.02] tracking-tight mb-6 max-w-5xl">
              Дизайн, который помогает брендам{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-zelvo-green via-emerald-400 to-teal-300">
                выделяться.
              </span>
            </h1>

            <p className="text-lg md:text-2xl text-gray-400 max-w-2xl font-light leading-relaxed mb-8">
              Создаю визуальные решения для бизнеса, брендов и цифровых продуктов.
            </p>

            <div className="flex flex-wrap gap-2.5 mb-12">
              {['Branding', 'Graphic Design', 'UI/UX', 'Digital'].map((tag, index) => (
                <span
                  key={tag}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium border ${
                    index === 0
                      ? 'bg-zelvo-green/10 border-zelvo-green/30 text-zelvo-green'
                      : 'bg-white/5 border-white/10 text-gray-300'
                  }`}
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className="p-6 md:p-8 rounded-2xl bg-white/[0.03] border border-white/10 max-w-3xl mb-10 backdrop-blur-md">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <h2 className="text-xl md:text-2xl font-bold text-white">
                  Дмитрий — основатель ZELVO™
                </h2>
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zelvo-green/10 border border-zelvo-green/30 text-zelvo-green text-xs font-semibold">
                  <span className="w-2 h-2 rounded-full bg-zelvo-green animate-pulse" />
                  Открыт к заказам
                </span>
              </div>
              <p className="text-gray-300 text-sm md:text-base leading-relaxed mb-3">
                Графический и UI/UX-дизайнер с профильной академической базой. Проектирую айдентику, дизайн-системы и цифровые интерфейсы с опорой на модульные сетки, типографику и задачи бизнеса.
              </p>
              <p className="text-gray-400 text-sm">
                Работаю в текстовом формате по электронной почте и в Telegram — фиксируем ТЗ, этапы и правки письменно без потери деталей.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <MotionLink
                to="/works"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="group relative inline-flex items-center gap-2 px-8 py-4 bg-zelvo-green text-zelvo-dark font-bold rounded-xl overflow-hidden shadow-[0_0_20px_rgba(57,255,139,0.3)] hover:shadow-[0_0_40px_rgba(57,255,139,0.6)] transition-all"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Смотреть работы <ArrowRight size={20} />
                </span>
                <div className="absolute inset-0 bg-white/30 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              </MotionLink>

              <MotionLink
                to="/pricing"
                whileHover={{ scale: 1.03, backgroundColor: 'rgba(255,255,255,0.1)' }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center px-8 py-4 border border-white/20 rounded-xl font-medium backdrop-blur-md hover:border-zelvo-green/50 transition-all"
              >
                Услуги и прайс
              </MotionLink>
            </div>
          </motion.div>
        </motion.div>
      </section>

      <section className="relative z-10 max-w-7xl mx-auto px-6 py-20 border-t border-white/10">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-zelvo-green text-xs font-bold uppercase tracking-widest block mb-2">
              Selected Works
            </span>
            <h2 className="text-3xl md:text-5xl font-black tracking-tight">
              Избранные <span className="text-zelvo-green">проекты</span>
            </h2>
          </div>

          <Link
            to="/works"
            className="inline-flex items-center gap-2 text-sm font-semibold text-gray-300 hover:text-zelvo-green transition-colors"
          >
            Все кейсы ({projects.length}) <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onClick={() => setSelectedProject(project)}
            />
          ))}
        </div>
      </section>

      <ProcessSection />

      <ReviewsSection />

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
};

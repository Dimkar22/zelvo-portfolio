import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, Grid, Layers, EyeOff } from 'lucide-react';

const MotionLink = motion.create(Link);

export const NotFound = () => {
  const location = useLocation();
  const [showGrid, setShowGrid] = useState(true);

  return (
    <section className="relative min-h-[calc(100vh-5rem)] flex flex-col items-center justify-center px-6 py-20 overflow-hidden select-none">
      {/* Переключаемая дизайнерская сетка */}
      {showGrid && (
        <div
          className="absolute inset-0 pointer-events-none opacity-20"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(57,255,139,0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(57,255,139,0.2) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
      )}

      {/* Неоновое фоновое свечение */}
      <div className="absolute w-[420px] h-[420px] bg-zelvo-green/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Плашка статуса в стиле панели слоёв */}
      <motion.div
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-gray-300 mb-6"
      >
        <EyeOff size={14} className="text-zelvo-green" />
        <span>Layer missing:</span>
        <span className="text-zelvo-green truncate max-w-[180px] sm:max-w-xs">
          {location.pathname}
        </span>
      </motion.div>

      {/* Огромный глитч-заголовок 404 */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 mb-6"
      >
        <h1 className="text-[7rem] sm:text-[11rem] md:text-[14rem] font-black leading-none tracking-tighter text-white relative">
          <span
            aria-hidden="true"
            className="absolute inset-0 text-zelvo-green/50 translate-x-1 -translate-y-1 blur-[1px] animate-pulse"
          >
            404
          </span>
          <span className="relative">404</span>
        </h1>
      </motion.div>

      {/* Описание ошибки */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="relative z-10 text-center max-w-lg mb-10"
      >
        <h2 className="text-2xl sm:text-3xl font-bold mb-3">
          Этот фрейм <span className="text-zelvo-green">не найден</span>
        </h2>
        <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
          Возможно, ссылка устарела, страница была перенесена в архив или её ещё не отрисовали в макете.
        </p>
      </motion.div>

      {/* Кнопки действий */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
        className="relative z-10 flex flex-wrap items-center justify-center gap-4"
      >
        <MotionLink
          to="/"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-zelvo-green text-zelvo-dark font-bold shadow-[0_0_25px_rgba(57,255,139,0.35)] hover:shadow-[0_0_40px_rgba(57,255,139,0.6)] transition-all"
        >
          <ArrowLeft size={18} /> На главную
        </MotionLink>

        <MotionLink
          to="/works"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-white/5 border border-white/15 text-white font-medium hover:border-zelvo-green/50 transition-all"
        >
          <Layers size={18} className="text-zelvo-green" /> Смотреть работы
        </MotionLink>

        <button
          type="button"
          onClick={() => setShowGrid((prev) => !prev)}
          className={`inline-flex items-center gap-2 px-5 py-4 rounded-xl border text-sm font-medium transition-all cursor-pointer ${
            showGrid
              ? 'bg-zelvo-green/10 border-zelvo-green/40 text-zelvo-green'
              : 'bg-white/5 border-white/10 text-gray-400 hover:text-white'
          }`}
        >
          <Grid size={16} /> {showGrid ? 'Сетка: ВКЛ' : 'Сетка: ВЫКЛ'}
        </button>
      </motion.div>
    </section>
  );
};

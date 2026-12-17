import { Link, useLocation } from 'react-router-dom';
import { AlertTriangle, RotateCcw, Home, Terminal } from 'lucide-react';

export const NotFound = () => {
  const location = useLocation();

  return (
    <section className="relative min-h-[calc(100vh-5rem)] flex flex-col items-center justify-center px-6 py-16 bg-zelvo-dark text-white">
      {/* Красное фоновое свечение тревоги */}
      <div className="absolute w-96 h-96 bg-red-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative z-10 max-w-2xl w-full rounded-2xl border border-red-500/30 bg-black/80 backdrop-blur-xl p-6 sm:p-10 shadow-[0_0_50px_rgba(239,68,68,0.12)]">
        {/* Верхняя техническая строка */}
        <div className="flex items-center justify-between gap-4 pb-6 mb-6 border-b border-white/10">
          <div className="inline-flex items-center gap-2.5 text-red-400 font-mono text-xs sm:text-sm font-bold uppercase tracking-wider">
            <AlertTriangle size={18} />
            <span>HTTP ERROR 404 • NOT FOUND</span>
          </div>
          <span className="font-mono text-xs text-gray-500">HOST: GITHUB-PAGES</span>
        </div>

        {/* Крупный код ошибки */}
        <div className="mb-6">
          <h1 className="text-6xl sm:text-8xl font-black font-mono tracking-tighter text-red-500 mb-3">
            404
          </h1>
          <h2 className="text-xl sm:text-2xl font-bold text-white">
            Запрошенный ресурс не найден на сервере
          </h2>
        </div>

        {/* Системный лог ошибки */}
        <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 font-mono text-xs sm:text-sm text-gray-300 space-y-2 mb-8">
          <div className="flex items-center gap-2 text-gray-400">
            <Terminal size={14} className="text-red-400 shrink-0" />
            <span>STATUS: 404 (Page Not Found)</span>
          </div>
          <div className="break-all text-gray-400">
            PATH: <span className="text-red-400">{location.pathname}</span>
          </div>
          <p className="text-gray-500 text-xs pt-2 border-t border-white/5 leading-relaxed">
            Возможные причины: неверно указан адрес страницы, ссылка устарела или запрашиваемый файл отсутствует на хосте.
          </p>
        </div>

        {/* Кнопки действий */}
        <div className="flex flex-wrap gap-3">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white text-black font-bold text-sm hover:bg-gray-200 transition-colors"
          >
            <Home size={17} /> На главную страницу
          </Link>

          <button
            type="button"
            onClick={() => window.location.reload()}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white/5 border border-white/15 text-gray-300 font-medium text-sm hover:border-red-500/40 hover:text-white transition-colors cursor-pointer"
          >
            <RotateCcw size={17} /> Обновить страницу
          </button>
        </div>
      </div>
    </section>
  );
};

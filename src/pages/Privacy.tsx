import { Link } from 'react-router-dom';
import { Shield, ArrowLeft } from 'lucide-react';
import { contacts } from '../data/contacts';

export const Privacy = () => {
  return (
    <section className="min-h-screen px-6 py-32 max-w-4xl mx-auto">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm font-semibold text-gray-400 hover:text-zelvo-green transition-colors mb-8"
      >
        <ArrowLeft size={16} /> На главную
      </Link>

      <div className="flex items-center gap-3 mb-4">
        <Shield className="text-zelvo-green w-6 h-6" />
        <span className="text-zelvo-green text-xs font-bold uppercase tracking-widest">
          Legal & Privacy
        </span>
      </div>

      <h1 className="text-3xl sm:text-5xl font-black tracking-tight mb-8">
        Политика конфиденциальности
      </h1>

      <div className="space-y-6 text-sm sm:text-base text-gray-300 leading-relaxed bg-white/[0.03] border border-white/10 rounded-2xl p-6 sm:p-8">
        <div>
          <h2 className="text-lg font-bold text-white mb-2">1. Общие положения</h2>
          <p>
            Настоящий сайт-портфолио ZELVO™ носит информационный характер и не осуществляет автоматический сбор или хранение персональных данных посетителей в собственных базах данных.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-bold text-white mb-2">2. Передача данных при обращении</h2>
          <p>
            При заполнении мини-брифа или формы заказа на сайте текст сообщения формируется локально в вашем браузере и передаётся только после вашего самостоятельного перехода в выбранный мессенджер (Telegram, WhatsApp) или почтовый клиент.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-bold text-white mb-2">3. Аналитика и файлы cookie</h2>
          <p>
            Для анализа посещаемости и улучшения интерфейса на сайте могут использоваться обезличенные технические метрики. Вы можете ограничить использование cookie в настройках своего браузера.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-bold text-white mb-2">4. Контакты</h2>
          <p>
            По любым вопросам, связанным с обработкой обращений, можно написать на почту{' '}
            <a href={contacts.email.url} className="text-zelvo-green hover:underline">
              {contacts.email.handle}
            </a>{' '}
            или в Telegram{' '}
            <a href={contacts.telegram.url} target="_blank" rel="noopener noreferrer" className="text-zelvo-green hover:underline">
              {contacts.telegram.handle}
            </a>.
          </p>
        </div>
      </div>
    </section>
  );
};

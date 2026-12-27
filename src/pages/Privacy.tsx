import { Link } from 'react-router-dom';
import { Shield, ArrowLeft } from 'lucide-react';
import { contacts } from '../data/contacts';
import { useLanguage } from '../context/LanguageContext';

const privacyContent = {
  ru: {
    back: 'На главную',
    title: 'Политика конфиденциальности',
    sections: [
      {
        heading: '1. Общие положения',
        body: 'Настоящий сайт-портфолио ZELVO™ носит информационный характер и не осуществляет автоматический сбор или хранение персональных данных посетителей в собственных базах данных.',
      },
      {
        heading: '2. Передача данных при обращении',
        body: 'При заполнении мини-брифа или формы заказа на сайте текст сообщения формируется локально в вашем браузере и передаётся только после вашего самостоятельного перехода в выбранный мессенджер (Telegram, WhatsApp) или почтовый клиент.',
      },
      {
        heading: '3. Аналитика и файлы cookie',
        body: 'Для анализа посещаемости и улучшения интерфейса на сайте могут использоваться обезличенные технические метрики. Вы можете ограничить использование cookie в настройках своего браузера.',
      },
    ],
    contactHeading: '4. Контакты',
    contactPrefix: 'По любым вопросам, связанным с обработкой обращений, можно написать на почту',
    contactOr: 'или в Telegram',
  },
  en: {
    back: 'Back to Home',
    title: 'Privacy Policy',
    sections: [
      {
        heading: '1. General Information',
        body: 'This ZELVO™ portfolio website is informational and does not automatically collect or store visitors’ personal data in proprietary databases.',
      },
      {
        heading: '2. Data Sharing Upon Contact',
        body: 'When using the mini-brief or order form, the message text is generated locally in your browser and is only sent after you explicitly open your chosen messenger (Telegram, WhatsApp) or email client.',
      },
      {
        heading: '3. Analytics & Cookies',
        body: 'Anonymized technical metrics may be used to analyze traffic and improve the interface. You can restrict cookies in your browser settings at any time.',
      },
    ],
    contactHeading: '4. Contact',
    contactPrefix: 'For any privacy-related inquiries, please email',
    contactOr: 'or message via Telegram',
  },
};
export const Privacy = () => {
  const { lang } = useLanguage();
  const c = privacyContent[lang];

  return (
    <section className="min-h-screen px-6 py-32 max-w-4xl mx-auto">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm font-semibold text-gray-400 hover:text-zelvo-green transition-colors mb-8"
      >
        <ArrowLeft size={16} /> {c.back}
      </Link>

      <div className="flex items-center gap-3 mb-4">
        <Shield className="text-zelvo-green w-6 h-6" />
        <span className="text-zelvo-green text-xs font-bold uppercase tracking-widest">
          Legal & Privacy
        </span>
      </div>

      <h1 className="text-3xl sm:text-5xl font-black tracking-tight mb-8">{c.title}</h1>

      <div className="space-y-6 text-sm sm:text-base text-gray-300 leading-relaxed bg-white/[0.03] border border-white/10 rounded-2xl p-6 sm:p-8">
        {c.sections.map((sec) => (
          <div key={sec.heading}>
            <h2 className="text-lg font-bold text-white mb-2">{sec.heading}</h2>
            <p>{sec.body}</p>
          </div>
        ))}

        <div>
          <h2 className="text-lg font-bold text-white mb-2">{c.contactHeading}</h2>
          <p>
            {c.contactPrefix}{' '}
            <a href={contacts.email.url} className="text-zelvo-green hover:underline">
              {contacts.email.handle}
            </a>{' '}
            {c.contactOr}{' '}
            <a
              href={contacts.telegram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zelvo-green hover:underline"
            >
              {contacts.telegram.handle}
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
};

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, MessageCircle, MessageSquare, Mail, Copy, Check } from 'lucide-react';
import { contacts } from '../data/contacts';

interface OrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  packageName: string;
  price: string;
}

export const OrderModal = ({ isOpen, onClose, packageName, price }: OrderModalProps) => {
  const [comment, setComment] = useState('');
  const [copied, setCopied] = useState(false);

  const messageLines = [
    `Привет, Дмитрий! Хочу заказать: ${packageName} (${price}).`,
    comment.trim() ? `Детали задачи: ${comment.trim()}` : '',
  ].filter(Boolean);

  const fullMessage = messageLines.join('\n');
  const encodedMessage = encodeURIComponent(fullMessage);
  const tgLink = `${contacts.telegram.url}?text=${encodedMessage}`;
  const waLink = `${contacts.whatsapp.url}?text=${encodedMessage}`;
  const mailLink = `${contacts.email.url}?subject=${encodeURIComponent(`Заказ: ${packageName}`)}&body=${encodedMessage}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(fullMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.95, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.95, y: 20, opacity: 0 }}
            className="bg-zelvo-gray border border-white/10 rounded-2xl max-w-lg w-full p-6 sm:p-8 relative overflow-hidden shadow-2xl my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-zelvo-green to-transparent opacity-60" />

            <button
              type="button"
              onClick={onClose}
              aria-label="Закрыть окно"
              className="absolute top-4 right-4 p-2 rounded-full text-gray-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X size={20} />
            </button>

            <div className="flex items-center gap-3 mb-6">
              <CheckCircle className="text-zelvo-green w-7 h-7 shrink-0" />
              <h2 className="text-2xl font-black">Оформление заказа</h2>
            </div>

            <div className="mb-6 p-4 rounded-xl bg-white/5 border border-white/10">
              <p className="text-xs uppercase tracking-wider text-gray-400 mb-1">Выбранная услуга / пакет:</p>
              <p className="text-xl font-bold text-white">{packageName}</p>
              <p className="text-2xl font-black text-zelvo-green mt-1">{price}</p>
            </div>
            <div className="mb-6">
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
                Комментарий к задаче (необязательно)
              </label>
              <input
                type="text"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Например: ссылка на проект, ниша или сроки..."
                className="w-full px-4 py-3 rounded-xl bg-zelvo-dark border border-white/15 text-white text-sm placeholder:text-gray-600 focus:outline-none focus:border-zelvo-green"
              />
            </div>

            <a
              href={tgLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 px-4 mb-3 bg-zelvo-green text-zelvo-dark font-bold rounded-xl flex items-center justify-center gap-2 hover:shadow-[0_0_20px_rgba(57,255,139,0.4)] transition-all text-sm"
            >
              <MessageCircle size={18} /> Написать в {contacts.telegram.label}
            </a>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 px-4 bg-white/10 text-white font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-white/20 transition-all text-sm border border-white/10"
              >
                <MessageSquare size={17} className="text-zelvo-green" /> {contacts.whatsapp.label}
              </a>

              <a
                href={mailLink}
                className="py-3 px-4 bg-white/10 text-white font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-white/20 transition-all text-sm border border-white/10"
              >
                <Mail size={17} className="text-zelvo-green" /> {contacts.email.label}
              </a>
            </div>

            <button
              type="button"
              onClick={handleCopy}
              className="w-full py-3 px-4 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 text-gray-300 text-xs font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              {copied ? <Check size={15} className="text-zelvo-green" /> : <Copy size={15} />}
              {copied ? 'Текст заявки скопирован!' : 'Скопировать текст заявки'}
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

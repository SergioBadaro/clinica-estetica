import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/clinicData';

const QUICK_TOPICS = [
  'Quero agendar minha 1ª Avaliação Gratuita',
  'Gostaria de saber mais sobre Limpeza de Pele',
  'Quero informações sobre Drenagem Linfática',
  'Quais são os horários disponíveis nesta semana?',
];

export const FloatingWhatsApp: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [customMessage, setCustomMessage] = useState('');

  const handleSendCustom = (e: React.FormEvent) => {
    e.preventDefault();
    const text =
      customMessage.trim() ||
      'Olá, Dra. Clara! Vim pelo site e gostaria de agendar um atendimento.';
    window.open(buildWhatsAppUrl(text), '_blank', 'noopener,noreferrer');
    setCustomMessage('');
    setOpen(false);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.94 }}
            transition={{ duration: 0.22 }}
            className="mb-3 w-[320px] sm:w-[350px] bg-white rounded-3xl shadow-2xl border border-stone-200/90 overflow-hidden"
          >
            {/* Header */}
            <div className="bg-sage px-5 py-4 text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <img
                    src="https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=160&q=80"
                    alt="Dra. Clara Mendes"
                    className="w-10 h-10 rounded-full object-cover object-top border-2 border-white/80"
                  />
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-[#25D366] ring-2 ring-sage" />
                </div>
                <div>
                  <p className="font-serif text-lg font-semibold leading-tight">Dra. Clara Mendes</p>
                  <p className="text-[11px] text-white/85">Online • Responde rápido</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Fechar atendimento rápido"
                className="p-1.5 rounded-full hover:bg-white/15 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="p-4 bg-cream space-y-3">
              <div className="bg-white p-3.5 rounded-2xl rounded-tl-sm border border-stone-200/70 text-xs text-charcoal leading-relaxed shadow-sm">
                Olá! ✨ Que bom ter você por aqui. Escolha um assunto rápido abaixo ou escreva sua dúvida para
                conversarmos no WhatsApp:
              </div>

              <div className="space-y-1.5">
                {QUICK_TOPICS.map((topic) => (
                  <a
                    key={topic}
                    href={buildWhatsAppUrl(`Olá, Dra. Clara! ${topic}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-left text-xs bg-white hover:bg-sage-light text-charcoal hover:text-sage-dark border border-stone-200/80 rounded-xl px-3.5 py-2.5 transition-colors"
                  >
                    {topic}
                  </a>
                ))}
              </div>
            </div>

            {/* Custom Input */}
            <form onSubmit={handleSendCustom} className="p-3 bg-white border-t border-stone-200/80 flex gap-2">
              <input
                type="text"
                value={customMessage}
                onChange={(e) => setCustomMessage(e.target.value)}
                placeholder="Digite sua mensagem..."
                className="flex-1 text-xs px-3.5 py-2.5 rounded-full bg-cream border border-stone-200 focus:outline-none focus:border-sage"
              />
              <button
                type="submit"
                aria-label="Enviar mensagem no WhatsApp"
                className="w-9 h-9 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white flex items-center justify-center shrink-0 transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Trigger Button */}
      <motion.button
        type="button"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Falar no WhatsApp"
        className="group flex items-center gap-2.5 bg-[#25D366] hover:bg-[#20bd5a] text-white px-4 py-3.5 rounded-full shadow-lg hover:shadow-xl transition-all"
      >
        <MessageCircle className="w-6 h-6" />
        <span className="text-xs sm:text-sm font-semibold pr-1">Agendar via WhatsApp</span>
      </motion.button>
    </div>
  );
};

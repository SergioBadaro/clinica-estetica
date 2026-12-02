import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin,
  Clock,
  Instagram,
  Send,
  CheckCircle2,
  ExternalLink,
  MessageCircle,
} from 'lucide-react';
import { PRICE_ITEMS, buildWhatsAppUrl } from '../data/clinicData';

interface BookingSectionProps {
  selectedService: string;
  onServiceChange: (value: string) => void;
}

function formatPhoneBR(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 11);
  if (digits.length > 6) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
  }
  if (digits.length > 2) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  }
  if (digits.length > 0) {
    return `(${digits}`;
  }
  return '';
}

export const BookingSection: React.FC<BookingSectionProps> = ({
  selectedService,
  onServiceChange,
}) => {
  const [nome, setNome] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [turno, setTurno] = useState('Manhã (09h às 12h)');
  const [mensagem, setMensagem] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (submitted) {
      setSubmitted(false);
    }
  }, [selectedService]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nome.trim() || !whatsapp.trim()) return;
    setSubmitted(true);
  };

  const handleReset = () => {
    setNome('');
    setWhatsapp('');
    setMensagem('');
    setSubmitted(false);
  };

  const whatsappConfirmUrl = buildWhatsAppUrl(
    `Olá, Dra. Clara! Meu nome é ${nome.trim() || 'Visitante'}. Gostaria de agendar: ${selectedService} no turno da ${turno}.${
      mensagem.trim() ? ` Observação: ${mensagem.trim()}` : ''
    }`
  );

  const directClinicWhatsAppUrl = buildWhatsAppUrl(
    'Olá, Dra. Clara! Vim pelo site e gostaria de tirar uma dúvida sobre os procedimentos.'
  );

  return (
    <section id="agendamento" className="py-20 bg-cream-dark/60 border-t border-stone-200/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Contact Info */}
          <motion.div
            id="contato"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5 space-y-6"
          >
            <span className="text-xs uppercase tracking-[0.2em] text-sage font-semibold">Agendamento</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-charcoal">
              Reserve seu momento de cuidado
            </h2>
            <p className="text-sm text-charcoal-muted leading-relaxed">
              Preencha o formulário ao lado ou fale diretamente pelo WhatsApp. Responderei pessoalmente para
              confirmar o melhor horário para você.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-full bg-white border border-stone-200 flex items-center justify-center text-sage shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-charcoal">Endereço do Consultório</h3>
                  <p className="text-xs text-charcoal-muted mt-0.5">
                    Rua das Acácias, 420 — Sala 304, Jardim Botânico
                    <br />
                    São Paulo — SP
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-full bg-white border border-stone-200 flex items-center justify-center text-sage shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-charcoal">Horário de Atendimento</h3>
                  <p className="text-xs text-charcoal-muted mt-0.5">
                    Segunda a Sexta: 09h às 19h
                    <br />
                    Sábados: 09h às 14h (com hora marcada)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-full bg-white border border-stone-200 flex items-center justify-center text-sage shrink-0">
                  <Instagram className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-charcoal">Acompanhe meu dia a dia</h3>
                  <p className="text-xs text-charcoal-muted mt-0.5">@draclaramendes.estetica • (11) 99876-5432</p>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={directClinicWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs sm:text-sm font-semibold shadow-sm transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chamar no WhatsApp Agora</span>
              </a>
            </div>
          </motion.div>

          {/* Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <div className="bg-white rounded-3xl p-6 sm:p-10 border border-stone-200/80 card-shadow">
              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-5"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="nome"
                          className="block text-xs font-semibold text-charcoal uppercase tracking-wider mb-2"
                        >
                          Seu Nome *
                        </label>
                        <input
                          type="text"
                          id="nome"
                          required
                          value={nome}
                          onChange={(e) => setNome(e.target.value)}
                          placeholder="Ex: Mariana Silva"
                          className="w-full px-4 py-3 rounded-xl bg-cream border border-stone-200 text-sm focus:outline-none focus:border-sage focus:bg-white transition-colors"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="whatsapp"
                          className="block text-xs font-semibold text-charcoal uppercase tracking-wider mb-2"
                        >
                          WhatsApp *
                        </label>
                        <input
                          type="tel"
                          id="whatsapp"
                          required
                          value={whatsapp}
                          onChange={(e) => setWhatsapp(formatPhoneBR(e.target.value))}
                          placeholder="(11) 99999-9999"
                          className="w-full px-4 py-3 rounded-xl bg-cream border border-stone-200 text-sm focus:outline-none focus:border-sage focus:bg-white transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="procedimento"
                          className="block text-xs font-semibold text-charcoal uppercase tracking-wider mb-2"
                        >
                          Procedimento de Interesse
                        </label>
                        <select
                          id="procedimento"
                          value={selectedService}
                          onChange={(e) => onServiceChange(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl bg-cream border border-stone-200 text-sm focus:outline-none focus:border-sage focus:bg-white transition-colors"
                        >
                          {PRICE_ITEMS.map((item) => (
                            <option key={item.id} value={item.selectLabel}>
                              {item.selectLabel}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label
                          htmlFor="turno"
                          className="block text-xs font-semibold text-charcoal uppercase tracking-wider mb-2"
                        >
                          Melhor Turno
                        </label>
                        <select
                          id="turno"
                          value={turno}
                          onChange={(e) => setTurno(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl bg-cream border border-stone-200 text-sm focus:outline-none focus:border-sage focus:bg-white transition-colors"
                        >
                          <option value="Manhã (09h às 12h)">Manhã (09h às 12h)</option>
                          <option value="Tarde (13h às 17h)">Tarde (13h às 17h)</option>
                          <option value="Final do dia (17h às 19h)">Final do dia (17h às 19h)</option>
                          <option value="Sábado de manhã">Sábado de manhã</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="mensagem"
                        className="block text-xs font-semibold text-charcoal uppercase tracking-wider mb-2"
                      >
                        Alguma dúvida ou queixa principal? (Opcional)
                      </label>
                      <textarea
                        id="mensagem"
                        rows={3}
                        value={mensagem}
                        onChange={(e) => setMensagem(e.target.value)}
                        placeholder="Conte um pouco sobre o que você gostaria de melhorar na sua pele ou corpo..."
                        className="w-full px-4 py-3 rounded-xl bg-cream border border-stone-200 text-sm focus:outline-none focus:border-sage focus:bg-white transition-colors"
                      />
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                      type="submit"
                      className="w-full bg-sage hover:bg-sage-dark text-white font-medium py-4 rounded-full transition-colors shadow-md hover:shadow-lg flex items-center justify-center gap-2 text-sm sm:text-base"
                    >
                      <span>Solicitar Agendamento</span>
                      <Send className="w-4 h-4" />
                    </motion.button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-center py-8 space-y-4"
                  >
                    <div className="w-14 h-14 rounded-full bg-sage-light text-sage flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3 className="font-serif text-2xl font-semibold text-charcoal">Solicitação Recebida!</h3>
                    <p className="text-sm text-charcoal-muted max-w-md mx-auto">
                      Obrigada pelo contato, <span className="font-semibold text-charcoal">{nome}</span>! Já recebi
                      seu interesse em <span className="font-semibold text-sage">{selectedService}</span> e entrarei
                      em contato pelo WhatsApp em breve.
                    </p>
                    <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                      <a
                        href={whatsappConfirmUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-semibold px-5 py-3 rounded-full transition-colors"
                      >
                        <span>Adiantar conversa no WhatsApp</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="text-xs text-charcoal-muted underline hover:text-charcoal"
                      >
                        Fazer outra solicitação
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

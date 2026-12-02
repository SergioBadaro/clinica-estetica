import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { PRICE_ITEMS, Category, buildWhatsAppUrl } from '../data/clinicData';

interface PricingProps {
  onSelectService: (serviceLabel: string) => void;
}

type FilterOption = 'all' | Category;

const TABS: { id: FilterOption; label: string }[] = [
  { id: 'all', label: 'Todos os Serviços' },
  { id: 'facial', label: 'Estética Facial' },
  { id: 'corporal', label: 'Corporal & Bem-Estar' },
  { id: 'pacotes', label: 'Pacotes de Boas-Vindas' },
];

export const Pricing: React.FC<PricingProps> = ({ onSelectService }) => {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('all');

  const filteredItems = PRICE_ITEMS.filter(
    (item) => activeFilter === 'all' || item.categories.includes(activeFilter)
  );

  return (
    <section id="valores" className="py-20 bg-white border-y border-stone-200/60">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="text-center max-w-2xl mx-auto mb-10 space-y-3"
        >
          <span className="text-xs uppercase tracking-[0.2em] text-nude-dark font-semibold">
            Transparência & Acessibilidade
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-charcoal">
            Tabela de Valores de Inauguração
          </h2>
          <p className="text-sm sm:text-base text-charcoal-muted">
            Valores especiais para você conhecer o meu trabalho sem surpresas. A avaliação inicial é cortesia para
            definirmos o melhor plano para você.
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {TABS.map((tab) => {
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveFilter(tab.id)}
                className={`relative px-5 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-sage text-white shadow-sm'
                    : 'bg-cream text-charcoal-muted hover:bg-cream-dark'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Price List */}
        <div className="bg-cream rounded-3xl p-6 sm:p-8 border border-stone-200/80 divide-y divide-stone-200/80">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => {
              const whatsappQuickUrl = buildWhatsAppUrl(
                `Olá, Dra. Clara! Tenho interesse em agendar: ${item.title} (${item.priceDisplay}).`
              );

              return (
                <motion.div
                  layout
                  key={item.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="font-serif text-xl font-semibold text-charcoal">{item.title}</h3>
                      {item.badge && (
                        <span
                          className={`text-[10px] uppercase tracking-wider font-semibold px-2.5 py-0.5 rounded-full ${
                            item.badgeAccent === 'sage'
                              ? 'bg-sage-light text-sage'
                              : 'bg-nude-light text-nude-dark'
                          }`}
                        >
                          {item.badge}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-charcoal-muted mt-0.5">{item.description}</p>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-4 pt-2 sm:pt-0 shrink-0">
                    <div className="text-right">
                      {item.originalPrice && (
                        <span className="text-xs text-charcoal-muted line-through block">
                          {item.originalPrice}
                        </span>
                      )}
                      <span
                        className={`font-serif text-2xl ${
                          item.priceValue === 0 || item.originalPrice
                            ? 'font-bold text-sage'
                            : 'font-semibold text-charcoal'
                        }`}
                      >
                        {item.priceDisplay}
                      </span>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <a
                        href="#agendamento"
                        onClick={() => onSelectService(item.selectLabel)}
                        className="text-xs font-medium text-charcoal underline hover:text-sage transition-colors"
                      >
                        Agendar
                      </a>
                      <a
                        href={whatsappQuickUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Agendar direto pelo WhatsApp"
                        className="inline-flex items-center gap-1 text-xs font-medium px-3 py-1.5 rounded-full bg-[#25D366]/15 text-[#178a43] hover:bg-[#25D366] hover:text-white transition-colors"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        <p className="text-center text-xs text-charcoal-muted mt-4">
          * Pagamento facilitado via Pix, débito ou cartão de crédito em até 3x sem juros nos pacotes. Valores
          fictícios ilustrativos.
        </p>
      </div>
    </section>
  );
};

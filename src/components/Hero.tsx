import React from 'react';
import { motion } from 'framer-motion';
import { Gift, CalendarCheck, ShieldCheck } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Copy */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="lg:col-span-7 space-y-7"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-nude-light border border-nude/30 text-nude-dark text-xs font-semibold tracking-wide uppercase">
              <Gift className="w-3.5 h-3.5" />
              <span>1ª Avaliação Facial ou Corporal Gratuita</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold text-charcoal leading-[1.12] tracking-tight">
              Realce sua beleza natural com{' '}
              <span className="italic text-sage font-normal">ciência, leveza</span> e cuidado individualizado.
            </h1>

            <p className="text-base sm:text-lg text-charcoal-muted leading-relaxed max-w-2xl font-normal">
              Um espaço pensado para quem busca resultados reais, protocolos seguros e atendimento sem pressa. Cada
              pele tem uma história — e o meu compromisso é cuidar da sua com ética e precisão técnica.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <motion.a
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.98 }}
                href="#agendamento"
                className="inline-flex items-center justify-center gap-2.5 bg-sage hover:bg-sage-dark text-white font-medium px-7 py-4 rounded-full transition-colors shadow-md hover:shadow-lg text-sm sm:text-base"
              >
                <span>Agendar Minha Avaliação</span>
                <CalendarCheck className="w-4 h-4" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.98 }}
                href="#valores"
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-cream-dark text-charcoal border border-stone-200 font-medium px-7 py-4 rounded-full transition-colors text-sm sm:text-base"
              >
                <span>Ver Valores & Procedimentos</span>
              </motion.a>
            </div>

            {/* Trust Pills */}
            <div className="pt-4 grid grid-cols-3 gap-4 border-t border-stone-200/80 max-w-lg">
              <div>
                <p className="font-serif text-2xl font-semibold text-charcoal">100%</p>
                <p className="text-xs text-charcoal-muted">Protocolos personalizados</p>
              </div>
              <div>
                <p className="font-serif text-2xl font-semibold text-charcoal">Anvisa</p>
                <p className="text-xs text-charcoal-muted">Dermocosméticos certificados</p>
              </div>
              <div>
                <p className="font-serif text-2xl font-semibold text-charcoal">1h+</p>
                <p className="text-xs text-charcoal-muted">Atendimento sem pressa</p>
              </div>
            </div>
          </motion.div>

          {/* Right Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.15, ease: 'easeOut' }}
            className="lg:col-span-5 relative"
          >
            <div className="relative rounded-[2rem] overflow-hidden shadow-xl border-4 border-white aspect-[4/5] bg-cream-dark">
              <img
                src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=80"
                alt="Atendimento facial delicado em clínica de estética"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/30 via-transparent to-transparent" />
            </div>

            {/* Floating Card */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              whileHover={{ y: -3 }}
              className="absolute -bottom-6 -left-4 sm:-left-6 bg-white p-4 sm:p-5 rounded-2xl card-shadow border border-stone-100 max-w-[250px]"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-sage-light flex items-center justify-center text-sage shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-charcoal">Atendimento Ético</p>
                  <p className="text-[11px] text-charcoal-muted leading-snug mt-0.5">
                    Indicação apenas do que sua pele realmente precisa.
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

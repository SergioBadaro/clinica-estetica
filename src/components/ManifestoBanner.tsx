import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export const ManifestoBanner: React.FC = () => {
  return (
    <section className="py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
          className="bg-sage rounded-[2rem] p-8 sm:p-12 text-white relative overflow-hidden"
        >
          <div className="max-w-3xl relative z-10 space-y-4">
            <span className="text-xs uppercase tracking-[0.2em] text-white/80 font-medium">
              Compromisso com você
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold leading-tight">
              “Acredito na estética que respeita a sua anatomia e devolve a confiança de olhar no espelho sem
              filtros.”
            </h2>
            <p className="text-sm sm:text-base text-white/90 leading-relaxed">
              Como profissional em início de carreira, meu maior patrimônio é a sua satisfação e indicação. Aqui
              você não encontra atendimentos apressados em série — cada horário é reservado exclusivamente para você.
            </p>
            <div className="pt-2">
              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                href="#agendamento"
                className="inline-flex items-center gap-2 bg-white text-charcoal hover:bg-cream font-medium text-sm px-6 py-3.5 rounded-full transition-colors shadow-sm"
              >
                <span>Quero agendar minha avaliação</span>
                <ArrowRight className="w-4 h-4" />
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

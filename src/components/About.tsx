import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, Microscope, HeartHandshake } from 'lucide-react';

const CREDENTIALS = [
  {
    icon: GraduationCap,
    accent: 'sage',
    title: 'Graduação em Estética',
    description: 'Formação superior em Estética e Cosmetologia com foco em saúde cutânea.',
  },
  {
    icon: Award,
    accent: 'nude',
    title: 'Certificações Práticas',
    description: 'Limpeza de Pele Avançada, Peelings Químicos Suaves e Drenagem Linfática.',
  },
  {
    icon: Microscope,
    accent: 'nude',
    title: 'Clínica Escola & Estágios',
    description: '+600h de atendimentos práticos supervisionados em disfunções faciais e corporais.',
  },
  {
    icon: HeartHandshake,
    accent: 'sage',
    title: 'Atendimento Individual',
    description: 'Você é atendida diretamente por mim do início ao fim de todas as sessões.',
  },
] as const;

export const About: React.FC = () => {
  return (
    <section id="sobre" className="py-20 bg-white border-y border-stone-200/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Photo */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-5 order-2 lg:order-1"
          >
            <div className="relative max-w-md mx-auto">
              <div className="aspect-[4/5] rounded-[2rem] overflow-hidden bg-cream-dark border border-stone-200/70 shadow-md">
                <img
                  src="https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=800&q=80"
                  alt="Dra. Clara Mendes - Esteticista e Cosmetóloga"
                  className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="mt-4 flex items-center justify-between px-2 text-xs text-charcoal-muted">
                <span className="font-medium text-charcoal">Dra. Clara Mendes</span>
                <span>Bacharel em Estética e Cosmetologia</span>
              </div>
            </div>
          </motion.div>

          {/* Story & Credentials */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-7 order-1 lg:order-2 space-y-6"
          >
            <span className="text-xs uppercase tracking-[0.2em] text-sage font-semibold">
              Sobre Mim & Formação
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-charcoal leading-tight">
              Uma nova geração da estética: técnica atualizada, escuta ativa e transparência.
            </h2>

            <div className="space-y-4 text-charcoal-muted text-sm sm:text-base leading-relaxed">
              <p>
                Olá! Sou a <strong className="text-charcoal font-medium">Clara Mendes</strong>, graduada em Estética e
                Cosmetologia. Iniciei meu consultório com um propósito claro: oferecer tratamentos estéticos essenciais
                com rigor científico, biossegurança impecável e acolhimento humano — longe de pacotes engessados ou
                promessas irreais.
              </p>
              <p>
                Durante minha formação acadêmica e mais de{' '}
                <strong className="text-charcoal font-medium">600 horas de prática clínica supervisionada</strong>,
                aprofundei meus estudos em fisiologia da pele, cosmetologia aplicada e reabilitação tecidual. Por estar
                no início da minha trajetória profissional, dedico tempo integral a cada paciente, acompanhando de
                perto cada evolução.
              </p>
            </div>

            {/* Credentials Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {CREDENTIALS.map((item) => {
                const Icon = item.icon;
                const isSage = item.accent === 'sage';
                return (
                  <motion.div
                    key={item.title}
                    whileHover={{ y: -2 }}
                    className="p-4 rounded-2xl bg-cream border border-stone-200/70 flex items-start gap-3.5 transition-shadow hover:shadow-sm"
                  >
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
                        isSage ? 'bg-sage-light text-sage' : 'bg-nude-light text-nude-dark'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-charcoal">{item.title}</h3>
                      <p className="text-xs text-charcoal-muted mt-1 leading-relaxed">{item.description}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

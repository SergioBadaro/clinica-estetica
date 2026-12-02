import React from 'react';
import { motion } from 'framer-motion';
import {
  Sparkles,
  Sun,
  Droplets,
  Flower2,
  Waves,
  Activity,
  Leaf,
  Clock,
} from 'lucide-react';
import { PROCEDURES, Procedure } from '../data/clinicData';

const ICON_MAP = {
  sparkles: Sparkles,
  sun: Sun,
  droplets: Droplets,
  flower: Flower2,
  waves: Waves,
  activity: Activity,
  leaf: Leaf,
};

const ProcedureCard: React.FC<{ item: Procedure; index: number }> = ({ item, index }) => {
  const Icon = ICON_MAP[item.iconName];
  const isSage = item.accent === 'sage';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      whileHover={{ y: -4 }}
      className="bg-white rounded-2xl p-6 border border-stone-200/70 card-shadow hover:shadow-lg transition-shadow flex flex-col justify-between"
    >
      <div>
        <div
          className={`w-11 h-11 rounded-2xl flex items-center justify-center mb-5 ${
            isSage ? 'bg-sage-light text-sage' : 'bg-nude-light text-nude-dark'
          }`}
        >
          <Icon className="w-5 h-5" />
        </div>
        <h4 className="font-serif text-xl font-semibold text-charcoal mb-2">{item.title}</h4>
        <p className="text-xs text-charcoal-muted leading-relaxed mb-4">{item.description}</p>
      </div>

      <div className="pt-4 border-t border-stone-100 flex items-center justify-between text-xs">
        <span className="text-charcoal-muted flex items-center gap-1">
          <Clock className="w-3.5 h-3.5" /> {item.duration}
        </span>
        <span className={`font-semibold ${isSage ? 'text-sage' : 'text-nude-dark'}`}>{item.highlight}</span>
      </div>
    </motion.div>
  );
};

export const Procedures: React.FC = () => {
  const facialProcedures = PROCEDURES.filter((p) => p.category === 'facial');
  const corporalProcedures = PROCEDURES.filter((p) => p.category === 'corporal');

  return (
    <section id="procedimentos" className="py-20 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="text-center max-w-2xl mx-auto mb-16 space-y-3"
        >
          <span className="text-xs uppercase tracking-[0.2em] text-sage font-semibold">O Que Oferecemos</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-charcoal">
            Protocolos Essenciais & Seguros
          </h2>
          <p className="text-sm sm:text-base text-charcoal-muted">
            Procedimentos consagrados, minimamente invasivos e com ativos dermatológicos de alta tolerância para
            revitalizar sua pele e corpo.
          </p>
        </motion.div>

        {/* Category 1: Facial */}
        <div className="mb-14">
          <div className="flex items-center gap-3 mb-6">
            <span className="w-8 h-[1px] bg-sage" />
            <h3 className="font-serif text-2xl font-semibold text-charcoal">Estética Facial</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {facialProcedures.map((item, idx) => (
              <ProcedureCard key={item.id} item={item} index={idx} />
            ))}
          </div>
        </div>

        {/* Category 2: Corporal */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <span className="w-8 h-[1px] bg-nude" />
            <h3 className="font-serif text-2xl font-semibold text-charcoal">Estética Corporal & Bem-Estar</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {corporalProcedures.map((item, idx) => (
              <ProcedureCard key={item.id} item={item} index={idx} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-stone-200 py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-charcoal-muted">
        <div className="flex items-center gap-2">
          <span className="font-serif text-lg font-semibold text-charcoal">Dra. Clara Mendes</span>
          <span>• Estética & Bem-Estar</span>
        </div>
        <p>© 2026 Dra. Clara Mendes. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
};

import React, { useState, useEffect } from 'react';
import { Sparkles, ArrowUpRight, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { href: '#sobre', label: 'Sobre Mim' },
    { href: '#procedimentos', label: 'Procedimentos' },
    { href: '#valores', label: 'Valores' },
    { href: '#contato', label: 'Localização' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 glass-nav border-b transition-all duration-300 ${
        scrolled ? 'border-stone-200/90 shadow-sm' : 'border-stone-200/60'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand */}
        <a href="#" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-full bg-sage/15 flex items-center justify-center text-sage group-hover:bg-sage group-hover:text-white transition-colors duration-300">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <span className="font-serif text-2xl font-semibold tracking-tight text-charcoal block leading-none">
              Dra. Clara Mendes
            </span>
            <span className="text-[10px] uppercase tracking-[0.22em] text-charcoal-muted font-medium">
              Estética & Bem-Estar
            </span>
          </div>
        </a>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-charcoal-muted">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-sage transition-colors relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1.5px] after:bg-sage hover:after:w-full after:transition-all after:duration-300"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA & Mobile Toggle */}
        <div className="flex items-center gap-3">
          <motion.a
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            href="#agendamento"
            className="hidden sm:inline-flex items-center gap-2 bg-sage hover:bg-sage-dark text-white text-sm font-medium px-5 py-2.5 rounded-full transition-colors shadow-sm hover:shadow"
          >
            <span>Agendar Avaliação</span>
            <ArrowUpRight className="w-4 h-4" />
          </motion.a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            className="md:hidden p-2 rounded-lg text-charcoal hover:bg-stone-200/50 transition-colors"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden overflow-hidden bg-cream border-b border-stone-200 px-6"
          >
            <div className="py-5 space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block text-base font-medium text-charcoal hover:text-sage transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#agendamento"
                onClick={() => setMobileOpen(false)}
                className="block w-full text-center bg-sage hover:bg-sage-dark text-white font-medium py-3 rounded-full mt-2 transition-colors"
              >
                Agendar 1ª Avaliação Gratuita
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

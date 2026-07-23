import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Landmark, Compass, Shield, Phone, FileText, ChevronRight, Globe } from 'lucide-react';

interface NavbarProps {
  onOpenQuote: () => void;
  activeSection: string;
}

export default function Navbar({ onOpenQuote, activeSection }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showBanner, setShowBanner] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Accueil', href: '#accueil' },
    { name: 'Services', href: '#services' },
    { name: 'Secteurs', href: '#secteurs' },
    { name: 'Solutions', href: '#solutions' },
    { name: 'À Propos', href: '#about' },
    { name: 'Nos partenaires', href: '#racm' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleLinkClick = (href: string) => {
    setIsOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Top Announcement Banner (Matches the reference top bar) */}
      <AnimatePresence>
        {showBanner && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="bg-[#0C1E17] text-white text-[11px] sm:text-xs py-2 px-4 relative z-50 flex items-center justify-center border-b border-white/10"
          >
            <div className="flex items-center gap-2 text-center max-w-5xl">
              <span className="text-[#F4E8E1] font-light">
                Devenez partenaire <strong className="font-bold text-white">Efficient Technology</strong> et bénéficiez d'un audit de flotte 100% gratuit au Maroc !
              </span>
              <button
                onClick={onOpenQuote}
                className="underline underline-offset-4 font-bold text-white hover:text-[#C5A880] transition-colors ml-1 cursor-pointer shrink-0"
              >
                Demander une étude
              </button>
            </div>
            <button
              onClick={() => setShowBanner(false)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-white/70 hover:text-white p-1 rounded-full hover:bg-white/10 transition-colors"
              aria-label="Fermer le bandeau"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <header
        id="navbar-header"
        className={`fixed left-0 w-full z-40 transition-all duration-500 ${
          showBanner ? 'top-[33px]' : 'top-0'
        } ${
          isScrolled
            ? 'bg-[#10241C]/95 backdrop-blur-md border-b border-[#C5A880]/20 py-3 shadow-lg text-white'
            : 'bg-gradient-to-b from-black/80 via-black/40 to-transparent py-5 text-white'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo Brand */}
          <a
            id="brand-logo"
            href="#accueil"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('#accueil');
            }}
            className="flex items-center gap-3 select-none group"
          >
            {/* Elegant Monogram */}
            <div className="shrink-0 text-white group-hover:text-[#C5A880] transition-colors duration-300">
              <svg className="w-8 h-8" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="11" strokeLinecap="square">
                <path d="M25 25 V75" />
                <path d="M25 25 H75" />
                <path d="M25 50 H55" />
                <path d="M25 75 H55" />
                <path d="M65 25 V75" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="font-sans text-sm md:text-base font-black tracking-wider text-white leading-none group-hover:text-[#C5A880] transition-colors duration-300">
                EFFICIENT
              </span>
              <span className="font-sans text-[10px] md:text-[11px] font-medium text-[#C5A880] tracking-[0.22em] leading-tight mt-0.5">
                TECHNOLOGY
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav id="desktop-nav" className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.slice(1);
              return (
                <a
                  id={`nav-link-${link.name.toLowerCase()}`}
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.href);
                  }}
                  className={`relative text-xs uppercase tracking-widest font-medium transition-colors duration-300 py-1 ${
                    isActive
                      ? 'text-[#C5A880] font-bold'
                      : 'text-white/85 hover:text-[#C5A880]'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.span
                      layoutId="activeUnderline"
                      className="absolute left-0 bottom-0 w-full h-[2px] bg-[#C5A880]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Desktop Action & Language Switcher */}
          <div className="hidden lg:flex items-center gap-4">
            <div className="flex items-center gap-1 text-xs text-white/80 hover:text-white transition-colors cursor-pointer mr-2">
              <Globe className="w-4 h-4 text-[#C5A880]" />
              <span className="font-mono text-[11px] uppercase">FR</span>
            </div>

            <button
              id="desktop-devis-btn"
              onClick={onOpenQuote}
              className="relative overflow-hidden px-5 py-2.5 bg-white text-black hover:bg-slate-100 font-bold rounded-full flex items-center justify-center gap-2 group transition-all duration-300 shadow-md text-xs uppercase tracking-wider"
            >
              <span>Devis Gratuit</span>
              <ChevronRight className="w-3.5 h-3.5 text-black group-hover:translate-x-1 transition-transform duration-300" />
            </button>
          </div>

          {/* Mobile Menu Trigger Button */}
          <button
            id="mobile-menu-trigger"
            onClick={() => setIsOpen(!isOpen)}
            className="flex lg:hidden p-1.5 text-white hover:text-[#C5A880] transition-colors focus:outline-none"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu-overlay"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className={`fixed inset-0 ${showBanner ? 'top-[95px]' : 'top-[60px]'} bg-[#10241C] text-white z-40 lg:hidden flex flex-col justify-between p-8 border-t border-[#C5A880]/20`}
          >
            <div className="flex flex-col gap-6 mt-4">
              {navLinks.map((link, i) => (
                <motion.a
                  id={`mobile-nav-link-${link.name.toLowerCase()}`}
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.href);
                  }}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="text-lg font-serif tracking-wider text-white hover:text-[#C5A880] transition-colors flex items-center justify-between border-b border-[#C5A880]/15 pb-2"
                >
                  <span>{link.name}</span>
                  <ChevronRight className="w-4 h-4 text-[#C5A880]" />
                </motion.a>
              ))}
            </div>

            <motion.div
              id="mobile-menu-footer"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="flex flex-col gap-4 mt-8"
            >
              <button
                id="mobile-devis-btn"
                onClick={() => {
                  setIsOpen(false);
                  onOpenQuote();
                }}
                className="w-full py-4 bg-white text-black rounded-full flex items-center justify-center gap-2 font-bold group hover:bg-slate-100 transition-colors shadow-md"
              >
                <span className="text-sm uppercase tracking-widest">
                  Demander un Devis Gratuit
                </span>
                <ChevronRight className="w-4 h-4 text-black" />
              </button>

              <div className="flex flex-col items-center gap-1 text-center text-xs text-[#C5A880] font-mono mt-4">
                <span className="font-bold tracking-wider">CASABLANCA, MAROC</span>
                <span className="text-white/80">TEL : +212 646-182631</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}


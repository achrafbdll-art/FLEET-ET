import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SERVICES_DATA } from '../data';
import telematicsHeroBg from '../assets/images/telematics_hero_bg_1784657798321.jpg';
import { 
  Compass, Gauge, FileText, Map, BarChart3, Fuel, 
  ArrowUpRight, CheckCircle2, X, ChevronRight, Tag, Calendar
} from 'lucide-react';

interface ServicesProps {
  onOpenQuote?: () => void;
}

export default function Services({ onOpenQuote }: ServicesProps) {
  const [selectedServiceIndex, setSelectedServiceIndex] = useState<number | null>(null);

  const renderIcon = (title: string) => {
    const t = title.toLowerCase();
    if (t.includes('géolocalisation')) {
      return <Compass className="w-12 h-12 md:w-14 md:h-14 text-[#0284C7] stroke-[1.5]" />;
    }
    if (t.includes('éco-conduite')) {
      return <Gauge className="w-12 h-12 md:w-14 md:h-14 text-[#0284C7] stroke-[1.5]" />;
    }
    if (t.includes('carnet')) {
      return <Calendar className="w-12 h-12 md:w-14 md:h-14 text-[#0284C7] stroke-[1.5]" />;
    }
    if (t.includes('geofencing')) {
      return <Map className="w-12 h-12 md:w-14 md:h-14 text-[#0284C7] stroke-[1.5]" />;
    }
    if (t.includes('rapport')) {
      return <BarChart3 className="w-12 h-12 md:w-14 md:h-14 text-[#0284C7] stroke-[1.5]" />;
    }
    if (t.includes('carburant')) {
      return <Tag className="w-12 h-12 md:w-14 md:h-14 text-[#0284C7] stroke-[1.5]" />;
    }
    return <Fuel className="w-12 h-12 md:w-14 md:h-14 text-[#0284C7] stroke-[1.5]" />;
  };

  const activeService = selectedServiceIndex !== null ? SERVICES_DATA[selectedServiceIndex] : null;

  return (
    <section id="services" className="relative py-24 bg-[#0A1612] text-white overflow-hidden border-t border-sky-900/20">
      {/* Background dark sky blue atmospheric image overlay */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <img
          src={telematicsHeroBg}
          alt="Atmospheric Background"
          className="w-full h-full object-cover filter brightness-75 contrast-125"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A1612] via-[#0A1612]/90 to-[#0A1612]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Top Control Bar matching screenshot */}
        <div className="flex flex-wrap items-center gap-4 mb-10">
          <button
            onClick={() => onOpenQuote?.()}
            className="bg-white text-black font-bold px-6 py-3 rounded-full hover:bg-slate-100 transition-all shadow-lg flex items-center gap-2 text-xs uppercase tracking-wider cursor-pointer"
          >
            <span>Étude & Devis Technique Gratuit</span>
            <ArrowUpRight className="w-4 h-4 text-black" />
          </button>

          <a
            href="#solutions"
            className="text-white font-semibold hover:text-[#38BDF8] underline underline-offset-8 transition-colors flex items-center gap-1.5 text-xs uppercase tracking-wider px-3 py-2"
          >
            <span>En savoir plus</span>
            <ArrowUpRight className="w-4 h-4 text-[#38BDF8]" />
          </a>
        </div>

        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <span className="text-[10px] font-mono tracking-[0.25em] text-[#38BDF8] uppercase block mb-2 font-bold">
              TECHNOLOGIES DE POINTE
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-white tracking-tight leading-tight">
              Nos services d’ingénierie <br className="hidden sm:block" />
              et d’optimisation mobile
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-sky-100/90 max-w-md font-light leading-relaxed">
            Grâce à nos capteurs avancés et nos serveurs souverains sécurisés, nous transformons les mouvements de votre flotte en données décisionnelles d'une précision chirurgicale.
          </p>
        </div>

        {/* Services Cards Grid - Styled with soft sky blue cards (#E0F2FE), bold titles & bottom line icons */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES_DATA.map((service, index) => {
            return (
              <motion.div
                key={service.title}
                id={`service-card-${index}`}
                onClick={() => setSelectedServiceIndex(index)}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="cursor-pointer bg-[#E0F2FE] text-[#0C4A6E] p-7 sm:p-8 rounded-2xl flex flex-col justify-between min-h-[230px] sm:min-h-[250px] shadow-lg hover:shadow-2xl hover:bg-[#BAE6FD] transition-all duration-300 relative group overflow-hidden border border-sky-200/50"
              >
                {/* Title at top */}
                <div>
                  <h3 className="text-lg sm:text-xl font-bold font-sans text-[#0C4A6E] leading-snug tracking-tight mb-2 group-hover:text-[#0284C7]">
                    {service.title}
                  </h3>
                  <p className="text-xs text-[#0C4A6E]/80 font-light leading-relaxed line-clamp-2">
                    {service.description}
                  </p>
                </div>

                {/* Bottom line-art icon & click indicator */}
                <div className="mt-8 flex items-end justify-between">
                  <div className="transform group-hover:scale-105 transition-transform duration-300">
                    {renderIcon(service.title)}
                  </div>
                  <div className="flex items-center gap-1 text-[10px] font-mono tracking-wider font-bold text-[#0284C7] group-hover:text-[#0369A1] transition-colors uppercase">
                    <span>Détails</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>

      {/* Modal Popup for Service Details */}
      <AnimatePresence>
        {activeService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="bg-[#FAF8F5] text-[#0C4A6E] border border-sky-300 max-w-xl w-full p-6 sm:p-8 rounded-2xl shadow-2xl relative"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedServiceIndex(null)}
                className="absolute top-4 right-4 p-2 text-sky-900/60 hover:text-sky-950 bg-black/5 hover:bg-black/10 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-[#E0F2FE] rounded-xl border border-sky-200">
                  {renderIcon(activeService.title)}
                </div>
                <div>
                  <span className="text-[9px] font-mono tracking-widest text-[#0284C7] uppercase font-bold">
                    SERVICE TÉLÉMATIQUE
                  </span>
                  <h3 className="text-xl font-serif font-bold text-[#0C4A6E]">
                    {activeService.title}
                  </h3>
                </div>
              </div>

              <p className="text-sm text-sky-900/80 font-light mb-6 border-b border-sky-100 pb-4">
                {activeService.description}
              </p>

              <div className="space-y-3 mb-8">
                <span className="text-[10px] font-mono tracking-wider text-[#0284C7] uppercase font-bold block mb-2">
                  CARACTÉRISTIQUES D'INGÉNIERIE :
                </span>
                {activeService.points.map((point, idx) => (
                  <div key={idx} className="flex items-start gap-3 bg-white p-3 border border-sky-100 rounded-lg shadow-sm">
                    <CheckCircle2 className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" />
                    <span className="text-xs text-[#0C4A6E] font-normal leading-relaxed">{point}</span>
                  </div>
                ))}
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  onClick={() => setSelectedServiceIndex(null)}
                  className="px-5 py-2.5 text-xs font-mono uppercase text-[#0C4A6E]/70 hover:text-[#0C4A6E]"
                >
                  Fermer
                </button>
                <button
                  onClick={() => {
                    setSelectedServiceIndex(null);
                    onOpenQuote?.();
                  }}
                  className="bg-[#0284C7] text-white px-6 py-2.5 rounded-lg text-xs font-mono uppercase font-bold hover:bg-[#0369A1] transition-all shadow-md flex items-center gap-2"
                >
                  <span>Demander une démonstration</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}


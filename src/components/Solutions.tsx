import React from 'react';
import { motion } from 'motion/react';
import { SOLUTIONS_DATA } from '../data';
import telematicsHeroBg from '../assets/images/telematics_hero_bg_1784657798321.jpg';
import { Check, Calendar, ChevronRight, Sparkles } from 'lucide-react';

interface SolutionsProps {
  onSelectSolution: (solutionName: string) => void;
}

export default function Solutions({ onSelectSolution }: SolutionsProps) {
  return (
    <section id="solutions" className="relative py-24 bg-[#0A1612] text-white overflow-hidden border-t border-sky-900/20">
      {/* Background dark atmospheric image overlay */}
      <div className="absolute inset-0 opacity-15 pointer-events-none">
        <img
          src={telematicsHeroBg}
          alt="Atmospheric Background"
          className="w-full h-full object-cover filter brightness-75 contrast-125"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A1612] via-[#0A1612]/90 to-[#0A1612]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[10px] font-mono tracking-[0.25em] text-[#38BDF8] uppercase block mb-2 font-bold">
            ARCHITECTURES DE FLOTTE
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-white tracking-tight mb-4 leading-tight">
            Trois configurations adaptées <br className="hidden sm:block" />
            à votre échelle opérationnelle
          </h2>
          <p className="text-xs sm:text-sm text-sky-100/90 font-light leading-relaxed max-w-xl mx-auto">
            De la géolocalisation agile au déploiement télématique de grande envergure avec support d'élite 24/7 et formation sur simulateur mobile.
          </p>
        </div>

        {/* Solutions Cards Grid */}
        <div className="grid lg:grid-cols-3 gap-8 items-stretch">
          {SOLUTIONS_DATA.map((sol) => {
            return (
              <motion.div
                key={sol.id}
                id={`solution-card-${sol.id}`}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3 }}
                className={`relative flex flex-col justify-between p-8 sm:p-9 rounded-2xl transition-all duration-300 shadow-xl overflow-hidden ${
                  sol.popular 
                    ? 'bg-[#E0F2FE] text-[#0C4A6E] ring-2 ring-[#38BDF8] shadow-2xl scale-[1.02]' 
                    : 'bg-[#E0F2FE] text-[#0C4A6E] border border-sky-200/60 hover:shadow-2xl'
                }`}
              >
                {sol.popular && (
                  <div className="absolute top-0 right-0 bg-[#0284C7] text-white text-[10px] font-mono font-bold tracking-widest uppercase px-4 py-1.5 rounded-bl-xl shadow-md flex items-center gap-1.5">
                    <Sparkles className="w-3 h-3 text-sky-200" />
                    <span>RECOMMANDÉ</span>
                  </div>
                )}

                <div>
                  {/* Badge & Name */}
                  <div className="mb-6">
                    <span className="text-[10px] font-mono tracking-widest text-[#0284C7] uppercase font-bold block mb-1">
                      {sol.badge}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-sans font-bold text-[#0C4A6E] tracking-tight">
                      {sol.name}
                    </h3>
                  </div>

                  {/* Contract Term info */}
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#0284C7]/10 rounded-lg border border-[#0284C7]/20 mb-6">
                    <Calendar className="w-3.5 h-3.5 text-[#0284C7]" />
                    <span className="text-[11px] font-mono text-[#0369A1] uppercase tracking-wider font-bold">
                      {sol.contractTerm}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-xs text-[#0C4A6E]/80 leading-relaxed font-light mb-6 pb-6 border-b border-sky-200">
                    {sol.description}
                  </p>

                  {/* Recommended context / Profil Idéal */}
                  <div className="mb-6">
                    <span className="text-[10px] font-mono tracking-widest text-[#0284C7] uppercase font-bold block mb-2">
                      Profil Idéal
                    </span>
                    <p className="text-xs text-[#0C4A6E] bg-white/90 p-3.5 rounded-xl border border-sky-200/80 font-normal leading-relaxed shadow-sm">
                      {sol.recommendedFor}
                    </p>
                  </div>

                  {/* Features Checklist */}
                  <div className="space-y-3 mb-8">
                    <span className="text-[10px] font-mono tracking-widest text-[#0284C7] uppercase font-bold block mb-1">
                      Fonctionnalités Incluses
                    </span>
                    {sol.features.map((feat) => (
                      <div key={feat} className="flex items-start gap-2.5">
                        <div className="p-0.5 bg-[#0284C7] text-white rounded-full mt-0.5 shrink-0">
                          <Check className="w-3 h-3 stroke-[2.5]" />
                        </div>
                        <span className="text-xs text-[#0C4A6E] font-medium leading-snug">
                          {feat}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card CTA */}
                <button
                  id={`solution-btn-${sol.id}`}
                  onClick={() => onSelectSolution(sol.name)}
                  className={`w-full py-4 rounded-full font-bold text-xs uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 group shadow-md cursor-pointer ${
                    sol.popular
                      ? 'bg-[#0284C7] hover:bg-[#0369A1] text-white'
                      : 'bg-[#0C4A6E] hover:bg-[#0284C7] text-white'
                  }`}
                >
                  <span>Configurer & Demander un tarif</span>
                  <ChevronRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform duration-300" />
                </button>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}


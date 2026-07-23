import React from 'react';
import { motion } from 'motion/react';
import { HISTORY_TIMELINE } from '../data';
import racmVintageCars from '../assets/images/racm_vintage_cars_1784662553011.jpg';
import { Check, ShieldCheck, Compass, HeartHandshake } from 'lucide-react';

export default function About() {
  const values = [
    { name: 'Efficience', desc: 'Maximiser vos ressources, rationaliser les trajets et économiser du carburant.' },
    { name: 'Confiance', desc: 'Une transparence absolue, des serveurs sécurisés et un accompagnement durable.' },
    { name: 'Conformité', desc: 'Des solutions réglementaires strictes répondant aux exigences nationales.' },
    { name: 'Responsabilité', desc: 'Sensibiliser à l’éco-conduite et réduire l’empreinte carbone de vos flottes.' },
  ];

  return (
    <section id="about" className="py-24 bg-[#FAF8F5] text-[#0C4A6E] relative overflow-hidden border-t border-sky-100">
      
      {/* Moroccan Zellij Geometric Lattice Pattern Background */}
      <div className="absolute inset-0 pointer-events-none opacity-20 z-0 overflow-hidden">
        <svg className="w-full h-full" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="zellij-grid-about" width="120" height="80" patternUnits="userSpaceOnUse">
              <path
                d="M0 0 H120 M0 20 H120 M0 40 H120 M0 60 H120 M0 80 H120
                   M0 0 V80 M20 0 V80 M40 0 V80 M60 0 V80 M80 0 V80 M100 0 V80 M120 0 V80"
                fill="none"
                stroke="#0284C7"
                strokeWidth="1"
              />
              <rect x="5" y="5" width="10" height="30" fill="none" stroke="#0284C7" strokeWidth="1.5" />
              <rect x="25" y="25" width="10" height="30" fill="none" stroke="#0284C7" strokeWidth="1.5" />
              <rect x="45" y="5" width="10" height="30" fill="none" stroke="#0284C7" strokeWidth="1.5" />
              <rect x="65" y="25" width="10" height="30" fill="none" stroke="#0284C7" strokeWidth="1.5" />
              <rect x="85" y="5" width="10" height="30" fill="none" stroke="#0284C7" strokeWidth="1.5" />
              <rect x="105" y="25" width="10" height="30" fill="none" stroke="#0284C7" strokeWidth="1.5" />

              <rect x="25" y="5" width="10" height="10" fill="none" stroke="#0284C7" strokeWidth="1.5" />
              <rect x="65" y="5" width="10" height="10" fill="none" stroke="#0284C7" strokeWidth="1.5" />
              <rect x="105" y="5" width="10" height="10" fill="none" stroke="#0284C7" strokeWidth="1.5" />

              <rect x="5" y="45" width="10" height="30" fill="none" stroke="#0284C7" strokeWidth="1.5" />
              <rect x="25" y="65" width="10" height="10" fill="none" stroke="#0284C7" strokeWidth="1.5" />
              <rect x="45" y="45" width="10" height="30" fill="none" stroke="#0284C7" strokeWidth="1.5" />
              <rect x="65" y="65" width="10" height="10" fill="none" stroke="#0284C7" strokeWidth="1.5" />
              <rect x="85" y="45" width="10" height="30" fill="none" stroke="#0284C7" strokeWidth="1.5" />
              <rect x="105" y="65" width="10" height="10" fill="none" stroke="#0284C7" strokeWidth="1.5" />
            </pattern>

            <linearGradient id="zellij-fade-about" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
              <stop offset="60%" stopColor="#FFFFFF" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.0" />
            </linearGradient>

            <mask id="zellij-mask-about">
              <rect width="100%" height="100%" fill="url(#zellij-fade-about)" />
            </mask>
          </defs>

          <rect width="100%" height="100%" fill="url(#zellij-grid-about)" mask="url(#zellij-mask-about)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section 1: History and Pitch */}
        <div className="grid lg:grid-cols-12 gap-12 items-start mb-24">
          <div className="lg:col-span-6">
            <span className="text-[10px] font-mono tracking-[0.25em] text-[#0284C7] uppercase block mb-3 font-bold">
              NOTRE TRAJECTOIRE
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#0C4A6E] tracking-tight mb-6 leading-tight">
              Depuis 2007, l'innovation <br />
              au service de la performance
            </h2>
            <p className="text-xs sm:text-sm text-[#0C4A6E]/80 leading-relaxed font-light mb-4">
              Chez <strong className="font-semibold text-[#0C4A6E]">Efficient Technology</strong>, nous croyons que la technologie n’a de valeur que si elle est au service de la performance humaine et de la sécurité routière. Depuis notre création à Casablanca, nous avons fait de la télématique embarquée un levier stratégique pour nos partenaires.
            </p>
            <p className="text-xs sm:text-sm text-[#0C4A6E]/80 leading-relaxed font-light">
              Au-delà des simples outils de tracking, nous investissons continuellement dans l’accompagnement. Notre centre de formation routière, renforcé par un autocar mobile équipé d’un simulateur de conduite de pointe, illustre notre volonté d'allier outils digitaux et compétences humaines durables.
            </p>

            {/* Values Grid - Light Sky Blue Cards */}
            <div className="grid sm:grid-cols-2 gap-4 mt-10">
              {values.map((val) => (
                <div key={val.name} className="flex gap-3 bg-[#E0F2FE] p-4 rounded-2xl border border-sky-200/70 shadow-sm">
                  <div className="p-1 bg-[#0284C7] text-white rounded-full h-fit mt-0.5 shrink-0">
                    <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                  </div>
                  <div>
                    <h4 className="text-xs font-sans font-bold uppercase tracking-wider text-[#0C4A6E] mb-1">
                      {val.name}
                    </h4>
                    <p className="text-xs text-[#0C4A6E]/80 leading-relaxed font-light">
                      {val.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Timeline */}
          <div className="lg:col-span-6 relative pl-6 md:pl-10 border-l-2 border-[#0284C7]/30 py-2">
            <span className="text-[10px] font-mono tracking-[0.25em] text-[#0284C7] uppercase block mb-8 font-bold">
              CHRONOLOGIE DE NOTRE SAVOIR-FAIRE
            </span>
            
            <div className="space-y-8 relative">
              {HISTORY_TIMELINE.map((time) => (
                <div key={time.year} className="relative pl-6 group">
                  {/* Timeline bullet */}
                  <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full border-2 border-[#0284C7] bg-white group-hover:bg-[#0284C7] transition-colors duration-300 flex items-center justify-center">
                    <div className="w-1.5 h-1.5 bg-[#0284C7] group-hover:bg-white rounded-full" />
                  </div>

                  <div className="bg-[#E0F2FE]/60 border border-sky-200/60 p-5 rounded-2xl hover:shadow-md transition-all duration-300">
                    <span className="text-lg sm:text-xl font-sans font-black text-[#0284C7] block mb-1">
                      {time.year}
                    </span>
                    <h4 className="text-xs font-sans font-bold uppercase text-[#0C4A6E] tracking-wide mb-2">
                      {time.title}
                    </h4>
                    <p className="text-xs text-[#0C4A6E]/80 leading-relaxed font-light">
                      {time.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Section 2: Partnerships and RACM (Royal Automobile Club Marocain) */}
        <div id="racm" className="relative p-8 md:p-12 bg-[#0A2239] text-white rounded-3xl border border-sky-900 shadow-2xl overflow-hidden">
          <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-gradient-to-bl from-[#0284C7]/20 to-transparent pointer-events-none" />
          
          <div className="grid lg:grid-cols-12 gap-8 relative z-10 items-center">
            
            <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-sky-800/80 pb-8 lg:pb-0 lg:pr-8 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-mono tracking-[0.25em] text-[#38BDF8] uppercase block mb-3 font-bold">
                  PARTENARIAT HISTORIQUE ET SÉCURITÉ
                </span>
                <h3 className="text-2xl sm:text-3xl font-serif font-bold mb-4 tracking-tight leading-tight text-white">
                  Royal Automobile <br />
                  Club Marocain (RACM)
                </h3>
                <p className="text-xs text-sky-100/90 leading-relaxed font-light mb-4">
                  Le RACM est une institution historique marocaine, engagée depuis <strong className="font-semibold text-white">1958</strong> dans la promotion de la sécurité routière, du développement du sport automobile et de la mobilité durable au Maroc.
                </p>
                <p className="text-xs text-sky-100/90 leading-relaxed font-light mb-6">
                  En partenariat avec <strong className="font-semibold text-[#38BDF8]">Efficient Technology</strong>, nous œuvrons ensemble pour la prévention routière et le déploiement d’options technologiques pionnières destinées aux conducteurs marocains.
                </p>
              </div>

              {/* Vintage Automobile Photo Card */}
              <div className="relative rounded-2xl overflow-hidden border border-sky-700/60 shadow-lg group">
                <img
                  src={racmVintageCars}
                  alt="Véhicule ancien du Royal Automobile Club Marocain"
                  className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A2239] via-[#0A2239]/40 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[10px] font-mono text-sky-200">
                  <span className="bg-[#0A2239]/80 backdrop-blur-md px-2.5 py-1 rounded-md border border-sky-600/50 uppercase tracking-wider font-semibold">
                    RACM • Depuis 1958
                  </span>
                  <span className="text-sky-300 font-sans italic">
                    Patrimoine & Sécurité
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 lg:pl-4 space-y-6">
              <span className="text-[10px] font-mono tracking-[0.25em] text-[#38BDF8] uppercase block mb-4 font-bold">
                PILIERS DE SÉCURITÉ ACTIVE
              </span>

              <div className="grid md:grid-cols-3 gap-4">
                
                {/* Point 1 */}
                <div className="flex flex-col bg-sky-950/60 p-4 rounded-xl border border-sky-800/60">
                  <div className="flex items-center gap-2 mb-2">
                    <ShieldCheck className="w-4 h-4 text-[#38BDF8]" />
                    <h4 className="text-xs font-sans font-bold tracking-wide text-white">Sécurité proactive</h4>
                  </div>
                  <p className="text-[11px] text-sky-100/80 leading-relaxed font-light">
                    Prévention des risques routiers grâce à l’intégration intelligente de la télématique embarquée.
                  </p>
                </div>

                {/* Point 2 */}
                <div className="flex flex-col bg-sky-950/60 p-4 rounded-xl border border-sky-800/60">
                  <div className="flex items-center gap-2 mb-2">
                    <Compass className="w-4 h-4 text-[#38BDF8]" />
                    <h4 className="text-xs font-sans font-bold tracking-wide text-white">Alerte Vitesse Réelle</h4>
                  </div>
                  <p className="text-[11px] text-sky-100/80 leading-relaxed font-light">
                    Déploiement de 'Route nationale', alertant instantanément de tout dépassement de vitesse.
                  </p>
                </div>

                {/* Point 3 */}
                <div className="flex flex-col bg-sky-950/60 p-4 rounded-xl border border-sky-800/60">
                  <div className="flex items-center gap-2 mb-2">
                    <HeartHandshake className="w-4 h-4 text-[#38BDF8]" />
                    <h4 className="text-xs font-sans font-bold tracking-wide text-white">Conduite éthique</h4>
                  </div>
                  <p className="text-[11px] text-sky-100/80 leading-relaxed font-light">
                    Sensibilisation active à l’éco-conduite et respect des règles déontologiques.
                  </p>
                </div>

              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

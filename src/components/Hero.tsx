import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Search, ChevronRight, Award, MapPin, Calendar, Users, ShieldCheck, Zap } from 'lucide-react';
import telematicsHeroBg from '../assets/images/telematics_hero_bg_1784657798321.jpg';
import carFleetAerial from '../assets/images/car_fleet_aerial_1784491232069.jpg';

interface HeroProps {
  onOpenQuote: () => void;
  onExploreSolutions: () => void;
}

export default function Hero({ onOpenQuote, onExploreSolutions }: HeroProps) {
  const [sectorFilter, setSectorFilter] = useState('');
  const [fleetSizeFilter, setFleetSizeFilter] = useState('');
  const [solutionTypeFilter, setSolutionTypeFilter] = useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onOpenQuote();
  };

  const stats = [
    { value: '15 000+', label: 'Véhicules Connectés', desc: 'Déployés sur le territoire marocain' },
    { value: '98%', label: 'Satisfaction Client', desc: 'Accompagnement dédié' },
    { value: '48H', label: 'Délai d’Installation', desc: 'Mise en place partout au Maroc' },
    { value: '36 Mois', label: 'Garantie Intégrale', desc: 'Tranquillité absolue' },
  ];

  return (
    <section id="accueil" className="relative pt-36 pb-20 md:pt-44 md:pb-28 bg-[#0A1612] text-white overflow-hidden min-h-[92vh] flex flex-col justify-between">
      
      {/* High-Impact Cinematic Dark Background Layer */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <motion.div
          animate={{
            scale: [1, 1.08, 1],
            opacity: [0.75, 0.9, 0.75]
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="w-full h-full absolute inset-0"
        >
          <img
            src={telematicsHeroBg}
            alt="Telematics Atmospheric Background"
            className="w-full h-full object-cover filter brightness-[0.55] contrast-125 saturate-125"
            referrerPolicy="no-referrer"
          />
        </motion.div>

        {/* Rich Gradient Vignette for Text Contrast & Luxury Vibe */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A1612] via-transparent to-[#0A1612]/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full my-auto">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Hero Text (Styled as in reference image) */}
          <div className="lg:col-span-8 flex flex-col items-start pt-4">
            
            {/* Soft Pink / Cream Brand Name Title (Matches "Numa" in screenshot) */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-3 mb-3"
            >
              <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-sans font-black tracking-tighter text-[#38BDF8] drop-shadow-[0_10px_20px_rgba(56,189,248,0.25)] leading-none">
                Efficient Technology
              </h2>
            </motion.div>

            {/* PIONNIER Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-md border border-white/20 rounded-full mb-6"
            >
              <Award className="w-3.5 h-3.5 text-[#C5A880]" />
              <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-white font-semibold">
                PIONNIER DE LA TÉLÉMATIQUE • DEPUIS 2007
              </span>
            </motion.div>

            {/* Main Statement Headline (Matches "We do the room. You do the city.") */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-sans font-black text-white leading-[1.05] tracking-tight mb-6 max-w-4xl"
            >
              We track the fleet. <br />
              <span className="text-[#F4E8E1] font-serif font-normal italic">You rule the road.</span>
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-sm md:text-base text-white/80 leading-relaxed max-w-2xl font-sans font-light"
            >
              L’acteur majeur de la télématique embarquée au Maroc depuis 2007, <strong className="font-semibold text-white">Efficient Technology</strong> accompagne les entreprises dans la digitalisation de leurs flottes, l’optimisation de leurs opérations mobiles et la réduction de leurs coûts.
            </motion.p>
          </div>

          {/* Floating Vehicle Graphic Card */}
          <div className="lg:col-span-4 hidden lg:flex justify-end items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="relative w-80 h-80 rounded-3xl overflow-hidden border-2 border-white/20 shadow-2xl group cursor-pointer"
              onClick={onOpenQuote}
            >
              <img
                src={carFleetAerial}
                alt="Flotte de véhicules connectés Efficient Technology"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-6 text-white">
                <span className="text-[10px] font-mono tracking-widest text-[#C5A880] uppercase font-bold">FLOTTE CONNECTÉE</span>
                <span className="text-base font-serif font-bold">Géolocalisation Maroc 24/7</span>
              </div>
            </motion.div>
          </div>

        </div>

        {/* Interactive Floating Quick Quote / Availability Bar (Signature Pill from Screenshot) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-12 md:mt-16 relative z-30"
        >
          <form
            onSubmit={handleSearchSubmit}
            className="bg-white text-slate-900 rounded-2xl md:rounded-full p-3 md:p-3.5 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.6)] border border-white/30 max-w-5xl mx-auto flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 md:gap-2"
          >
            {/* Field 1: Où / Secteur */}
            <div className="flex-1 px-4 py-2 border-b md:border-b-0 md:border-r border-slate-200/80 flex flex-col justify-center">
              <label className="text-[11px] font-bold uppercase tracking-wider text-slate-900 block font-mono">
                Secteur / Ville
              </label>
              <select
                value={sectorFilter}
                onChange={(e) => setSectorFilter(e.target.value)}
                className="w-full bg-transparent text-xs text-slate-600 focus:outline-none cursor-pointer font-light mt-0.5"
              >
                <option value="">Rechercher un secteur (BTP, Transport...)</option>
                <option value="logistique">Transport & Logistique</option>
                <option value="btp">BTP & Génie Civil</option>
                <option value="assistance">Assistance & Dépannage</option>
                <option value="medical">Distribution Médicale</option>
                <option value="energies">Énergies & Services</option>
              </select>
            </div>

            {/* Field 2: Quand / Taille Flotte */}
            <div className="flex-1 px-4 py-2 border-b md:border-b-0 md:border-r border-slate-200/80 flex flex-col justify-center">
              <label className="text-[11px] font-bold uppercase tracking-wider text-slate-900 block font-mono">
                Taille Flotte
              </label>
              <select
                value={fleetSizeFilter}
                onChange={(e) => setFleetSizeFilter(e.target.value)}
                className="w-full bg-transparent text-xs text-slate-600 focus:outline-none cursor-pointer font-light mt-0.5"
              >
                <option value="">Nombre de véhicules</option>
                <option value="1-5">1 à 5 véhicules</option>
                <option value="6-20">6 à 20 véhicules</option>
                <option value="21-50">21 à 50 véhicules</option>
                <option value="50+">Plus de 50 véhicules</option>
              </select>
            </div>

            {/* Field 3: Invités / Solution */}
            <div className="flex-1 px-4 py-2 flex flex-col justify-center">
              <label className="text-[11px] font-bold uppercase tracking-wider text-slate-900 block font-mono">
                Solution
              </label>
              <select
                value={solutionTypeFilter}
                onChange={(e) => setSolutionTypeFilter(e.target.value)}
                className="w-full bg-transparent text-xs text-slate-600 focus:outline-none cursor-pointer font-light mt-0.5"
              >
                <option value="">Type de balise / Service</option>
                <option value="fleettrack">Fleet'Track (Géolocalisation standard)</option>
                <option value="fleetpro">Fleet'Pro (Gestion carburant & CAN)</option>
                <option value="fleetstart">Fleet'Start (Formule légère)</option>
                <option value="ecodriving">Éco-conduite & Sécurité</option>
              </select>
            </div>

            {/* CTA Button (Matches "Voir la disponibilité") */}
            <button
              type="submit"
              id="hero-search-availability-btn"
              className="bg-black hover:bg-zinc-800 text-white font-bold text-xs uppercase tracking-wider px-8 py-4 rounded-xl md:rounded-full flex items-center justify-center gap-2.5 transition-all shadow-md shrink-0 cursor-pointer group"
            >
              <Search className="w-4 h-4 text-white group-hover:scale-110 transition-transform" />
              <span>Voir la disponibilité</span>
            </button>
          </form>
        </motion.div>

        {/* Bottom Stats Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-14 pt-8 border-t border-white/10"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat) => (
              <div
                key={stat.value}
                className="flex flex-col p-4 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl hover:border-white/20 transition-all duration-300"
              >
                <span className="text-2xl md:text-3xl font-serif font-bold text-white tracking-tight">
                  {stat.value}
                </span>
                <span className="text-[10px] font-mono font-semibold tracking-widest text-[#C5A880] uppercase mt-1">
                  {stat.label}
                </span>
                <span className="text-[11px] text-white/70 leading-relaxed mt-1 font-light">
                  {stat.desc}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}


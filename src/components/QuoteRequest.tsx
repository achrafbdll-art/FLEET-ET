import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Check, ArrowRight, ShieldCheck, Mail, PhoneCall, Building2 } from 'lucide-react';
import { QuoteRequest as QuoteRequestType } from '../types';

interface QuoteRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
  preSelectedSolution: string;
}

export default function QuoteRequest({ isOpen, onClose, preSelectedSolution }: QuoteRequestModalProps) {
  const [formData, setFormData] = useState<QuoteRequestType>({
    companyName: '',
    contactName: '',
    email: '',
    phone: '',
    fleetSize: '',
    solutions: preSelectedSolution ? [preSelectedSolution] : [],
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSolutionToggle = (solution: string) => {
    setFormData((prev) => {
      const exists = prev.solutions.includes(solution);
      if (exists) {
        return { ...prev, solutions: prev.solutions.filter((s) => s !== solution) };
      } else {
        return { ...prev, solutions: [...prev.solutions, solution] };
      }
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate premium submission
    setTimeout(() => {
      setLoading(false);
      setIsSubmitted(true);
    }, 1200);
  };

  const resetForm = () => {
    setFormData({
      companyName: '',
      contactName: '',
      email: '',
      phone: '',
      fleetSize: '',
      solutions: [],
      message: ''
    });
    setIsSubmitted(false);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div id="quote-modal-backdrop" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#10241C]/65 backdrop-blur-sm overflow-y-auto">
          <motion.div
            id="quote-modal-content"
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ duration: 0.4 }}
            className="relative w-full max-w-2xl bg-[#FAF8F5] border border-[#C5A880]/30 shadow-2xl p-6 md:p-10 text-[#10241C] max-h-[90vh] overflow-y-auto rounded-2xl"
          >
            {/* Close Button */}
            <button
              id="quote-modal-close"
              onClick={() => {
                resetForm();
                onClose();
              }}
              className="absolute top-4 right-4 p-2 text-[#10241C]/60 hover:text-[#C5A880] transition-colors focus:outline-none"
              aria-label="Fermer"
            >
              <X className="w-5 h-5" />
            </button>

            {!isSubmitted ? (
              <form id="quote-request-form" onSubmit={handleSubmit} className="space-y-6">
                
                {/* Header */}
                <div className="text-center pb-4 border-b border-[#C5A880]/15">
                  <span className="text-[9px] font-mono tracking-[0.3em] text-[#8E7C5D] uppercase block mb-1">
                    FORMULAIRE DE DEVIS EN LIGNE
                  </span>
                  <h3 className="text-2xl font-serif font-bold text-[#10241C]">
                    Étude Personnalisée Gratuite
                  </h3>
                  <p className="text-[11px] text-[#10241C]/60 font-light mt-1.5">
                    Remplissez ce formulaire d'analyse technique sous 60 secondes. Un ingénieur conseil prendra contact sous 48H.
                  </p>
                </div>

                {/* Grid Inputs */}
                <div className="grid md:grid-cols-2 gap-5">
                  
                  {/* Company Name */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="companyName" className="text-[10px] font-mono tracking-widest text-[#8E7C5D] uppercase font-semibold">
                      Nom de l'Entreprise *
                    </label>
                    <div className="relative">
                      <Building2 className="absolute left-3 top-3.5 w-4 h-4 text-[#C5A880]/60" />
                      <input
                        id="companyName"
                        type="text"
                        required
                        value={formData.companyName}
                        onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                        placeholder="Ex: Atlas Logistique"
                        className="w-full pl-10 pr-4 py-3 bg-white border border-[#C5A880]/20 hover:border-[#C5A880]/50 focus:border-[#C5A880] focus:ring-1 focus:ring-[#C5A880] rounded-none text-xs focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Contact Name */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="contactName" className="text-[10px] font-mono tracking-widest text-[#8E7C5D] uppercase font-semibold">
                      Nom complet du Responsable *
                    </label>
                    <input
                      id="contactName"
                      type="text"
                      required
                      value={formData.contactName}
                      onChange={(e) => setFormData({ ...formData, contactName: e.target.value })}
                      placeholder="Ex: Tarik Benjelloun"
                      className="w-full px-4 py-3 bg-white border border-[#C5A880]/20 hover:border-[#C5A880]/50 focus:border-[#C5A880] focus:ring-1 focus:ring-[#C5A880] rounded-none text-xs focus:outline-none"
                    />
                  </div>

                  {/* Professional Email */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="email" className="text-[10px] font-mono tracking-widest text-[#8E7C5D] uppercase font-semibold">
                      Email Professionnel *
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3.5 w-4 h-4 text-[#C5A880]/60" />
                      <input
                        id="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="Ex: contact@entreprise.ma"
                        className="w-full pl-10 pr-4 py-3 bg-white border border-[#C5A880]/20 hover:border-[#C5A880]/50 focus:border-[#C5A880] focus:ring-1 focus:ring-[#C5A880] rounded-none text-xs focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Phone Number */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="phone" className="text-[10px] font-mono tracking-widest text-[#8E7C5D] uppercase font-semibold">
                      Téléphone Direct *
                    </label>
                    <div className="relative">
                      <PhoneCall className="absolute left-3 top-3.5 w-4 h-4 text-[#C5A880]/60" />
                      <input
                        id="phone"
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="Ex: +212 661-XXXXXX"
                        className="w-full pl-10 pr-4 py-3 bg-white border border-[#C5A880]/20 hover:border-[#C5A880]/50 focus:border-[#C5A880] focus:ring-1 focus:ring-[#C5A880] rounded-none text-xs focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Fleet Size Dropdown */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="fleetSize" className="text-[10px] font-mono tracking-widest text-[#8E7C5D] uppercase font-semibold">
                      Taille de la Flotte *
                    </label>
                    <select
                      id="fleetSize"
                      required
                      value={formData.fleetSize}
                      onChange={(e) => setFormData({ ...formData, fleetSize: e.target.value })}
                      className="w-full px-4 py-3 bg-white border border-[#C5A880]/20 hover:border-[#C5A880]/50 focus:border-[#C5A880] focus:ring-1 focus:ring-[#C5A880] rounded-none text-xs focus:outline-none"
                    >
                      <option value="">Sélectionner une taille...</option>
                      <option value="1-5">1 à 5 véhicules</option>
                      <option value="6-20">6 à 20 véhicules</option>
                      <option value="21-50">21 à 50 véhicules</option>
                      <option value="51+">Plus de 50 véhicules</option>
                    </select>
                  </div>

                  {/* PreSelected Solution Indicator */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-mono tracking-widest text-[#8E7C5D] uppercase font-semibold">
                      Solutions souhaitées
                    </label>
                    <div className="flex flex-wrap gap-2 pt-1">
                      {['FLEET’START', 'FLEET’TRACK', 'FLEET’PRO'].map((solName) => {
                        const isChecked = formData.solutions.includes(solName);
                        return (
                          <button
                            id={`quote-sol-toggle-${solName.toLowerCase().replace(/[^a-z]/g, '')}`}
                            key={solName}
                            type="button"
                            onClick={() => handleSolutionToggle(solName)}
                            className={`px-3 py-1.5 border text-[10px] font-mono transition-all uppercase tracking-wider ${
                              isChecked
                                ? 'bg-[#10241C] border-[#C5A880] text-white'
                                : 'bg-white border-[#C5A880]/20 text-[#10241C]/70 hover:border-[#C5A880]/50'
                            }`}
                          >
                            {solName}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                </div>

                {/* Message Field */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="message" className="text-[10px] font-mono tracking-widest text-[#8E7C5D] uppercase font-semibold">
                    Détaillez vos besoins ou contraintes spécifiques
                  </label>
                  <textarea
                    id="message"
                    rows={3}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Ex: Nous souhaitons optimiser nos tournées de livraison frigorifique et suivre les ouvertures de portes de nos remorques."
                    className="w-full px-4 py-3 bg-white border border-[#C5A880]/20 hover:border-[#C5A880]/50 focus:border-[#C5A880] focus:ring-1 focus:ring-[#C5A880] rounded-none text-xs focus:outline-none"
                  />
                </div>

                {/* Regulatory Privacy notice */}
                <div className="flex items-start gap-2 text-[9.5px] text-[#10241C]/60 leading-normal bg-[#FAF8F5] p-3 border border-dashed border-[#C5A880]/20">
                  <ShieldCheck className="w-4 h-4 text-[#C5A880] shrink-0 mt-0.5" />
                  <span>
                    Efficient Technology traite vos données conformément à la Loi 09-08 de protection des données personnelles au Maroc. Vos données sont exclusivement destinées à l’élaboration de votre proposition tarifaire.
                  </span>
                </div>

                {/* Submit Action */}
                <button
                  id="quote-submit-btn"
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 bg-[#0284C7] hover:bg-[#0369A1] disabled:bg-[#0284C7]/50 text-white font-bold text-xs uppercase tracking-widest rounded-full flex items-center justify-center gap-3 transition-colors duration-300 shadow-md cursor-pointer"
                >
                  {loading ? (
                    <span>Transmission sécurisée...</span>
                  ) : (
                    <>
                      <span>Transmettre ma demande d'étude</span>
                      <ArrowRight className="w-4 h-4 text-white" />
                    </>
                  )}
                </button>

              </form>
            ) : (
              /* Success Screen */
              <motion.div
                id="quote-success-view"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-12 px-6 flex flex-col items-center text-center space-y-6"
              >
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 mb-2 border border-emerald-200">
                  <Check className="w-8 h-8" />
                </div>

                <h3 className="text-2xl font-serif font-bold text-[#10241C]">
                  Demande Transmise avec Succès
                </h3>

                <p className="text-xs md:text-sm text-[#10241C]/75 leading-relaxed max-w-md font-light">
                  M. / Mme. <strong className="font-semibold">{formData.contactName}</strong>, nous vous remercions de votre intérêt pour <strong className="font-semibold text-[#10241C]">Efficient Technology</strong>.
                </p>

                <div className="p-4 bg-[#10241C]/5 border border-[#C5A880]/20 text-left w-full max-w-md space-y-2 text-xs">
                  <div className="flex justify-between border-b border-[#C5A880]/10 pb-1.5">
                    <span className="text-[#8E7C5D] font-mono text-[10px] uppercase">RÉFÉRENCE DOSSIER</span>
                    <span className="font-mono text-[10px] font-bold text-[#10241C]">#ET-{Math.floor(100000 + Math.random() * 900000)}</span>
                  </div>
                  <div className="flex justify-between border-b border-[#C5A880]/10 pb-1.5">
                    <span className="text-[#8E7C5D] font-mono text-[10px] uppercase">ENTREPRISE</span>
                    <span className="font-semibold text-[#10241C]">{formData.companyName}</span>
                  </div>
                  <div className="flex justify-between border-b border-[#C5A880]/10 pb-1.5">
                    <span className="text-[#8E7C5D] font-mono text-[10px] uppercase">CHAMP D'ÉTUDE</span>
                    <span className="font-semibold text-[#10241C]">{formData.solutions.join(', ') || 'Toutes Solutions'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#8E7C5D] font-mono text-[10px] uppercase">DÉLAI DE TRAITEMENT</span>
                    <span className="font-semibold text-emerald-700">Moins de 48 Heures</span>
                  </div>
                </div>

                <p className="text-[11px] text-[#10241C]/60 leading-normal max-w-sm font-light">
                  Un email de confirmation sécurisé a été adressé à <strong className="font-medium text-[#10241C]">{formData.email}</strong>. Notre ingénieur d'affaires étudie d'ores et déjà les dimensions de votre parc.
                </p>

                <button
                  id="quote-success-close-btn"
                  onClick={() => {
                    resetForm();
                    onClose();
                  }}
                  className="px-8 py-3 bg-[#10241C] hover:bg-[#18372B] text-white text-xs font-mono uppercase tracking-widest rounded-full transition-colors cursor-pointer"
                >
                  Fermer la vitrine
                </button>
              </motion.div>
            )}

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

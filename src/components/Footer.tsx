import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, MapPin, Phone, Mail, Printer, Shield } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="footer-section" className="bg-[#0A1612] text-white pt-20 pb-12 border-t border-sky-900/30 relative overflow-hidden">
      {/* Subtle abstract background blue light */}
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-gradient-to-tl from-[#0284C7]/15 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Top Footer Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-sky-800/60">
          
          {/* Col 1: Brand Info */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="font-serif text-xl font-bold tracking-wider text-white">
                  EFFICIENT
                </span>
                <span className="font-serif text-sm font-light text-[#38BDF8] tracking-widest">
                  TECHNOLOGY
                </span>
              </div>
              <span className="text-[9px] font-mono tracking-[0.25em] text-[#38BDF8] uppercase mt-0.5 font-bold">
                TELEMATICS ELITE • EST. 2007
              </span>
            </div>

            <p className="text-xs text-sky-100/80 leading-relaxed font-light max-w-sm">
              Depuis 2007, Efficient Technology est le leader de la télématique de précision et de la géolocalisation intelligente au Maroc. Nous façonnons les outils de transport responsable de demain.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              <a
                id="footer-social-facebook"
                href="https://web.facebook.com/efficienttechnologyMA/?_rdc=1&_rdr"
                target="_blank"
                referrerPolicy="no-referrer"
                rel="noopener noreferrer"
                className="p-2.5 bg-sky-950/80 border border-sky-800/80 hover:border-[#38BDF8] text-sky-200 hover:text-[#38BDF8] hover:bg-[#0284C7]/20 transition-all rounded-xl shadow-sm"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                id="footer-social-twitter"
                href="https://x.com/efficienttechma"
                target="_blank"
                referrerPolicy="no-referrer"
                rel="noopener noreferrer"
                className="p-2.5 bg-sky-950/80 border border-sky-800/80 hover:border-[#38BDF8] text-sky-200 hover:text-[#38BDF8] hover:bg-[#0284C7]/20 transition-all rounded-xl shadow-sm"
                aria-label="Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                id="footer-social-instagram"
                href="https://www.instagram.com/efficient_technology/?hl=en"
                target="_blank"
                referrerPolicy="no-referrer"
                rel="noopener noreferrer"
                className="p-2.5 bg-sky-950/80 border border-sky-800/80 hover:border-[#38BDF8] text-sky-200 hover:text-[#38BDF8] hover:bg-[#0284C7]/20 transition-all rounded-xl shadow-sm"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                id="footer-social-linkedin"
                href="https://ma.linkedin.com/company/efficient-technologymaroc"
                target="_blank"
                referrerPolicy="no-referrer"
                rel="noopener noreferrer"
                className="p-2.5 bg-sky-950/80 border border-sky-800/80 hover:border-[#38BDF8] text-sky-200 hover:text-[#38BDF8] hover:bg-[#0284C7]/20 transition-all rounded-xl shadow-sm"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Solutions Links */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-mono font-bold tracking-widest uppercase text-[#38BDF8]">
              Solutions
            </h4>
            <ul className="space-y-2.5 text-xs text-sky-100/80 font-light">
              <li>
                <a id="footer-link-fleetstart" href="#solutions" className="hover:text-[#38BDF8] transition-colors">
                  Fleet’Start
                </a>
              </li>
              <li>
                <a id="footer-link-fleettrack" href="#solutions" className="hover:text-[#38BDF8] transition-colors">
                  Fleet’Track (12m)
                </a>
              </li>
              <li>
                <a id="footer-link-fleetpro" href="#solutions" className="hover:text-[#38BDF8] transition-colors">
                  Fleet’Pro (36m)
                </a>
              </li>
              <li>
                <a id="footer-link-racm" href="#racm" className="hover:text-[#38BDF8] transition-colors">
                  Option RACM
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Sectors Links */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-mono font-bold tracking-widest uppercase text-[#38BDF8]">
              Secteurs
            </h4>
            <ul className="space-y-2.5 text-xs text-sky-100/80 font-light">
              <li>
                <a id="footer-link-sector-log" href="#secteurs" className="hover:text-[#38BDF8] transition-colors">
                  Logistique & Distribution
                </a>
              </li>
              <li>
                <a id="footer-link-sector-btp" href="#secteurs" className="hover:text-[#38BDF8] transition-colors">
                  BTP & Chantiers
                </a>
              </li>
              <li>
                <a id="footer-link-sector-assist" href="#secteurs" className="hover:text-[#38BDF8] transition-colors">
                  Assistance Routière
                </a>
              </li>
              <li>
                <a id="footer-link-sector-energy" href="#secteurs" className="hover:text-[#38BDF8] transition-colors">
                  Énergies & Environnement
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact Information */}
          <div id="footer-contact-info" className="lg:col-span-4 space-y-4">
            <h4 className="text-xs font-mono font-bold tracking-widest uppercase text-[#38BDF8]">
              Siège Social & Contact
            </h4>
            <ul className="space-y-3.5 text-xs text-sky-100/80 font-light">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                <a
                  id="footer-address-link"
                  href="https://maps.app.goo.gl/mQSUjJ1YddqQ1AWs5"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-[#38BDF8] transition-colors leading-relaxed"
                >
                  5ème étage, 8 Bd Al Massira Al Khadra, <strong className="text-[#38BDF8] font-bold">Casablanca</strong> 20100, Maroc
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#38BDF8] shrink-0" />
                <a id="footer-phone-link" href="tel:+212646182631" className="hover:text-[#38BDF8] transition-colors">
                  +212 646-182631
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Printer className="w-4 h-4 text-[#38BDF8] shrink-0" />
                <span>Fax: +212 522-305529</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#38BDF8] shrink-0" />
                <a id="footer-email-link" href="mailto:contact@et.ma" className="hover:text-[#38BDF8] transition-colors">
                  contact@et.ma
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Footer Section */}
        <div className="pt-12 flex flex-col md:flex-row items-center justify-between gap-6 text-[11px] text-sky-200/70">
          
          <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4 text-center md:text-left flex-wrap">
            <span>
              &copy; {currentYear} <strong className="text-white font-medium">Efficient Technology S.A.</strong> Tous droits réservés.
            </span>
            <span className="hidden md:inline text-sky-800">|</span>
            <a id="footer-confidentialite" href="#accueil" className="hover:text-[#38BDF8] transition-colors">
              Politique de Confidentialité
            </a>
            <span className="hidden md:inline text-sky-800">|</span>
            <a id="footer-faq-link" href="#accueil" className="hover:text-[#38BDF8] transition-colors">
              FAQ Réglementaire
            </a>
            <span className="hidden md:inline text-sky-800">|</span>
            <span className="text-sky-300/90 font-mono">
              By{' '}
              <a
                id="footer-agency-signature"
                href="https://www.assurleadcom.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#38BDF8] hover:underline font-bold transition-colors"
              >
                ASSURLEADCOMMUNICATION
              </a>
            </span>
          </div>

          <div className="flex items-center gap-2 text-[#38BDF8] font-mono uppercase tracking-[0.1em] font-bold">
            <Shield className="w-3.5 h-3.5" />
            <span>Serveurs Souverains Sécurisés</span>
          </div>

        </div>

      </div>
    </footer>
  );
}

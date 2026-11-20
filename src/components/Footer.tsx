'use client';

import React from 'react';
import {
  Scissors,
  MapPin,
  Phone,
  Mail,
  Clock,
  ShieldCheck,
  ChevronRight,
  Sparkles,
  ShoppingBag,
  Briefcase
} from 'lucide-react';

interface FooterProps {
  onOpenServicesModal?: () => void;
  onServicesOpen?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenServicesModal, onServicesOpen }) => {
  const handleServices = onServicesOpen || onOpenServicesModal;

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-stone-950 text-stone-300 border-t border-stone-800 relative overflow-hidden mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Col 1: About & Identity */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-600 to-amber-800 flex items-center justify-center text-white">
                <Scissors className="w-4 h-4 text-amber-100" />
              </div>
              <span className="font-extrabold text-lg tracking-wider text-amber-50">RUSTON INVEST</span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                Õmblusfirma
              </span>
            </div>
            <p className="text-xs text-stone-400 leading-relaxed">
              Professionaalne trikoo-, soojapesu ja spordirõivaste tootmine, flatlock lameõmbluste alltöövõtt, põhjamaises stiilis köögikomplektid ja kodutekstiilid ettevõtetele ning eraisikutele.
            </p>
            <div className="pt-2 text-xs text-stone-400 space-y-1">
              <div><strong className="text-stone-200">Ruston Invest OÜ</strong></div>
              <div>Reg. kood: 10618149</div>
              <div>Aadress: Veerenni tn 29a, Tallinn</div>
              <div>E-post: info@rustoninvest.eu</div>
            </div>
          </div>

          {/* Col 2: Services */}
          <div>
            <h4 className="text-white font-bold text-sm mb-4 flex items-center gap-2">
              <Scissors className="w-4 h-4 text-amber-400" />
              <span>Õmblusteenused</span>
            </h4>
            <ul className="space-y-2 text-xs text-stone-400">
              <li>
                <button onClick={() => scrollTo('teenused')} className="hover:text-amber-400 transition flex items-center gap-1.5">
                  <ChevronRight className="w-3 h-3 text-amber-500" />
                  Allhanketööd ja seeriatootmine
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('teenused')} className="hover:text-amber-400 transition flex items-center gap-1.5">
                  <ChevronRight className="w-3 h-3 text-amber-500" />
                  Erimõõdus voodipesu õmblus
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('teenused')} className="hover:text-amber-400 transition flex items-center gap-1.5">
                  <ChevronRight className="w-3 h-3 text-amber-500" />
                  Kardinate õmblemine ja palistus
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('teenused')} className="hover:text-amber-400 transition flex items-center gap-1.5">
                  <ChevronRight className="w-3 h-3 text-amber-500" />
                  Tolmukottide hulgitellimused
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('teenused')} className="hover:text-amber-400 transition flex items-center gap-1.5">
                  <ChevronRight className="w-3 h-3 text-amber-500" />
                  Mööblikatete ja patjade valmistamine
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Products */}
          <div>
            <h4 className="text-white font-bold text-sm mb-4 flex items-center gap-2">
              <ShoppingBag className="w-4 h-4 text-amber-400" />
              <span>Tooted & Tekstiilid</span>
            </h4>
            <ul className="space-y-2 text-xs text-stone-400">
              <li>
                <button onClick={() => scrollTo('pood')} className="hover:text-amber-400 transition flex items-center gap-1.5">
                  <ChevronRight className="w-3 h-3 text-amber-500" />
                  Pajalapid & Ahjukindad (Nordic disain)
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('pood')} className="hover:text-amber-400 transition flex items-center gap-1.5">
                  <ChevronRight className="w-3 h-3 text-amber-500" />
                  Premium satiin voodipesukomplektid
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('pood')} className="hover:text-amber-400 transition flex items-center gap-1.5">
                  <ChevronRight className="w-3 h-3 text-amber-500" />
                  Looduslik linane voodipesu
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('pood')} className="hover:text-amber-400 transition flex items-center gap-1.5">
                  <ChevronRight className="w-3 h-3 text-amber-500" />
                  Teflon-töötlusega peolaudlinad
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('pood')} className="hover:text-amber-400 transition flex items-center gap-1.5">
                  <ChevronRight className="w-3 h-3 text-amber-500" />
                  Tööpõlled ja köögirätikud
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Contacts & Location */}
          <div>
            <h4 className="text-white font-bold text-sm mb-4 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-amber-400" />
              <span>Kontakt & Töökoda</span>
            </h4>
            <div className="space-y-3 text-xs text-stone-400">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>Veerenni tn 29a, Tallinn, Harju maakond</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <a href="tel:+3726556000" className="hover:text-amber-300 font-semibold">+372 655 6000</a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <a href="mailto:info@rustoninvest.eu" className="hover:text-amber-300 font-semibold">info@rustoninvest.eu</a>
              </p>
              <p className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-amber-400 shrink-0" />
                <span>E–R: 09:00 – 17:00</span>
              </p>
              <div className="pt-2">
                <span className="inline-flex items-center gap-1 text-[11px] text-emerald-400 font-medium">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Tunnustatud Eesti tekstiilitootja
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="border-t border-stone-800 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 gap-3">
          <p>© {new Date().getFullYear()} Ruston Invest OÜ (rustoninvest.eu). Kõik õigused kaitstud.</p>
          <div className="flex items-center gap-4 text-stone-400">
            <span>Kvaliteetne tekstiil ja õmblustööd Tallinnas</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

'use client';

import React from 'react';
import { X, Scissors, Phone, MapPin, Mail, ShieldCheck, Check, Clock } from 'lucide-react';

interface ServicesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ServicesModal: React.FC<ServicesModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-950/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-3xl w-full overflow-hidden shadow-2xl relative my-8 animate-in fade-in zoom-in-95">
        {/* Header */}
        <div className="bg-gradient-to-r from-stone-900 via-amber-800 to-amber-900 text-white p-6 flex justify-between items-center">
          <div>
            <div className="flex items-center space-x-2">
              <Scissors className="w-6 h-6 text-amber-300" />
              <h2 className="text-xl font-bold">Õmblustööd & Teenuste Hinnakiri</h2>
            </div>
            <p className="text-xs text-amber-100 mt-1">
              Ruston Invest OÜ õmblustöökoda Tallinnas (Veerenni 29a)
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-white hover:bg-white/20 p-1.5 rounded-full transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-6 max-h-[80vh] overflow-y-auto text-xs text-slate-700">
          {/* Top Banner Contacts */}
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex flex-col md:flex-row justify-between items-center gap-3">
            <div className="space-y-1">
              <div className="font-bold text-sm text-amber-900">Ruston Invest OÜ Õmblustöökoda</div>
              <p className="text-slate-600 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-amber-700" />
                Veerenni tn 29a, Tallinn, Harju maakond
              </p>
              <p className="text-slate-600 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-amber-700" />
                Avatud: E–R 09:00 – 17:00
              </p>
            </div>
            <div className="flex flex-col gap-1.5 w-full md:w-auto">
              <a
                href="tel:+3726556000"
                className="bg-amber-700 hover:bg-amber-800 text-white font-bold px-4 py-2 rounded-lg text-xs transition text-center flex items-center justify-center gap-1.5"
              >
                <Phone className="w-4 h-4" />
                <span>Helista: +372 655 6000</span>
              </a>
              <a
                href="mailto:info@rustoninvest.eu"
                className="bg-white border border-slate-300 text-slate-800 font-semibold px-4 py-2 rounded-lg text-xs transition text-center flex items-center justify-center gap-1.5 hover:bg-slate-50"
              >
                <Mail className="w-4 h-4 text-amber-700" />
                <span>info@rustoninvest.eu</span>
              </a>
            </div>
          </div>

          {/* Pricing Table */}
          <div className="space-y-4">
            <h3 className="font-bold text-sm text-slate-900 border-b pb-2 flex items-center gap-2">
              <Scissors className="w-4 h-4 text-amber-700" />
              Standardteenuste hinnakiri (hinnad sisaldavad käibemaksu)
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="border border-slate-200 rounded-xl p-3 bg-slate-50/50">
                <div className="flex justify-between font-bold text-slate-900 text-sm">
                  <span>Tolmukotid tööstuslikele seadmetele</span>
                  <span className="text-amber-700">alates 2,50 € / tk</span>
                </div>
                <p className="text-[11px] text-slate-500 mt-1">Hulgitellimused alates 50 tk, mitmekihiline fliis</p>
              </div>

              <div className="border border-slate-200 rounded-xl p-3 bg-slate-50/50">
                <div className="flex justify-between font-bold text-slate-900 text-sm">
                  <span>Erimõõdus filterkotid & tolmukotid</span>
                  <span className="text-amber-700">kokkuleppel</span>
                </div>
                <p className="text-[11px] text-slate-500 mt-1">Valmistamine vastavalt joonistele ja mõõtudele</p>
              </div>

              <div className="border border-slate-200 rounded-xl p-3 bg-slate-50/50">
                <div className="flex justify-between font-bold text-slate-900 text-sm">
                  <span>Flatlock lameõmbluste alltöövõtt</span>
                  <span className="text-amber-700">25 € / h</span>
                </div>
                <p className="text-[11px] text-slate-500 mt-1">4-nõelaline tehnoloogia soojapesule ja spordirõivastele</p>
              </div>

              <div className="border border-slate-200 rounded-xl p-3 bg-slate-50/50">
                <div className="flex justify-between font-bold text-slate-900 text-sm">
                  <span>Kardinate palistus ja paela õmblemine</span>
                  <span className="text-amber-700">3–5 € / jm</span>
                </div>
                <p className="text-[11px] text-slate-500 mt-1">Külg- ja tüllkardinad, pliiatskardinapael</p>
              </div>

              <div className="border border-slate-200 rounded-xl p-3 bg-slate-50/50">
                <div className="flex justify-between font-bold text-slate-900 text-sm">
                  <span>Erimõõdus tekikoti õmblemine</span>
                  <span className="text-amber-700">alates 18 €</span>
                </div>
                <p className="text-[11px] text-slate-500 mt-1">Kliendi kangast või meie materjalidest</p>
              </div>

              <div className="border border-slate-200 rounded-xl p-3 bg-slate-50/50">
                <div className="flex justify-between font-bold text-slate-900 text-sm">
                  <span>Seeriaõmblus & Allhanketööd (B2B)</span>
                  <span className="text-amber-700">kokkuleppel</span>
                </div>
                <p className="text-[11px] text-slate-500 mt-1">Soodushinnad partiidele alates 50 tk</p>
              </div>
            </div>
          </div>

          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 flex items-center gap-2 text-emerald-800 text-[11px]">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>Kõikidele tehtud õmblustöödele ja toodetele kehtib töökoja garantii.</span>
          </div>
        </div>
      </div>
    </div>
  );
};

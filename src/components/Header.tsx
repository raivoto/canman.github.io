'use client';

import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import {
  Scissors,
  ShoppingBag,
  Briefcase,
  Info,
  Phone,
  Menu,
  X,
  Sparkles,
  Receipt,
  HeartHandshake,
} from 'lucide-react';

export function Header() {
  const { cartCount, setIsCartOpen } = useCart();
  const { lang, setLang, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-stone-900/90 backdrop-blur-xl border-b border-amber-600/20 text-white shadow-xl relative overflow-hidden transition-all">
      {/* Subtle Linen / Textile Weave Background Pattern */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden select-none">
        <svg
          className="absolute inset-0 w-full h-full opacity-[0.08]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern id="textile-weave" width="40" height="40" patternUnits="userSpaceOnUse">
              <path
                d="M 0 10 L 40 10 M 0 30 L 40 30 M 10 0 L 10 40 M 30 0 L 30 40"
                stroke="#f59e0b"
                strokeWidth="1"
                fill="none"
              />
              <circle cx="20" cy="20" r="1.5" fill="#f59e0b" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#textile-weave)" />
        </svg>

        {/* Ambient Warm Textile Glow */}
        <div className="absolute -top-10 left-1/4 w-80 h-24 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -top-10 right-1/4 w-80 h-24 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />
      </div>

      {/* Main Top Header Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 relative z-10">
        <div className="flex items-center justify-between gap-2 sm:gap-4">
          {/* Logo & Brand Identity */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2 sm:gap-3 group focus:outline-none shrink-0"
          >
            <div className="relative">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-600 via-amber-700 to-stone-800 flex items-center justify-center shadow-lg shadow-amber-600/20 group-hover:scale-105 transition-transform duration-200">
                <Scissors className="w-5 h-5 text-amber-100" />
              </div>
              <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-emerald-500 border-2 border-stone-900 rounded-full" title="Töökoda avatud" />
            </div>

            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-lg sm:text-xl tracking-wider text-amber-50">
                  RUSTON INVEST
                </span>
                <span className="hidden text-[10px] font-bold tracking-widest uppercase px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 sm:flex items-center gap-1">
                  <Sparkles className="w-2.5 h-2.5 text-amber-300" />
                  ÕMBLUSTÖÖKODA
                </span>
              </div>
              <p className="text-[11px] text-stone-400 font-medium tracking-wide hidden sm:block">
                {t('tagline')}
              </p>
            </div>
          </a>

          {/* Desktop Navigation Menu */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2 text-[13px] font-medium text-stone-300">
            <button
              onClick={() => scrollTo('teenused')}
              className="px-3 py-2 rounded-lg hover:text-white hover:bg-white/10 transition-colors flex items-center gap-1.5 text-amber-300 font-semibold"
            >
              <Scissors className="w-4 h-4 text-amber-400" />
              <span>{t('nav_services')}</span>
            </button>

            <button
              onClick={() => scrollTo('arikliendile')}
              className="px-3 py-2 rounded-lg hover:text-white hover:bg-white/10 transition-colors flex items-center gap-1.5"
            >
              <Briefcase className="w-4 h-4 text-stone-400" />
              <span>{t('nav_business')}</span>
            </button>

            <button
              onClick={() => scrollTo('pood')}
              className="px-3 py-2 rounded-lg hover:text-white hover:bg-white/10 transition-colors flex items-center gap-1.5"
            >
              <ShoppingBag className="w-4 h-4 text-stone-400" />
              <span>{t('nav_shop')}</span>
            </button>

            <button
              onClick={() => scrollTo('hinnakiri')}
              className="px-3 py-2 rounded-lg hover:text-white hover:bg-white/10 transition-colors flex items-center gap-1.5"
            >
              <Receipt className="w-4 h-4 text-stone-400" />
              <span>{t('nav_pricing')}</span>
            </button>

            <button
              onClick={() => scrollTo('meist')}
              className="px-3 py-2 rounded-lg hover:text-white hover:bg-white/10 transition-colors flex items-center gap-1.5"
            >
              <Info className="w-4 h-4 text-stone-400" />
              <span>{t('nav_about')}</span>
            </button>

            <button
              onClick={() => scrollTo('kontakt')}
              className="px-3 py-2 rounded-lg hover:text-white hover:bg-white/10 transition-colors flex items-center gap-1.5"
            >
              <Phone className="w-4 h-4 text-stone-400" />
              <span>{t('nav_contact')}</span>
            </button>
          </nav>

          {/* Right Action Area */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Direct Phone Link */}
            <a
              href="tel:+3726556000"
              className="hidden sm:flex items-center gap-1.5 text-xs font-semibold text-stone-300 hover:text-amber-300 transition py-1.5 px-2.5 rounded-lg hover:bg-stone-800 border border-stone-800"
            >
              <Phone className="w-3.5 h-3.5 text-amber-400" />
              <span>{t('phone_cta')}</span>
            </a>

            {/* Language Switcher */}
            <div className="flex items-center rounded-lg bg-stone-800 border border-stone-700 p-0.5 text-xs font-medium text-stone-400">
              <button
                onClick={() => setLang('et')}
                className={`px-2 py-1 rounded transition-colors ${
                  lang === 'et' ? 'bg-amber-600 text-white font-bold' : 'hover:text-white'
                }`}
              >
                ET
              </button>
              <button
                onClick={() => setLang('en')}
                className={`px-2 py-1 rounded transition-colors ${
                  lang === 'en' ? 'bg-amber-600 text-white font-bold' : 'hover:text-white'
                }`}
              >
                EN
              </button>
            </div>

            {/* Cart Trigger Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-200 border border-stone-700 transition flex items-center justify-center group"
              aria-label="Ostukorv"
            >
              <ShoppingBag className="w-5 h-5 text-amber-400 group-hover:scale-105 transition-transform" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-amber-500 text-stone-950 font-black text-[11px] w-5 h-5 rounded-full flex items-center justify-center shadow-md animate-bounce">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl bg-stone-800 text-stone-300 hover:text-white transition"
              aria-label="Ava menüü"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-stone-800 bg-stone-950/95 backdrop-blur-xl px-4 py-4 space-y-2">
          <button
            onClick={() => scrollTo('teenused')}
            className="w-full text-left py-2.5 px-3 rounded-lg text-amber-300 font-semibold hover:bg-stone-900 flex items-center gap-2"
          >
            <Scissors className="w-4 h-4" />
            <span>{t('nav_services')}</span>
          </button>
          <button
            onClick={() => scrollTo('arikliendile')}
            className="w-full text-left py-2.5 px-3 rounded-lg text-stone-300 hover:bg-stone-900 flex items-center gap-2"
          >
            <Briefcase className="w-4 h-4" />
            <span>{t('nav_business')}</span>
          </button>
          <button
            onClick={() => scrollTo('pood')}
            className="w-full text-left py-2.5 px-3 rounded-lg text-stone-300 hover:bg-stone-900 flex items-center gap-2"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>{t('nav_shop')}</span>
          </button>
          <button
            onClick={() => scrollTo('hinnakiri')}
            className="w-full text-left py-2.5 px-3 rounded-lg text-stone-300 hover:bg-stone-900 flex items-center gap-2"
          >
            <Receipt className="w-4 h-4" />
            <span>{t('nav_pricing')}</span>
          </button>
          <button
            onClick={() => scrollTo('meist')}
            className="w-full text-left py-2.5 px-3 rounded-lg text-stone-300 hover:bg-stone-900 flex items-center gap-2"
          >
            <Info className="w-4 h-4" />
            <span>{t('nav_about')}</span>
          </button>
          <button
            onClick={() => scrollTo('kontakt')}
            className="w-full text-left py-2.5 px-3 rounded-lg text-stone-300 hover:bg-stone-900 flex items-center gap-2"
          >
            <Phone className="w-4 h-4" />
            <span>{t('nav_contact')}</span>
          </button>
        </div>
      )}
    </header>
  );
}

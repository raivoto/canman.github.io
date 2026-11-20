'use client';

import React, { useState, useMemo } from 'react';
import { Header } from '../components/Header';
import { CategorySidebar } from '../components/CategorySidebar';
import { FiltersBar } from '../components/FiltersBar';
import ProductGrid from '../components/ProductGrid';
import { ProductModal } from '../components/ProductModal';
import { CartDrawer } from '../components/CartDrawer';
import { CheckoutModal } from '../components/CheckoutModal';
import { InvoiceView } from '../components/InvoiceView';
import { ServicesModal } from '../components/ServicesModal';
import { Footer } from '../components/Footer';
import { useLanguage } from '../context/LanguageContext';
import { allProducts as PRODUCTS } from '../data/productCatalog';
import { Product, Condition, OrderDetails } from '../types';
import {
  Scissors,
  Truck,
  MapPin,
  ChevronRight,
  ShieldCheck,
  CheckCircle2,
  Phone,
  Mail,
  Clock,
  Sparkles,
  Briefcase,
  ArrowRight,
  Check,
  ShoppingBag,
  ExternalLink,
  Search,
  Ruler,
  Layers,
  HeartHandshake,
  Receipt,
  UtensilsCrossed,
  Package,
} from 'lucide-react';

const safeLower = (v: any) => String(v || '').toLowerCase();
const safeStr = (v: any) => String(v || '');

export default function Home() {
  const { t, lang } = useLanguage();
  const [selectedL1, setSelectedL1] = useState<string | null>(null);
  const [selectedL2, setSelectedL2] = useState<string | null>(null);
  const [selectedL3, setSelectedL3] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [conditionFilter, setConditionFilter] = useState<'all' | Condition>('all');
  const [selectedBrand, setSelectedBrand] = useState('');
  const [minPrice, setMinPrice] = useState<number>(0);
  const [maxPrice, setMaxPrice] = useState<number>(0);
  const [sortBy, setSortBy] = useState('popular');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [completedOrder, setCompletedOrder] = useState<OrderDetails | null>(null);
  const [isServicesOpen, setIsServicesOpen] = useState(false);

  // Quick Service request state for contact section
  const [serviceFormSubmitted, setServiceFormSubmitted] = useState(false);
  const [serviceName, setServiceName] = useState('');
  const [servicePhone, setServicePhone] = useState('');
  const [serviceIssue, setServiceIssue] = useState('');
  const [serviceFormError, setServiceFormError] = useState('');
  const [isSubmittingServiceRequest, setIsSubmittingServiceRequest] = useState(false);
  const [processorFilter, setProcessorFilter] = useState('');
  const [memoryFilter, setMemoryFilter] = useState('');
  const [diskFilter, setDiskFilter] = useState('');
  const [operatingSystemFilter, setOperatingSystemFilter] = useState('');

  const handleSelectCategory = (l1: string | null, l2: string | null, l3: string | null) => {
    setSelectedL1(l1);
    setSelectedL2(l2);
    setSelectedL3(l3);
  };

  const handleResetFilters = () => {
    setSelectedL1(null);
    setSelectedL2(null);
    setSelectedL3(null);
    setSearchQuery('');
    setConditionFilter('all');
    setSelectedBrand('');
    setMinPrice(0);
    setMaxPrice(0);
    setSortBy('popular');
    setProcessorFilter('');
    setMemoryFilter('');
    setDiskFilter('');
    setOperatingSystemFilter('');
  };

  const availableBrands = useMemo(() => {
    const brandsSet = new Set<string>();
    (PRODUCTS as any[]).forEach((p: any) => {
      if (p.brand) brandsSet.add(String(p.brand));
    });
    return Array.from(brandsSet).sort();
  }, []);

  const filteredProducts = useMemo(() => {
    return (PRODUCTS as any[]).filter((p: any) => {
      if (searchQuery.trim()) {
        const query = safeLower(searchQuery);
        const matchesTitle = safeLower(p.title || p.name).includes(query);
        const matchesBrand = safeLower(p.brand).includes(query);
        const matchesSpecs = safeLower(p.shortSpec || p.shortDescription || p.description).includes(query);
        const matchesCat = safeLower(p.categoryL1 || p.topCategory || p.category).includes(query) || safeLower(p.categoryL2 || p.subCategory).includes(query);
        if (!matchesTitle && !matchesBrand && !matchesSpecs && !matchesCat) return false;
      }
      if (selectedL1) {
        const sel = safeLower(selectedL1);
        const pL1 = safeLower(p.categoryL1 || p.topCategory || p.category);
        if (pL1 !== sel && !pL1.includes(sel)) return false;
      }
      if (selectedL2) {
        const sel = safeLower(selectedL2);
        const pL1 = safeLower(p.categoryL1 || p.topCategory || p.category);
        const pL2 = safeLower(p.categoryL2 || p.subCategory);
        if (!pL1.includes(sel) && !pL2.includes(sel)) return false;
      }
      if (selectedL3 && p.categoryL3 && safeLower(p.categoryL3) !== safeLower(selectedL3)) return false;
      if (conditionFilter !== 'all' && p.condition !== conditionFilter) return false;
      if (selectedBrand && String(p.brand) !== selectedBrand) return false;
      if (minPrice > 0 && Number(p.price) < minPrice) return false;
      if (maxPrice > 0 && Number(p.price) > maxPrice) return false;
      return true;
    }).sort((a: any, b: any) => {
      if (sortBy === 'price-asc') return Number(a.price) - Number(b.price);
      if (sortBy === 'price-desc') return Number(b.price) - Number(a.price);
      if (sortBy === 'name-asc') return safeStr(a.title || a.name).localeCompare(safeStr(b.title || b.name));
      if (sortBy === 'popular') return (b.isPopular ? 1 : 0) - (a.isPopular ? 1 : 0);
      return 0;
    });
  }, [searchQuery, selectedL1, selectedL2, selectedL3, conditionFilter, selectedBrand, minPrice, maxPrice, sortBy]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleServiceSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServiceFormError('');
    setIsSubmittingServiceRequest(true);

    try {
      const response = await fetch('/api/service-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: serviceName.trim(),
          phone: servicePhone.trim(),
          issue: serviceIssue.trim(),
        }),
      });

      if (!response.ok) {
        setServiceFormError(t('help_send_error'));
        return;
      }

      setServiceFormSubmitted(true);
    } catch {
      setServiceFormError(t('help_send_error'));
    } finally {
      setIsSubmittingServiceRequest(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#fcfaf7] text-stone-900 selection:bg-amber-600 selection:text-white">
      <Header />

      {/* ============================================================== */}
      {/* HERO SECTION */}
      {/* ============================================================== */}
      <section className="relative overflow-hidden bg-gradient-to-b from-stone-900 via-stone-900 to-stone-950 text-white py-16 lg:py-24 border-b border-amber-900/30">
        <div className="absolute inset-0 pointer-events-none opacity-10">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="hero-pattern" width="60" height="60" patternUnits="userSpaceOnUse">
                <circle cx="30" cy="30" r="1.5" fill="#f59e0b" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#hero-pattern)" />
          </svg>
        </div>
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-amber-600/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-rose-600/15 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>{t('hero_badge')}</span>
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-[40px] font-bold tracking-tight leading-snug text-stone-100">
                {t('hero_title_1')}<span className="text-amber-400 font-extrabold">{t('hero_title_highlight')}</span>{t('hero_title_2')}
              </h1>

              <p className="text-base sm:text-lg text-stone-300 leading-relaxed max-w-2xl">
                {t('hero_subtitle')}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  onClick={() => scrollTo('teenused')}
                  className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-bold px-6 py-3 rounded-xl text-sm transition shadow-lg shadow-amber-500/25 flex items-center gap-2 active:scale-95"
                >
                  <Scissors className="w-4 h-4" />
                  <span>{t('btn_services')}</span>
                </button>

                <button
                  onClick={() => scrollTo('pood')}
                  className="bg-white/10 hover:bg-white/15 text-white border border-white/20 font-semibold px-5 py-3 rounded-xl text-sm transition flex items-center gap-2"
                >
                  <ShoppingBag className="w-4 h-4 text-amber-300" />
                  <span>{t('btn_shop')}</span>
                </button>

                <button
                  onClick={() => scrollTo('arikliendile')}
                  className="bg-stone-800/80 hover:bg-stone-800 text-stone-300 hover:text-white border border-stone-700 font-medium px-4 py-3 rounded-xl text-sm transition flex items-center gap-2"
                >
                  <Briefcase className="w-4 h-4 text-amber-400" />
                  <span>{t('btn_business')}</span>
                </button>
              </div>

              {/* Fast Trust Indicators */}
              <div className="pt-4 grid grid-cols-2 sm:grid-cols-4 gap-3 border-t border-stone-800 text-xs text-stone-300">
                <div className="flex items-center gap-2">
                  <UtensilsCrossed className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Köögikomplektid</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{t('trust_warranty')}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>{t('trust_location')}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-rose-400 shrink-0" />
                  <span>{t('trust_callout')}</span>
                </div>
              </div>
            </div>

            {/* Right Fast Inquiry Request Card */}
            <div className="lg:col-span-5">
              <div className="bg-stone-900/95 border border-amber-500/30 rounded-2xl p-6 shadow-2xl backdrop-blur-md relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />

                <div className="flex items-center justify-between mb-4 pb-3 border-b border-stone-800">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
                      <Scissors className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="font-bold text-sm text-white">{t('help_title')}</h3>
                      <p className="text-[11px] text-stone-400">{t('help_subtitle')}</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                    {t('help_badge')}
                  </span>
                </div>

                {serviceFormSubmitted ? (
                  <div className="py-6 text-center space-y-3">
                    <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                    <h4 className="font-bold text-white text-base">{t('help_success_title')}</h4>
                    <p className="text-xs text-stone-300">
                      {t('help_success_body')}
                    </p>
                    <a
                      href="tel:+3726556000"
                      className="inline-flex items-center gap-2 text-amber-400 font-bold text-xs hover:underline mt-2"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>Helista: +372 655 6000</span>
                    </a>
                  </div>
                ) : (
                  <form onSubmit={handleServiceSubmit} className="space-y-3">
                    {serviceFormError && (
                      <p role="alert" className="rounded-lg border border-red-500/40 bg-red-500/10 p-3 text-xs text-red-200">
                        {serviceFormError}
                      </p>
                    )}
                    <div>
                      <label className="block text-[11px] font-medium text-stone-300 mb-1">
                        {t('help_name_label')}
                      </label>
                      <input
                        type="text"
                        required
                        value={serviceName}
                        onChange={(e) => setServiceName(e.target.value)}
                        placeholder={t('help_name_placeholder')}
                        className="w-full bg-stone-950 border border-stone-700 rounded-lg px-3 py-2 text-xs text-white placeholder-stone-500 outline-none focus:border-amber-400 transition"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-medium text-stone-300 mb-1">
                        {t('help_phone_label')}
                      </label>
                      <input
                        type="tel"
                        required
                        value={servicePhone}
                        onChange={(e) => setServicePhone(e.target.value)}
                        placeholder="+372 5XX XXXXX või e-post"
                        className="w-full bg-stone-950 border border-stone-700 rounded-lg px-3 py-2 text-xs text-white placeholder-stone-500 outline-none focus:border-amber-400 transition"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-medium text-stone-300 mb-1">
                        {t('help_issue_label')}
                      </label>
                      <textarea
                        rows={2}
                        value={serviceIssue}
                        onChange={(e) => setServiceIssue(e.target.value)}
                        placeholder={t('help_issue_placeholder')}
                        className="w-full bg-stone-950 border border-stone-700 rounded-lg px-3 py-2 text-xs text-white placeholder-stone-500 outline-none focus:border-amber-400 transition resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmittingServiceRequest}
                      className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 disabled:cursor-wait disabled:opacity-70 text-stone-950 font-bold py-2.5 rounded-lg text-xs transition shadow-md flex items-center justify-center gap-2 mt-2"
                    >
                      <Scissors className="w-3.5 h-3.5" />
                      <span>{isSubmittingServiceRequest ? t('help_sending') : t('help_submit')}</span>
                    </button>

                    <div className="flex items-center justify-between text-[11px] text-stone-400 pt-2">
                      <span>{t('help_call_text')}</span>
                      <a href="tel:+3726556000" className="text-amber-400 font-bold hover:underline flex items-center gap-1">
                        <Phone className="w-3 h-3" />
                        +372 655 6000
                      </a>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 1. SEWING SERVICES SECTION (#teenused) */}
      {/* ============================================================== */}
      <section id="teenused" className="py-16 bg-[#f7f4ee] border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold text-amber-800 tracking-widest uppercase bg-amber-100 px-3 py-1 rounded-full border border-amber-300">
              MEIE TEENUSED
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900 mt-3">
              Kõik õmblustööd ja tekstiilitootmine ühest kohast
            </h2>
            <p className="text-sm text-stone-600 mt-2">
              Ruston Invest OÜ pakub kvaliteetset õmblusteenust nii eraisikutele kui ka ettevõtetele. Asume Veerenni 29a, Tallinn.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Service 1: Soe pesu & Trikoopesu tootmine */}
            <div className="bg-white border-2 border-amber-600/30 rounded-2xl p-6 hover:shadow-xl hover:border-amber-500 transition-all flex flex-col justify-between group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/10 rounded-full blur-xl pointer-events-none" />
              <div>
                <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center mb-4 group-hover:bg-amber-700 group-hover:text-white transition-colors">
                  <Scissors className="w-6 h-6" />
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="font-bold text-lg text-stone-900">Sooja Pesu & Trikoopesu Tootmine</h3>
                  <span className="text-[10px] font-bold bg-amber-700 text-white px-2 py-0.5 rounded-full">PÕHIFOOKUS</span>
                </div>
                <p className="text-xs text-stone-600 leading-relaxed mb-4">
                  Spetsialiseeritud funktsionaalse sooja pesu (termopesu, 100% meriinovill, polüester-elastaan) ja puuvillase trikoopesu tootmine ning alltöövõtt.
                </p>
                <ul className="text-xs text-stone-700 space-y-1.5 mb-6">
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Meeste, naiste ja laste soe pesu komplektid</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Lamedad flatlock-õmblused — ei hõõru nahka</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Seeriatootmine alates 50 tk brändidele ja klubidele</span>
                  </li>
                </ul>
              </div>
              <button
                onClick={() => scrollTo('pood')}
                className="w-full py-2.5 px-4 bg-amber-700 text-white rounded-xl text-xs font-semibold hover:bg-amber-800 transition-colors flex items-center justify-center gap-1.5"
              >
                <span>Vaata soojapesu tooteid</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Service 2: Spordirõivad & Flatlock Alltöövõtt */}
            <div className="bg-white border-2 border-stone-800 rounded-2xl p-6 hover:shadow-xl hover:border-amber-600 transition-all flex flex-col justify-between group">
              <div>
                <div className="w-12 h-12 rounded-xl bg-stone-900 text-white flex items-center justify-center mb-4 group-hover:bg-amber-700 transition-colors">
                  <Briefcase className="w-6 h-6" />
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="font-bold text-lg text-stone-900">Spordirõivad & Alltöövõtt (B2B)</h3>
                  <span className="text-[10px] font-bold bg-stone-900 text-amber-300 px-2 py-0.5 rounded-full">ALLTÖÖVÕTT</span>
                </div>
                <p className="text-xs text-stone-600 leading-relaxed mb-4">
                  Elastsete aktiivrõivaste seeriaõmblus: kompressioonriided, treeningsärgid, retuusid ja klubirõivad. Kaasaegne 4-nõelaline lameõmblustehnoloogia.
                </p>
                <ul className="text-xs text-stone-700 space-y-1.5 mb-6">
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>4-nõela flatlock masinapark elastsetele kangastele</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Juurdelõikus, õmblemine, triikimine, pakendamine</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Lepingulised tähtajad ja range kvaliteedikontroll</span>
                  </li>
                </ul>
              </div>
              <button
                onClick={() => scrollTo('arikliendile')}
                className="w-full py-2.5 px-4 bg-stone-900 text-white rounded-xl text-xs font-semibold hover:bg-amber-700 transition-colors flex items-center justify-center gap-1.5"
              >
                <span>Küsi alltöövõtu pakkumist</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Service 3: Köögikomplektid & Kodutekstiil */}
            <div className="bg-white border border-stone-200 rounded-2xl p-6 hover:shadow-lg hover:border-amber-400 transition-all flex flex-col justify-between group">
              <div>
                <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center mb-4 group-hover:bg-amber-700 group-hover:text-white transition-colors">
                  <UtensilsCrossed className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-lg text-stone-900 mb-2">Köögikomplektid (Põhjamaine stiil)</h3>
                <p className="text-xs text-stone-600 leading-relaxed mb-4">
                  Põhjamaise disainiga elavad pajalapid, pikad ahjukindad, linased köögirätikud ja stiilsed rinnapõlled. Kuumakindlad ja vastupidavad.
                </p>
                <ul className="text-xs text-stone-700 space-y-1.5 mb-6">
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Pajalapid + ahjukindad komplektina</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>100% tihe puuvill & paks kuumakaitse</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Saadaval laost või eritellimusena</span>
                  </li>
                </ul>
              </div>
              <button
                onClick={() => scrollTo('pood')}
                className="w-full py-2.5 px-4 bg-stone-50 border border-stone-300 text-stone-800 rounded-xl text-xs font-semibold hover:bg-amber-700 hover:text-white hover:border-amber-700 transition-colors flex items-center justify-center gap-1.5"
              >
                <span>Vaata tootevalikut</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Service 2: Allhanketööd ja Seeriaõmblus (B2B) */}
            <div className="bg-white border border-stone-200 rounded-2xl p-6 hover:shadow-lg hover:border-amber-400 transition-all flex flex-col justify-between group border-t-4 border-t-amber-700">
              <div>
                <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center mb-4 group-hover:bg-amber-700 group-hover:text-white transition-colors">
                  <Briefcase className="w-6 h-6" />
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="font-bold text-lg text-stone-900">Seeriaõmblus & Allhange</h3>
                  <span className="text-[10px] font-bold bg-amber-700 text-white px-2 py-0.5 rounded-full">B2B</span>
                </div>
                <p className="text-xs text-stone-600 leading-relaxed mb-4">
                  Lepinguline tootmine rõivafirmadele, disaineritele ja kaubamärkidele. Seeriad alates 50 tk, juurdelõikus ja range kvaliteedikontroll.
                </p>
                <ul className="text-xs text-stone-700 space-y-1.5 mb-6">
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Tööstuslik masinapark ja professionaalsed õmblejad</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Kokkulepitud tarneaegadest kinnipidamine</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Paindlik tükipõhine või tunnihinnastus</span>
                  </li>
                </ul>
              </div>
              <button
                onClick={() => scrollTo('arikliendile')}
                className="w-full py-2.5 px-4 bg-amber-700 text-white rounded-xl text-xs font-semibold hover:bg-amber-800 transition-colors flex items-center justify-center gap-1.5"
              >
                <span>Tutvu B2B võimalustega</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Service 3: Eritellimused & Mõõdutöö */}
            <div className="bg-white border border-stone-200 rounded-2xl p-6 hover:shadow-lg hover:border-amber-400 transition-all flex flex-col justify-between group">
              <div>
                <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center mb-4 group-hover:bg-amber-700 group-hover:text-white transition-colors">
                  <Ruler className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-lg text-stone-900 mb-2">Erimõõdus Voodipesu & Tekstiil</h3>
                <p className="text-xs text-stone-600 leading-relaxed mb-4">
                  Valmistame voodipesukomplekte, linu ja kangaid täpselt tellija esitatud erimõõtude järgi. Sobib ka erikujulistele vooditele ja madratsitele.
                </p>
                <ul className="text-xs text-stone-700 space-y-1.5 mb-6">
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Luksuslik kammsatiin, lina ja puuvill</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Kliendi oma kangast või meie materjalidest</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Täpne ja vastupidav õmbluskvaliteet</span>
                  </li>
                </ul>
              </div>
              <button
                onClick={() => scrollTo('kontakt')}
                className="w-full py-2.5 px-4 bg-stone-50 border border-stone-300 text-stone-800 rounded-xl text-xs font-semibold hover:bg-amber-700 hover:text-white hover:border-amber-700 transition-colors flex items-center justify-center gap-1.5"
              >
                <span>Küsi mõõdutöö pakkumist</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Service: Tolmukotid hulgi tellimused */}
            <div className="bg-white border border-stone-200 rounded-2xl p-6 hover:shadow-lg hover:border-amber-400 transition-all flex flex-col justify-between group">
              <div>
                <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center mb-4 group-hover:bg-amber-700 group-hover:text-white transition-colors">
                  <Package className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-lg text-stone-900 mb-2">Tolmukotid hulgi tellimused</h3>
                <p className="text-xs text-stone-600 leading-relaxed mb-4">
                  Tööstuslike ja professionaalsete tolmuimejate tolmukottide ning filterkottide hulgimüük ja tootmine. Mitmekihilised fliis- ja mikrokiudmaterjalid ettevõtetele.
                </p>
                <ul className="text-xs text-stone-700 space-y-1.5 mb-6">
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Universaalsed ja margipõhised tolmukotid</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Mitmekihiline vastupidav fliis ja mikrokiud</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Hulgitellimused ja erihinnad lepingulistele partneritele</span>
                  </li>
                </ul>
              </div>
              <button
                onClick={() => scrollTo('kontakt')}
                className="w-full py-2.5 px-4 bg-stone-50 border border-stone-300 text-stone-800 rounded-xl text-xs font-semibold hover:bg-amber-700 hover:text-white hover:border-amber-700 transition-colors flex items-center justify-center gap-1.5"
              >
                <span>Küsi hulgitellimuse pakkumist</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Service 5: Kardinate Õmblemine */}
            <div className="bg-white border border-stone-200 rounded-2xl p-6 hover:shadow-lg hover:border-amber-400 transition-all flex flex-col justify-between group">
              <div>
                <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center mb-4 group-hover:bg-amber-700 group-hover:text-white transition-colors">
                  <Layers className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-lg text-stone-900 mb-2">Kardinate Õmblemine</h3>
                <p className="text-xs text-stone-600 leading-relaxed mb-4">
                  Külgkardinate, tüllkardinate ja pimenduskardinate õmblemine, kardinapaela kinnitus, külgservade palistus ning vajadusel paigaldus.
                </p>
                <ul className="text-xs text-stone-700 space-y-1.5 mb-6">
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Kardinate palistus ja paela õmblus 3-5 € / jm</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Blackout ja helisummutavad kangad</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Täpne pikkus maani vastavalt ruumile</span>
                  </li>
                </ul>
              </div>
              <button
                onClick={() => scrollTo('kontakt')}
                className="w-full py-2.5 px-4 bg-stone-50 border border-stone-300 text-stone-800 rounded-xl text-xs font-semibold hover:bg-amber-700 hover:text-white hover:border-amber-700 transition-colors flex items-center justify-center gap-1.5"
              >
                <span>Telli kardinate õmblus</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Service 6: Hotellide & Restoranide Lahendused */}
            <div className="bg-gradient-to-br from-stone-900 to-amber-950 text-white border border-amber-500/30 rounded-2xl p-6 hover:shadow-xl transition-all flex flex-col justify-between group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />
              <div>
                <div className="w-12 h-12 rounded-xl bg-amber-500/20 text-amber-300 flex items-center justify-center mb-4">
                  <HeartHandshake className="w-6 h-6" />
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="font-bold text-lg text-white">Hotellid & Restoranid</h3>
                  <span className="text-[10px] font-bold bg-amber-500 text-stone-950 px-2 py-0.5 rounded-full">HO-RE-CA</span>
                </div>
                <p className="text-xs text-stone-300 leading-relaxed mb-4">
                  Valmistame vastupidavaid valgeid triipsatiinist voodipesusid, laudlinu, salvrätikuid ja profipõllesid spetsiaalselt majutus- ja toitlustusettevõtetele.
                </p>
                <ul className="text-xs text-stone-200 space-y-1.5 mb-6">
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span>Tööstuslikku pesu taluvad materjalid</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span>Soodsad hulgihinnad suurematele kogustele</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span>Kiire tarne ja pikaajaline tarnegarantii</span>
                  </li>
                </ul>
              </div>
              <button
                onClick={() => scrollTo('kontakt')}
                className="w-full py-2.5 px-4 bg-gradient-to-r from-amber-500 to-amber-600 text-stone-950 rounded-xl text-xs font-bold hover:opacity-90 transition-opacity flex items-center justify-center gap-1.5"
              >
                <span>Küsi pakkumist majutusasutusele</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 2. ALLHANGETÖÖD & B2B PARTNERLUS (#arikliendile) */}
      {/* ============================================================== */}
      <section id="arikliendile" className="py-16 bg-stone-900 text-white border-b border-stone-800 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-bold text-amber-400 tracking-widest uppercase bg-amber-950/60 px-3 py-1 rounded-full border border-amber-800/60">
                ALLHANGE JA LEPINGULINE TOOTMINE
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
                Usaldusväärne õmbluspartner Sinu brändile ja ettevõttele
              </h2>
              <p className="text-sm text-stone-300 leading-relaxed">
                Ruston Invest OÜ omab pikaajalist kogemust tekstiiltoodete allhanke ja seeriatootmise alal. Teostame töid vastavalt Teie tehnilisele dokumentatsioonile või aitame leida sobivad lahendused tootearenduses.
              </p>

              <div className="space-y-3 pt-2">
                <div className="flex items-start gap-3 bg-stone-800/60 p-3.5 rounded-xl border border-stone-700/60">
                  <ShieldCheck className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-sm text-white">Range kvaliteedikontroll</h4>
                    <p className="text-xs text-stone-400">Iga toode läbib põhjaliku kontrolli enne pakendamist ja kliendile üleandmist.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-stone-800/60 p-3.5 rounded-xl border border-stone-700/60">
                  <Scissors className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-sm text-white">Kaasaegne tööstuslik masinapark</h4>
                    <p className="text-xs text-stone-400">Otseõmblusmasinad, overlockid, palistusmasinad ja täpne juurdelõikuslaud.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-stone-800/60 p-3.5 rounded-xl border border-stone-700/60">
                  <Truck className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-sm text-white">Paindlikud partiid & Kiire tarne</h4>
                    <p className="text-xs text-stone-400">Võtame töösse nii väikepartiid (alates 50 tk) kui ka tuhandetesse ulatuvad seeriad.</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 flex flex-wrap gap-4">
                <a
                  href="tel:+3726556000"
                  className="bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold px-6 py-3 rounded-xl text-xs transition shadow-lg shadow-amber-500/20 flex items-center gap-2"
                >
                  <Phone className="w-4 h-4" />
                  <span>Helista: +372 655 6000</span>
                </a>
                <button
                  onClick={() => scrollTo('kontakt')}
                  className="bg-white/10 hover:bg-white/20 text-white px-5 py-3 rounded-xl text-xs font-semibold transition"
                >
                  Saada hinnapäring
                </button>
              </div>
            </div>

            {/* Right B2B Capabilities Box */}
            <div className="lg:col-span-6">
              <div className="bg-gradient-to-br from-stone-800/90 to-stone-900 border border-stone-700 rounded-2xl p-6 sm:p-8 shadow-2xl">
                <h3 className="font-bold text-lg text-white mb-6 border-b border-stone-700 pb-3 flex items-center justify-between">
                  <span>Mida me toodame allhankena?</span>
                  <span className="text-xs text-amber-400 font-semibold">Täisteenus</span>
                </h3>

                <div className="space-y-4 text-xs text-stone-300">
                  <div className="flex items-center justify-between border-b border-stone-800 pb-2.5">
                    <span className="font-medium">Köögitekstiilid (pajalapid, ahjukindad, linikud)</span>
                    <span className="text-emerald-400 font-bold flex items-center gap-1"><Check className="w-4 h-4" /> Seeriatootmine</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-stone-800 pb-2.5">
                    <span className="font-medium">Voodipesukomplektid ja kummiga linad</span>
                    <span className="text-emerald-400 font-bold flex items-center gap-1"><Check className="w-4 h-4" /> Suured mahud</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-stone-800 pb-2.5">
                    <span className="font-medium">Kardinad ja erimõõdulised aknakatted</span>
                    <span className="text-emerald-400 font-bold flex items-center gap-1"><Check className="w-4 h-4" /> Mõõdutöö</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-stone-800 pb-2.5">
                    <span className="font-medium">Tööpõlled, kittelriided ja vormirõivad</span>
                    <span className="text-emerald-400 font-bold flex items-center gap-1"><Check className="w-4 h-4" /> Tugevdatud</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-stone-800 pb-2.5">
                    <span className="font-medium">Reklaamkotid ja tekstiilkandekotid</span>
                    <span className="text-emerald-400 font-bold flex items-center gap-1"><Check className="w-4 h-4" /> Logovalmidus</span>
                  </div>
                  <div className="flex items-center justify-between pb-1">
                    <span className="font-medium">Juurdelõikus ja viimistlustööd</span>
                    <span className="text-emerald-400 font-bold flex items-center gap-1"><Check className="w-4 h-4" /> Sisaldub</span>
                  </div>
                </div>

                <div className="mt-8 bg-amber-950/40 border border-amber-800/50 rounded-xl p-4 text-center">
                  <p className="text-xs text-stone-300 mb-2">Allhanketööde tunnihind alates:</p>
                  <div className="text-3xl font-black text-amber-400">25 € <span className="text-xs font-normal text-stone-400">/ tund</span></div>
                  <p className="text-[11px] text-stone-400 mt-1">või fikseeritud tükitöö hind vastavalt toote keerukusele ja partii suurusele.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 3. PRICING SECTION (#hinnakiri) */}
      {/* ============================================================== */}
      <section id="hinnakiri" className="py-16 bg-[#fcfaf7] border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold text-amber-800 tracking-widest uppercase bg-amber-100 px-3 py-1 rounded-full border border-amber-300">
              LÄBIPAISTEV HINNASTUS
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900 mt-3">
              Õmblustööde ja teenuste näidishinnakiri
            </h2>
            <p className="text-sm text-stone-600 mt-2">
              Kõik hinnad on selged ja läbipaistvad. Enne töö alustamist kooskõlastame alati maksumuse.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="bg-white p-5 rounded-xl border border-stone-200 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-bold text-stone-900 text-sm">Tolmukotid tööstuslikele tolmuimejatele</h4>
                  <span className="font-extrabold text-amber-800 text-base">alates 2,50 € / tk</span>
                </div>
                <p className="text-xs text-stone-500">Mitmekihilisest mikrokiust/fliisist tolmukotid tööstusseadmetele. Hulgitellimused partiidena.</p>
              </div>
              <span className="text-[11px] text-emerald-600 font-medium mt-3">Partiid alates 50 tk</span>
            </div>

            <div className="bg-white p-5 rounded-xl border border-stone-200 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-bold text-stone-900 text-sm">Erimõõdus tolmukotid ja filterkotid</h4>
                  <span className="font-extrabold text-amber-800 text-base">kokkuleppel</span>
                </div>
                <p className="text-xs text-stone-500">Valmistamine vastavalt tööstusseadmete või ventilatsiooni erimõõtudele ja flantsidele.</p>
              </div>
              <span className="text-[11px] text-emerald-600 font-medium mt-3">Eritellimusel tootmine</span>
            </div>

            <div className="bg-white p-5 rounded-xl border border-stone-200 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-bold text-stone-900 text-sm">Flatlock lameõmbluste alltöövõtt</h4>
                  <span className="font-extrabold text-amber-800 text-base">25 € / h</span>
                </div>
                <p className="text-xs text-stone-500">4-nõelaline tööstuslik lameõmblustehnoloogia elastsetele spordirõivastele ja trikoopesule.</p>
              </div>
              <span className="text-[11px] text-emerald-600 font-medium mt-3">B2B alltöövõtt</span>
            </div>

            <div className="bg-white p-5 rounded-xl border border-stone-200 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-bold text-stone-900 text-sm">Kardinate palistus ja pael</h4>
                  <span className="font-extrabold text-amber-800 text-base">3–5 € / jm</span>
                </div>
                <p className="text-xs text-stone-500">Kardina allserva ja külgede korrektne palistus ning pliiats-kardinapaela õmblus.</p>
              </div>
              <span className="text-[11px] text-emerald-600 font-medium mt-3">Mõõtu õmblemine</span>
            </div>

            <div className="bg-white p-5 rounded-xl border border-stone-200 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-bold text-stone-900 text-sm">Erimõõdus tekikott</h4>
                  <span className="font-extrabold text-amber-800 text-base">alates 18 €</span>
                </div>
                <p className="text-xs text-stone-500">Tekikoti valmistamine tellija kangast või meie materjalidest, peidetud lukk või nööbid.</p>
              </div>
              <span className="text-[11px] text-emerald-600 font-medium mt-3">Mistahes mõõtmed</span>
            </div>

            <div className="bg-white p-5 rounded-xl border border-stone-200 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-bold text-stone-900 text-sm">Seeriaõmblus / Allhange</h4>
                  <span className="font-extrabold text-amber-800 text-base">25 € / h</span>
                </div>
                <p className="text-xs text-stone-500">Tööstuslik lepinguline õmblusteenus ettevõtetele. Suurematele partiidele tükitöö soodushinnad.</p>
              </div>
              <span className="text-[11px] text-emerald-600 font-medium mt-3">Küsi personaalset pakkumist</span>
            </div>
          </div>

          <div className="mt-8 text-center">
            <button
              onClick={() => setIsServicesOpen(true)}
              className="inline-flex items-center gap-2 text-xs font-bold text-amber-800 hover:underline"
            >
              <span>Ava detailne teenuste loetelu ja hinnakiri</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 4. PRODUCTS & SHOP SECTION (#pood) */}
      {/* ============================================================== */}
      <section id="pood" className="min-h-[75vh] border-b border-stone-200 bg-[#f7f5f0] py-10 sm:py-12">
        <main className="mx-auto w-full max-w-[1600px] px-4 sm:px-6">
          <div className="mb-6 flex flex-col gap-5 rounded-2xl bg-gradient-to-r from-amber-800 to-stone-900 p-5 text-white shadow-lg sm:flex-row sm:items-center sm:justify-between sm:p-7">
            <h2 className="flex shrink-0 flex-col leading-none">
              <span className="text-xs font-semibold tracking-[0.24em] text-amber-200 sm:text-sm">
                RUSTON INVEST
              </span>
              <span className="mt-1 text-3xl font-black tracking-tight sm:text-4xl">TOOTED & E-POOD</span>
            </h2>
            <label className="relative block w-full sm:max-w-2xl sm:flex-1">
              <span className="sr-only">{t('search_placeholder')}</span>
              <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-stone-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Otsi köögikomplekte, pajalappe, voodipesu, kardinaid..."
                className="w-full rounded-xl border border-white/30 bg-white py-3.5 pl-12 pr-4 text-sm text-stone-900 shadow-sm outline-none transition placeholder:text-stone-400 focus:border-amber-400 focus:ring-4 focus:ring-amber-400/30 sm:py-4"
              />
            </label>
          </div>

          {/* Catalog Layout: Left Category Sidebar + Right Product Grid */}
          <div className="flex flex-col lg:flex-row gap-6 items-start">
            <div className="w-full lg:w-72 lg:shrink-0">
              <CategorySidebar
                selectedL1={selectedL1}
                selectedL2={selectedL2}
                onSelectCategory={handleSelectCategory}
                products={PRODUCTS as any}
                minPrice={minPrice}
                maxPrice={maxPrice}
                setMinPrice={setMinPrice}
                setMaxPrice={setMaxPrice}
                processorFilter={processorFilter}
                setProcessorFilter={setProcessorFilter}
                memoryFilter={memoryFilter}
                setMemoryFilter={setMemoryFilter}
                diskFilter={diskFilter}
                setDiskFilter={setDiskFilter}
                operatingSystemFilter={operatingSystemFilter}
                setOperatingSystemFilter={setOperatingSystemFilter}
                conditionFilter={conditionFilter}
                setConditionFilter={setConditionFilter}
              />
            </div>
            <div className="flex-1 min-w-0 w-full overflow-hidden">
              <FiltersBar
                sortBy={sortBy}
                setSortBy={setSortBy}
                selectedBrand={selectedBrand}
                setSelectedBrand={setSelectedBrand}
                availableBrands={availableBrands}
                onReset={handleResetFilters}
              />
              <ProductGrid
                products={filteredProducts as any}
                onSelectProduct={(p: any) => setSelectedProduct(p)}
                onResetFilters={handleResetFilters}
              />
            </div>
          </div>
        </main>
      </section>

      {/* ============================================================== */}
      {/* 5. ABOUT US SECTION (#meist) */}
      {/* ============================================================== */}
      <section id="meist" className="py-16 bg-[#fcfaf7] border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-bold text-amber-800 tracking-widest uppercase bg-amber-100 px-3 py-1 rounded-full border border-amber-300">
                ETTEVÕTTEST
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900">
                Ruston Invest OÜ — 25+ aastat tekstiilitootmise kogemust
              </h2>
              <p className="text-sm text-stone-600 leading-relaxed">
                Ruston Invest OÜ on 1999. aastal asutatud Eesti tekstiiliettevõte, mille tootmine ja töökoda asuvad Tallinnas Veerenni tn 29a. Meie põhitegevuseks on kvaliteetsete kodutekstiilide (põhjamaises stiilis köögikomplektid, voodipesu, kardinad, laudlinad) tootmine ja lepingulised allhanketööd.
              </p>
              <p className="text-sm text-stone-600 leading-relaxed">
                Pikaajaline kogemus, kogenud meistrid ja tööstuslikud seadmed võimaldavad meil tagada kõrgeima õmbluskvaliteedi nii väikeste eritellimuste kui ka suurte seeriate puhul.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2">
                <div className="p-4 bg-white rounded-xl border border-stone-200 text-center shadow-sm">
                  <div className="text-2xl font-black text-amber-800">1999</div>
                  <div className="text-xs text-stone-500 mt-1">Asutamisaasta</div>
                </div>
                <div className="p-4 bg-white rounded-xl border border-stone-200 text-center shadow-sm">
                  <div className="text-2xl font-black text-amber-800">25+</div>
                  <div className="text-xs text-stone-500 mt-1">Aastat kogemust</div>
                </div>
                <div className="p-4 bg-white rounded-xl border border-stone-200 text-center shadow-sm">
                  <div className="text-2xl font-black text-amber-800">100%</div>
                  <div className="text-xs text-stone-500 mt-1">Eesti tootmine</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <div className="bg-stone-900 text-white rounded-2xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-base text-white">Ruston Kvaliteedilubadus</h3>
                    <p className="text-xs text-stone-400">Pühendumus parimale viimistlusele</p>
                  </div>
                </div>

                <ul className="space-y-3 text-xs text-stone-300">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <span><strong>Kvaliteetsed kangad:</strong> kasutame ainult kontrollitud kangaid (puuvill, satiin, naturaalne lina, OEKO-TEX sertifikaadid).</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <span><strong>Täpne rätsepatöö:</strong> tugevdatud õmblused, kvaliteetsed lukud ja puhas palistus tagavad toodete pika eluea.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <span><strong>Ametlik arve ja garantii:</strong> era- ja äriklientidele ametlik käibemaksuga arve ning rahulolugarantii.</span>
                  </li>
                </ul>

                <div className="mt-6 pt-4 border-t border-stone-800 flex items-center justify-between text-xs text-stone-400">
                  <span>Asukoht: Veerenni 29a, Tallinn</span>
                  <a href="tel:+3726556000" className="text-amber-400 font-bold hover:underline">
                    Tel: +372 655 6000
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 6. CONTACT & LOCATION SECTION (#kontakt) */}
      {/* ============================================================== */}
      <section id="kontakt" className="py-16 bg-[#f4f0e6] border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold text-amber-800 tracking-widest uppercase bg-amber-100 px-3 py-1 rounded-full border border-amber-300">
              VÕTA ÜHENDUST
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900 mt-3">
              Tule kohale või saada meile päring
            </h2>
            <p className="text-sm text-stone-600 mt-2">
              Meie õmblustöökoda asub Tallinnas Veerenni tänaval. Olete alati teretulnud kanganäidistega tutvuma!
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Box 1: Workshop Address */}
            <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm space-y-4">
              <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-800 flex items-center justify-center">
                <MapPin className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-base text-stone-900">Õmblustöökoda Tallinnas</h3>
              <div className="text-xs text-stone-600 space-y-1.5 leading-relaxed">
                <p className="font-semibold text-stone-800">Veerenni tn 29a, Tallinn, Harju maakond</p>
                <p>Kesklinna linnaosa (Veerenni tööstuskvartal)</p>
                <p className="text-emerald-600 font-medium pt-1">✓ Mugav ligipääs ja parkimine hoovis</p>
              </div>
              <a
                href="https://maps.google.com/?q=Veerenni+29a,+Tallinn"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-800 hover:underline pt-2"
              >
                <span>Ava Google Mapsis</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Box 2: Opening Hours & Phone */}
            <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm space-y-4">
              <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-800 flex items-center justify-center">
                <Clock className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-base text-stone-900">Lahtiolekuajad & Telefon</h3>
              <div className="text-xs text-stone-600 space-y-2">
                <div className="flex justify-between border-b border-stone-100 pb-1.5">
                  <span>Esmaspäev – Reede:</span>
                  <span className="font-bold text-stone-800">09:00 – 17:00</span>
                </div>
                <div className="flex justify-between border-b border-stone-100 pb-1.5">
                  <span>Laupäev – Pühapäev:</span>
                  <span className="text-stone-400">Kokkuleppel / Suletud</span>
                </div>
                <div className="pt-2">
                  <span className="block text-stone-500 mb-1">Otsene telefonikontakt:</span>
                  <a href="tel:+3726556000" className="text-lg font-black text-amber-800 hover:underline flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    +372 655 6000
                  </a>
                </div>
              </div>
            </div>

            {/* Box 3: Email & Business Details */}
            <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm space-y-4">
              <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-800 flex items-center justify-center">
                <Mail className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-base text-stone-900">E-post & Ettevõtte info</h3>
              <div className="text-xs text-stone-600 space-y-2 leading-relaxed">
                <div>
                  <span className="block text-stone-500 mb-0.5">Kirjuta meile:</span>
                  <a href="mailto:info@rustoninvest.eu" className="font-bold text-amber-800 hover:underline text-sm">
                    info@rustoninvest.eu
                  </a>
                </div>
                <div className="pt-2 border-t border-stone-100 space-y-0.5">
                  <p><strong>Ruston Invest OÜ</strong></p>
                  <p>Registrikood: 10618149</p>
                  <p>Veerenni tn 29a, Tallinn</p>
                  <p>Aastal 1999 asutatud tekstiiliettevõte</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer onOpenServicesModal={() => setIsServicesOpen(true)} />

      {/* Modals & Drawers */}
      <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
      <CartDrawer onOpenCheckout={() => setIsCheckoutOpen(true)} />
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        onOrderCompleted={(order) => {
          setIsCheckoutOpen(false);
          setCompletedOrder(order);
        }}
      />
      {completedOrder && <InvoiceView order={completedOrder} onClose={() => setCompletedOrder(null)} />}
      <ServicesModal isOpen={isServicesOpen} onClose={() => setIsServicesOpen(false)} />
    </div>
  );
}

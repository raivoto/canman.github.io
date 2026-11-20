'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'et' | 'en';

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  et: {
    // Header
    nav_services: 'Tootmine & Alltöövõtt',
    nav_business: 'B2B & Seeriaõmblus',
    nav_shop: 'E-Pood',
    nav_pricing: 'Hinnakiri',
    nav_about: 'Meist',
    nav_contact: 'Kontakt',
    nav_cart: 'Korv',
    search_placeholder: 'Otsi: soe pesu, trikoopesu, spordirõivad, alltöövõtt...',
    tagline: 'TRIKOOPESU • SOE PESU • SPORDIRÕIVAD • TOOTMINE JA ALLTÖÖVÕTT',
    phone_cta: '+372 655 6000',

    // Hero
    hero_badge: 'TRIKOO-, SOOJA PESU JA SPORDIRÕIVASTE TOOTMINE & ALLTÖÖVÕTT • TALLINN',
    hero_title_1: 'Trikoopesu, soe pesu ja spordirõivad — ',
    hero_title_highlight: 'tootmine & alltöövõtt',
    hero_title_2: ' Eestis',
    hero_subtitle: 'Spetsialiseeritud trikoo- ja sooja pesu (termopesu, meriinovill) ning funktsionaalsete spordiriiete tootmine. Täppis 4-nõela flatlock lameõmblused, seeriaõmbluse allhange brändidele ja spordiklubidele, lisaks Nordic disainiga köögikomplektid. Töökoda: Veerenni 29a, Tallinn.',
    btn_services: 'Alltöövõtt ja tootmine',
    btn_business: 'B2B seeriapakkumine',
    btn_shop: 'Vaata tooteid e-poes',

    // Trust pills
    trust_diag: 'Flatlock lameõmblused',
    trust_warranty: 'Garanteeritud kvaliteet',
    trust_location: 'Veerenni 29a, Tallinn',
    trust_callout: 'Kiire tarne üle Eesti',

    // Quick Help Box
    help_title: 'Vajad seeriaõmbluse või alltöövõtu pakkumist?',
    help_subtitle: 'Võtame vastu spordirõivaste, pesu ja tekstiilide seeriad',
    help_badge: 'KÜSI PAKKUMIST',
    help_name_label: 'Sinu nimi või ettevõte / klubi',
    help_name_placeholder: 'Nt. Spordiklubi OÜ või Eraisik',
    help_phone_label: 'Telefon või e-post *',
    help_issue_label: 'Mida soovid toota või tellida?',
    help_issue_placeholder: 'Nt. 200 kompressioonsärki lameõmblustega, soe pesu partiid, trikoopesu, köögikomplektid...',
    help_submit: 'Saada tootmispäring meistrile',
    help_call_text: 'Või võta otse ühendust:',
    help_sending: 'Saadan päringut...',
    help_send_error: 'Päringu saatmine ebaõnnestus. Palun proovi uuesti või võta meiega ühendust.',
    help_success_title: 'Päring saadeti edukalt!',
    help_success_body: 'Täname! Meie tootmisjuht võtab teiega ühendust ja koostab personaalse hinnapakkumise.',
    filter_title: 'Filtrid',
    filter_price: 'Hind',
    filter_min_price: 'Alates (€)',
    filter_max_price: 'Kuni (€)',
    filter_processor: 'Kangas / Materjal',
    filter_memory: 'Mõõt / Suurus',
    filter_disk: 'Otstarve',
    filter_operating_system: 'Kategooria',
    filter_condition: 'Seisukord',
    filter_all: 'Kõik',
    shop_title: 'RUSTON INVEST TOOTEVALIK',
    shop_search: 'Otsi soe pesu, spordirõivad, trikoo, tekstiil...',

    // Sections
    sec_services_badge: 'TOOTMINE JA ALLTÖÖVÕTT',
    sec_services_title: 'Spordirõivaste, trikoopesu ja tekstiilide seeriatootmine',
    sec_pricing_badge: 'LÄBIPAISTEV HINNASTUS',
    sec_pricing_title: 'Õmblustööde ja teenuste näidishinnakiri',
    sec_shop_badge: 'RUSTON E-POOD',
    sec_shop_title: 'Soe pesu, spordirõivad, trikoopesu & köögikomplektid',
    sec_about_badge: 'ETTEVÕTTEST',
    sec_about_title: 'Ruston Invest OÜ — 25+ aastat professionaalset tootmiskogemust',
    sec_contact_badge: 'VÕTA ÜHENDUST',
    sec_contact_title: 'Tule meie töökotta Veerenni 29a või küsi pakkumist',
  },
  en: {
    // Header
    nav_services: 'Production & Subcontracting',
    nav_business: 'B2B & Batch Sewing',
    nav_shop: 'E-Shop',
    nav_pricing: 'Price List',
    nav_about: 'About Us',
    nav_contact: 'Contact',
    nav_cart: 'Cart',
    search_placeholder: 'Search: thermal underwear, activewear, contract manufacturing...',
    tagline: 'THERMAL UNDERWEAR • ACTIVEWEAR • CONTRACT SEWING & PRODUCTION',
    phone_cta: '+372 655 6000',

    // Hero
    hero_badge: 'ACTIVEWEAR, THERMAL BASE LAYERS & CONTRACT SEWING • TALLINN, ESTONIA',
    hero_title_1: 'Thermal base layers, activewear & jersey — ',
    hero_title_highlight: 'manufacturing & subcontracting',
    hero_title_2: ' in Estonia',
    hero_subtitle: 'Contract manufacturing for sportswear brands, thermal base layers (Merino wool, technical compression fabrics) with 4-needle flatlock seams. Nordic kitchen sets and custom home textiles. Workshop: Veerenni 29a, Tallinn.',
    btn_services: 'Contract Manufacturing',
    btn_business: 'B2B Wholesale Inquiry',
    btn_shop: 'Browse Catalog',

    // Trust pills
    trust_diag: '4-Needle Flatlock Seams',
    trust_warranty: 'Guaranteed Quality',
    trust_location: 'Veerenni 29a, Tallinn',
    trust_callout: 'Fast Delivery Across EU',

    // Quick Help Box
    help_title: 'Need contract manufacturing or custom sewing?',
    help_subtitle: 'We produce activewear, thermal base layers, and home textiles',
    help_badge: 'GET A QUOTE',
    help_name_label: 'Your name or company / club',
    help_name_placeholder: 'e.g. Sports Club Ltd or Individual',
    help_phone_label: 'Phone or email *',
    help_issue_label: 'What do you wish to produce or order?',
    help_issue_placeholder: 'e.g. 200 compression tops with flatlock stitching, thermal base layer batches...',
    help_submit: 'Send production inquiry',
    help_call_text: 'Or reach us directly:',
    help_sending: 'Sending inquiry...',
    help_send_error: 'Failed to send inquiry. Please try again or reach out directly.',
    help_success_title: 'Inquiry sent successfully!',
    help_success_body: 'Thank you! Our production manager will contact you promptly with a quote.',
    filter_title: 'Filters',
    filter_price: 'Price',
    filter_min_price: 'From (€)',
    filter_max_price: 'To (€)',
    filter_processor: 'Fabric / Material',
    filter_memory: 'Size / Dimension',
    filter_disk: 'Purpose',
    filter_operating_system: 'Category',
    filter_condition: 'Condition',
    filter_all: 'All',
    shop_title: 'RUSTON INVEST CATALOG',
    shop_search: 'Search thermal base layers, sportswear, textiles...',

    // Sections
    sec_services_badge: 'MANUFACTURING & SUBCONTRACTING',
    sec_services_title: 'Specialized Activewear & Textile Batch Production',
    sec_pricing_badge: 'TRANSPARENT PRICING',
    sec_pricing_title: 'Sewing Services & Manufacturing Rates',
    sec_shop_badge: 'RUSTON SHOP',
    sec_shop_title: 'Thermal Base Layers, Activewear, Underwear & Kitchen Sets',
    sec_about_badge: 'ABOUT COMPANY',
    sec_about_title: 'Ruston Invest OÜ — 25+ Years of Manufacturing Experience',
    sec_contact_badge: 'CONTACT US',
    sec_contact_title: 'Visit our workshop at Veerenni 29a, Tallinn or get in touch',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Language>('et');

  useEffect(() => {
    const saved = localStorage.getItem('ruston_lang') as Language;
    if (saved && (saved === 'et' || saved === 'en')) {
      setLang(saved);
    }
  }, []);

  const changeLang = (l: Language) => {
    setLang(l);
    localStorage.setItem('ruston_lang', l);
  };

  const t = (key: string): string => {
    return translations[lang]?.[key] || translations['et']?.[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang: changeLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}

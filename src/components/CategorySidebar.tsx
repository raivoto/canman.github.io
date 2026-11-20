'use client';

import React, { useMemo, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import type { Condition } from '../types';

const safeLower = (value: unknown) => String(value || '').toLowerCase();

interface CategorySidebarProps {
  selectedL1: string | null;
  selectedL2: string | null;
  onSelectCategory: (level1: string | null, level2: string | null, level3: string | null) => void;
  products: any[];
  minPrice: number;
  maxPrice: number;
  setMinPrice: (value: number) => void;
  setMaxPrice: (value: number) => void;
  processorFilter: string;
  setProcessorFilter: (value: string) => void;
  memoryFilter: string;
  setMemoryFilter: (value: string) => void;
  diskFilter: string;
  setDiskFilter: (value: string) => void;
  operatingSystemFilter: string;
  setOperatingSystemFilter: (value: string) => void;
  conditionFilter: Condition | 'all';
  setConditionFilter: (value: Condition | 'all') => void;
}

export function CategorySidebar({
  selectedL1,
  selectedL2,
  onSelectCategory,
  products,
  minPrice,
  maxPrice,
  setMinPrice,
  setMaxPrice,
}: CategorySidebarProps) {
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const { t, lang } = useLanguage();

  const grouped = useMemo(() => {
    const map = new Map<string, { count: number; subs: Map<string, { count: number }> }>();
    (products || []).forEach((product) => {
      const rawL1 = String(product.categoryL1 || product.topCategory || product.category || 'Muu').trim();
      const rawL2 = String(product.categoryL2 || product.subCategory || '').trim();
      const baseL1 = rawL1;

      if (!map.has(baseL1)) map.set(baseL1, { count: 0, subs: new Map() });
      const category = map.get(baseL1)!;
      category.count++;
      const subcategory = rawL2;
      if (!subcategory) return;
      if (!category.subs.has(subcategory)) category.subs.set(subcategory, { count: 0 });
      category.subs.get(subcategory)!.count++;
    });
    return map;
  }, [products]);

  return (
    <div className="space-y-4">
      <section className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
        <h3 className="mb-4 font-bold tracking-widest text-stone-800 uppercase text-xs">
          {lang === 'en' ? 'Categories' : 'Kategooriad'}
        </h3>
        <div className="space-y-1">
          <button
            onClick={() => onSelectCategory(null, null, null)}
            className={`flex w-full justify-between rounded-xl px-3 py-2.5 text-left text-sm ${
              !selectedL1 ? 'bg-amber-800 text-white font-semibold' : 'hover:bg-stone-50 text-stone-700'
            }`}
          >
            <span>{lang === 'en' ? 'All categories' : 'Kõik tooted & teenused'}</span>
            <span className="rounded-full bg-black/10 px-2 text-xs">{products?.length || 0}</span>
          </button>
          {Array.from(grouped.entries()).map(([base, data]) => {
            const isActive = safeLower(selectedL1) === safeLower(base);
            const isOpen = open[base] ?? isActive;
            return (
              <div key={base}>
                <button
                  onClick={() => {
                    setOpen((current) => ({ ...current, [base]: !current[base] }));
                    onSelectCategory(base, null, null);
                  }}
                  className={`flex w-full justify-between rounded-xl px-3 py-2.5 text-left text-sm font-semibold transition ${
                    isActive ? 'bg-amber-50 text-amber-900 border border-amber-200' : 'hover:bg-stone-50 text-stone-700'
                  }`}
                >
                  <span>› {base}</span>
                  <span className="rounded-full bg-stone-100 px-2 text-xs">{data.count}</span>
                </button>
                {isOpen && (
                  <div className="ml-4 mt-1 space-y-1 border-l-2 border-stone-200 pl-3">
                    {Array.from(data.subs.entries()).map(([sub, subData]) => (
                      <button
                        key={sub}
                        onClick={() => onSelectCategory(base, sub, null)}
                        className={`flex w-full justify-between rounded-lg px-2 py-1.5 text-left text-xs ${
                          safeLower(selectedL2) === safeLower(sub)
                            ? 'bg-stone-900 text-white font-bold'
                            : 'text-stone-600 hover:bg-stone-50'
                        }`}
                      >
                        <span>{sub}</span>
                        <span>({subData.count})</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Price Filter */}
      <section className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm space-y-3">
        <h3 className="font-bold tracking-widest text-stone-800 uppercase text-xs">
          {t('filter_price')}
        </h3>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="block text-[11px] text-stone-500 mb-1">{t('filter_min_price')}</label>
            <input
              type="number"
              min="0"
              value={minPrice || ''}
              onChange={(e) => setMinPrice(Number(e.target.value))}
              placeholder="0"
              className="w-full border border-stone-200 rounded-lg p-2 text-xs outline-none focus:border-amber-700"
            />
          </div>
          <div>
            <label className="block text-[11px] text-stone-500 mb-1">{t('filter_max_price')}</label>
            <input
              type="number"
              min="0"
              value={maxPrice || ''}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              placeholder="100"
              className="w-full border border-stone-200 rounded-lg p-2 text-xs outline-none focus:border-amber-700"
            />
          </div>
        </div>
      </section>
    </div>
  );
}

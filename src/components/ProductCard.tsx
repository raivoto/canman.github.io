'use client';
import { ShoppingCart, CheckCircle2 } from 'lucide-react';

export default function ProductCard({ product, onSelectProduct }: any) {
  const main = product.images?.[0] || product.image || '/images/placeholder.svg';
  const title = product.title || product.name || '';
  const price = product.finalPrice || product.price || '';
  const brand = product.brand || 'Ruston';
  const stock = product.stock ?? product.qty ?? product.quantity ?? 1;

  return (
    <div
      onClick={() => onSelectProduct && onSelectProduct(product)}
      className="cursor-pointer bg-white rounded-xl border border-stone-200 overflow-hidden hover:shadow-lg hover:border-amber-400 transition-all flex flex-col justify-between"
    >
      <div className="aspect-square bg-stone-50 rounded-xl m-2 p-2 flex items-center justify-center overflow-hidden">
        <div className="w-full h-full bg-white rounded-lg flex items-center justify-center p-3">
          <img src={main} alt={title} className="max-w-full max-h-full object-contain rounded-md hover:scale-105 transition-transform duration-300" />
        </div>
      </div>

      <div className="px-4 pb-4 pt-1 flex flex-col flex-1 justify-between">
        <div>
          <div className="text-amber-800 text-[11px] font-bold tracking-wider mb-1">{brand.toUpperCase()}</div>
          <h3 className="text-sm font-semibold leading-snug line-clamp-2 text-stone-900 mb-2">
            {title}
          </h3>
          {product.shortSpec && (
            <p className="text-xs text-stone-500 line-clamp-1 mb-3">
              {product.shortSpec}
            </p>
          )}
        </div>

        <div>
          <div className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-800 text-[11px] font-medium px-2.5 py-0.5 rounded-full mb-3">
            <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Laos / Tellimisel
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-stone-100">
            <span className="text-lg font-black text-amber-900">€{price}</span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                if (onSelectProduct) onSelectProduct(product);
              }}
              className="bg-amber-800 hover:bg-amber-900 text-white rounded-full px-3.5 py-1.5 flex items-center gap-1.5 text-xs font-bold transition shadow-sm"
            >
              <ShoppingCart className="w-3.5 h-3.5" /> Vaata
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

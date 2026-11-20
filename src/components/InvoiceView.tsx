'use client';
import React from 'react';
import { Printer, CheckCircle, ArrowLeft, Mail } from 'lucide-react';
import { OrderDetails } from '../types';

interface InvoiceViewProps {
  order: OrderDetails;
  onClose: () => void;
}

export const InvoiceView: React.FC<InvoiceViewProps> = ({ order, onClose }) => {
  const handlePrint = () => {
    const content = document.getElementById('printable-invoice')?.innerHTML;
    if (!content) return;
    const win = window.open('', '', 'height=800,width=1000');
    if (!win) return;
    win.document.write(`
      <html>
        <head>
          <title>Ettemaksuarve ${order.orderNumber}</title>
          <style>
            @page { size: A4; margin: 12mm; }
            body { font-family: Arial, sans-serif; font-size: 12px; color: #1e293b; background: white; }
            table { width: 100%; border-collapse: collapse; }
            th { background: #b45309; color: white; padding: 10px; text-align: left; font-size: 11px; }
            td { padding: 10px; border-bottom: 1px solid #e2e8f0; }
            @media print { body { -webkit-print-color-adjust: exact; print-color-adjust: exact; } }
          </style>
        </head>
        <body>${content}</body>
      </html>
    `);
    win.document.close();
    win.focus();
    setTimeout(() => { win.print(); win.close(); }, 500);
  };

  const docTitle = order.paymentMethod === 'arve' ? 'Ettemaksu Arve / Proforma Invoice' : 'Tellimuse Kinnitus / Order Confirmation';

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-900/60 backdrop-blur-sm flex items-start justify-center px-4 pt-16 pb-4 print:!static print:!bg-white print:!p-0 print:!overflow-visible">
      <div className="bg-white rounded-2xl max-w-4xl w-full overflow-hidden shadow-2xl relative my-0 print:!shadow-none print:!rounded-none print:!m-0 print:!max-w-none print:!w-full">
        <div className="bg-amber-800 text-white p-4 flex flex-col sm:flex-row justify-between items-center gap-3 print:hidden">
          <div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-5 h-5 text-emerald-400" />
              <span className="font-bold text-sm">Tellimus #{order.orderNumber} - Ettemaksuarve valmis!</span>
            </div>
            <div className="text-[11px] text-amber-100 flex items-center gap-1 mt-0.5">
              <Mail className="w-3.5 h-3.5 text-amber-300" />
              <span>Saadetud: <strong>{order.customer.email}</strong> ja <strong>info@rustoninvest.eu</strong></span>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <button onClick={handlePrint} className="bg-white/20 hover:bg-white/30 text-white font-semibold px-3 py-1.5 rounded-lg text-xs transition flex items-center space-x-1">
              <Printer className="w-4 h-4" />
              <span>Prindi / PDF</span>
            </button>
            <button onClick={onClose} className="bg-amber-400 hover:bg-amber-500 text-stone-950 font-bold px-3 py-1.5 rounded-lg text-xs transition flex items-center space-x-1">
              <ArrowLeft className="w-4 h-4" />
              <span>Tagasi</span>
            </button>
          </div>
        </div>

        <div id="printable-invoice" className="p-8 text-slate-800 text-xs bg-white print:!p-0">
          <div className="flex justify-between items-start border-b-2 border-amber-800 pb-5 mb-5">
            <div>
              <h1 className="text-2xl font-black text-amber-900 tracking-tight mb-1">RUSTON INVEST <span className="text-amber-700 font-bold text-sm ml-1">OÜ</span></h1>
              <div className="mt-2 space-y-0.5 text-slate-700 text-xs leading-tight">
                <p><strong>Reg.nr.</strong> 10618149 | <strong>Õmblusettevõte</strong></p>
                <p>Veerenni tn 29a, Tallinn, Harju maakond</p>
                <p>Tel. +372 655 6000 | info@rustoninvest.eu</p>
                <p className="font-bold text-amber-900">Arvelduskonto: Swedbank / LHV</p>
              </div>
            </div>
            <div className="text-right">
              <div className="inline-block bg-amber-50 border border-amber-300 px-4 py-2 rounded-lg mb-2">
                <div className="text-[10px] uppercase font-black text-amber-800 tracking-wide">{docTitle}</div>
                <div className="text-lg font-black text-amber-900">Nr. {order.orderNumber}</div>
              </div>
              <p className="text-slate-500 text-xs">Kuupäev: <strong>{new Date(order.createdAt).toLocaleDateString('et-EE')}</strong></p>
              <p className="text-slate-500 text-xs">Maksetähtaeg: <strong>{new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toLocaleDateString('et-EE')}</strong></p>
              <p className="text-[10px] text-amber-700 mt-1 italic">* Tellimus valmistatakse või postitatakse pärast laekumist</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 mb-5 bg-stone-50 p-4 rounded-xl border border-stone-200">
            <div>
              <h3 className="font-bold text-amber-900 uppercase text-[11px] mb-2 border-b border-stone-200 pb-1">OSTJA / BUYER:</h3>
              <p className="font-bold text-sm text-slate-900">{order.customer.fullName}</p>
              {order.customer.companyName && <p className="font-semibold text-slate-700">{order.customer.companyName}</p>}
              <p className="text-slate-600 mt-1 text-xs">E-post: {order.customer.email}</p>
              <p className="text-slate-600 text-xs">Tel: {order.customer.phone}</p>
            </div>
            <div>
              <h3 className="font-bold text-amber-900 uppercase text-[11px] mb-2 border-b border-stone-200 pb-1">TARNE / DELIVERY:</h3>
              <p className="text-slate-700 text-xs">Tarneviis: <strong>{order.deliveryMethod === 'pakk'? 'Omniva / DPD / Itella Pakiautomaat' : 'Tulen ise järele: Veerenni 29a, Tallinn'}</strong></p>
              {order.deliveryMethod === 'pakk' && <p className="text-slate-800 font-semibold mt-1 text-xs">Aadress / Pakiautomaat: {order.customer.address}</p>}
              <p className="text-slate-700 mt-1 text-xs">Makseviis: <strong>{order.paymentMethod === 'arve'? 'Pangaülekanne (ettemaks)' : 'Kohapeal sularahas / kaardiga'}</strong></p>
            </div>
          </div>

          <div className="mb-5">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-amber-800 text-white text-[11px] uppercase font-bold">
                  <th className="py-2.5 px-3">Toode / Teenus</th>
                  <th className="py-2.5 px-3">Kirjeldus / Mõõt</th>
                  <th className="py-2.5 px-3 text-center">Kogus</th>
                  <th className="py-2.5 px-3 text-right">Hind</th>
                  <th className="py-2.5 px-3 text-right">Summa</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-xs">
                {order.items.map(({ product, quantity }) => (
                  <tr key={product.id}>
                    <td className="py-2.5 px-3 font-bold text-slate-900">{product.title}</td>
                    <td className="py-2.5 px-3 text-[11px] text-slate-600">{product.shortSpec || product.categoryL1}</td>
                    <td className="py-2.5 px-3 text-center font-bold">{quantity}</td>
                    <td className="py-2.5 px-3 text-right">€{product.price.toFixed(2)}</td>
                    <td className="py-2.5 px-3 text-right font-bold text-slate-900">€{(product.price * quantity).toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex justify-end mb-6">
            <div className="w-64 space-y-1 text-xs">
              <div className="flex justify-between text-slate-600">
                <span>Vahesumma:</span>
                <span>€{order.subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Tarne:</span>
                <span>€{order.deliveryFee.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Käibemaks 22%:</span>
                <span>€{order.tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-base font-black text-amber-950 border-t-2 border-amber-900 pt-2">
                <span>KOKKU TASUDA:</span>
                <span>€{order.total.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-200 pt-4 text-center text-slate-400 text-[11px]">
            Täname tellimuse eest! Küsimuste korral võtke ühendust info@rustoninvest.eu või tel +372 655 6000.
          </div>
        </div>
      </div>
    </div>
  );
};

import './globals.css';
import type { Metadata } from 'next';
import { CartProvider } from '../context/CartContext';
import { LanguageProvider } from '../context/LanguageContext';

export const metadata: Metadata = {
  title: 'Ruston Invest OÜ | Trikoopesu, Soe Pesu, Spordirõivad — Tootmine & Alltöövõtt Tallinnas',
  description: 'Ruston Invest OÜ (rustoninvest.eu): Trikoopesu, soe pesu (termopesu, meriino) ja spordirõivaste tootmine ning alltöövõtt (flatlock lameõmblused). Lisaks köögikomplektid, kodutekstiilid ja seeriaõmblus. Veerenni 29a, Tallinn.',
  keywords: [
    'trikoopesu',
    'soe pesu',
    'termopesu',
    'spordirõivad',
    'aktiivrõivad',
    'tootmine',
    'alltöövõtt',
    'allhange',
    'flatlock',
    'lameõmblus',
    'seeriaõmblus',
    'köögikomplektid',
    'pajalapid ja kindad',
    'õmblusteenused',
    'Tallinn',
    'Veerenni 29a',
    'Ruston Invest',
  ],
  authors: [{ name: 'Ruston Invest OÜ' }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="et" className="scroll-smooth">
      <body className="bg-[#fcfaf7] text-slate-900 min-h-screen flex flex-col font-sans">
        <LanguageProvider>
          <CartProvider>
            {children}
          </CartProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}

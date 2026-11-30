import React from 'react';
import { Gem, Sparkles, CheckCircle2, CreditCard, ArrowRight, ShieldCheck, Award, Truck } from 'lucide-react';
import { StoreConfig } from '../types/diamond';

interface HeroProps {
  config: StoreConfig;
  onExploreCatalog: () => void;
  onOpenQuickTable: () => void;
}

export const Hero: React.FC<HeroProps> = ({ config, onExploreCatalog, onOpenQuickTable }) => {
  return (
    <section id="hero" className="relative pt-12 pb-16 md:pt-20 md:pb-24 overflow-hidden border-b border-amber-500/20">
      {/* Background radial gold glow & dark marble accents */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-amber-500/10 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute top-10 right-10 w-48 h-48 bg-amber-400/5 blur-[90px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Luxury Seal */}
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-950/60 border border-amber-500/30 text-amber-300 text-xs sm:text-sm font-semibold tracking-widest uppercase mb-6 shadow-[0_0_20px_rgba(212,175,55,0.15)] animate-pulse">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Coleção Exclusiva de Pedras Preciosas</span>
            <Sparkles className="w-4 h-4 text-amber-400" />
          </div>

          {/* Main Title Inspired by Reference Image 2 */}
          <div className="relative mb-3">
            <h1 className="font-luxury text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-wider text-gold-gradient uppercase drop-shadow-md">
              Santo Diamante
            </h1>
            <div className="flex items-center justify-center gap-3 mt-1">
              <span className="h-[1px] w-12 sm:w-20 bg-gradient-to-r from-transparent via-amber-400 to-transparent" />
              <p className="font-subluxury text-lg sm:text-2xl text-amber-200/90 italic tracking-widest">
                Especialistas em Diamantes
              </p>
              <span className="h-[1px] w-12 sm:w-20 bg-gradient-to-r from-transparent via-amber-400 to-transparent" />
            </div>
            <p className="text-xs sm:text-sm tracking-[0.3em] uppercase text-amber-400/80 font-medium mt-1">
              Naturais e Diamantes CVD
            </p>
          </div>

          {/* Diamond Highlight Badge from Image 2 */}
          <div className="mt-4 mb-8 inline-block">
            <div className="relative px-6 py-2 rounded-2xl bg-gradient-to-r from-amber-500/15 via-amber-500/25 to-amber-500/15 border border-amber-400/40 backdrop-blur-sm shadow-[0_0_25px_rgba(212,175,55,0.2)]">
              <div className="flex items-center gap-2 text-amber-200 font-luxury font-bold text-base sm:text-xl tracking-wider uppercase">
                <span className="text-amber-400">✦</span>
                <span>DIAMANTES VVS1, COR D (INCOLOR)</span>
                <span className="text-amber-400">✦</span>
              </div>
            </div>
          </div>

          {/* Description */}
          <p className="text-stone-300 text-sm sm:text-base md:text-lg max-w-2xl font-light leading-relaxed mb-8">
            Gemas de excelência óptica incomparável, com fogo, brilho e dispersão máxima. 
            Do delicado brilhante de <strong className="text-amber-200 font-semibold">1mm (0.005 ct)</strong> ao 
            imponente solitário de <strong className="text-amber-200 font-semibold">12mm (6 ct)</strong>. 
            Direto para joalheiros, designers e clientes exigentes.
          </p>

          {/* Payment Badges from Image 2 */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-10">
            <div className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-stone-900/90 border border-amber-500/40 text-amber-200 text-xs sm:text-sm font-semibold shadow-md">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Desconto PIX ({config.pixDiscountPercent}% OFF à vista)</span>
            </div>
            <div className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-stone-900/90 border border-amber-500/40 text-amber-200 text-xs sm:text-sm font-semibold shadow-md">
              <CreditCard className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Cartão até {config.maxInstallments}x (com acréscimo)</span>
            </div>
          </div>

          {/* Call to Actions */}
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            <button
              onClick={onExploreCatalog}
              className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-amber-600 text-stone-950 font-bold text-sm tracking-wider uppercase shadow-[0_0_30px_rgba(212,175,55,0.4)] hover:shadow-[0_0_40px_rgba(212,175,55,0.6)] hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              <Gem className="w-5 h-5 text-stone-950" />
              <span>Explorar Vitrine de Luxo</span>
              <ArrowRight className="w-4 h-4 text-stone-950" />
            </button>

            <button
              onClick={onOpenQuickTable}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-stone-900/80 hover:bg-stone-800 border border-amber-500/40 text-amber-200 font-semibold text-sm tracking-wider uppercase transition-all"
            >
              <span>Ver Tabela de Tamanhos & Preços</span>
            </button>
          </div>

          {/* Trust Guarantees */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-16 pt-8 border-t border-amber-500/15 w-full max-w-4xl text-left">
            <div className="flex items-start gap-3 p-3 rounded-lg bg-stone-900/40 border border-amber-500/10">
              <ShieldCheck className="w-6 h-6 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <h4 className="font-semibold text-amber-100 text-xs sm:text-sm uppercase tracking-wide">100% Diamante Real</h4>
                <p className="text-stone-400 text-xs mt-0.5">Mesma dureza 10 Mohs, índice de refração 2.42 e composição de carbono puro.</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 rounded-lg bg-stone-900/40 border border-amber-500/10">
              <Award className="w-6 h-6 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <h4 className="font-semibold text-amber-100 text-xs sm:text-sm uppercase tracking-wide">Pureza VVS1 & Cor D</h4>
                <p className="text-stone-400 text-xs mt-0.5">Gemas selecionadas sob rigoroso critério gemológico para máxima translucidez.</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 rounded-lg bg-stone-900/40 border border-amber-500/10">
              <Truck className="w-6 h-6 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <h4 className="font-semibold text-amber-100 text-xs sm:text-sm uppercase tracking-wide">Envio Assegurado</h4>
                <p className="text-stone-400 text-xs mt-0.5">Despacho com seguro total e embalagem blindada para todo o território nacional.</p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

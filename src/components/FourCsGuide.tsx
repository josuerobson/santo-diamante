import React from 'react';
import { Award, Sparkles, Gem, Eye, ShieldCheck } from 'lucide-react';

export const FourCsGuide: React.FC = () => {
  return (
    <section id="four-cs" className="py-16 md:py-24 border-b border-amber-500/20 bg-[#07070a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-amber-400 font-semibold mb-2">
            <Award className="w-3.5 h-3.5" />
            <span>Padrão Internacional GIA / IGI</span>
          </div>
          <h2 className="font-luxury text-3xl sm:text-4xl md:text-5xl font-bold text-gold-gradient uppercase">
            O Guia dos 4Cs do Diamante
          </h2>
          <p className="text-stone-300 text-sm sm:text-base mt-3 leading-relaxed">
            Entenda como avaliar o valor, a raridade e a beleza de cada pedra preciosa no catálogo da Santo Diamante.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* 1. Carat */}
          <div className="p-6 rounded-2xl bg-stone-900/60 border border-amber-500/20 hover:border-amber-400/50 transition-all flex flex-col justify-between">
            <div className="space-y-3">
              <span className="font-mono text-xs font-bold text-amber-400 uppercase tracking-widest">
                01. CARAT (QUILATES)
              </span>
              <h3 className="font-luxury text-xl font-bold text-stone-100">
                Peso & Proporção
              </h3>
              <p className="text-xs text-stone-400 leading-relaxed">
                1 quilate (ct) equivale exatamente a 100 pontos (0,20g). Nossos diamantes variam de <strong className="text-amber-200">1mm (0.005 ct)</strong> para cravações pavê refinadas até imponentes solitários de <strong className="text-amber-200">12mm (6.00 ct)</strong>.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-stone-800 text-[11px] text-amber-300/80">
              ✦ Precisão milimétrica garantida
            </div>
          </div>

          {/* 2. Color */}
          <div className="p-6 rounded-2xl bg-stone-900/60 border border-amber-500/20 hover:border-amber-400/50 transition-all flex flex-col justify-between">
            <div className="space-y-3">
              <span className="font-mono text-xs font-bold text-amber-400 uppercase tracking-widest">
                02. COLOR (COR)
              </span>
              <h3 className="font-luxury text-xl font-bold text-stone-100">
                Cor D (Grau Máximo)
              </h3>
              <p className="text-xs text-stone-400 leading-relaxed">
                A escala internacional de cores vai de D (totalmente incolor e transparente) a Z (amarelado). A Santo Diamante trabalha primariamente com a cobiçada <strong className="text-amber-200">Cor D</strong> e Cor F (brancos raros).
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-stone-800 text-[11px] text-amber-300/80">
              ✦ Ausência total de tons amarelados
            </div>
          </div>

          {/* 3. Clarity */}
          <div className="p-6 rounded-2xl bg-stone-900/60 border border-amber-500/20 hover:border-amber-400/50 transition-all flex flex-col justify-between">
            <div className="space-y-3">
              <span className="font-mono text-xs font-bold text-amber-400 uppercase tracking-widest">
                03. CLARITY (PUREZA)
              </span>
              <h3 className="font-luxury text-xl font-bold text-stone-100">
                Pureza VVS1
              </h3>
              <p className="text-xs text-stone-400 leading-relaxed">
                <em>Very Very Slightly Included</em> (VVS1): micro-inclusões invisíveis a olho nu, extremamente difíceis de localizar mesmo sob aumento microscópico de 10x por gemologistas experientes.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-stone-800 text-[11px] text-amber-300/80">
              ✦ Cristal 100% límpido a olho nu
            </div>
          </div>

          {/* 4. Cut */}
          <div className="p-6 rounded-2xl bg-stone-900/60 border border-amber-500/20 hover:border-amber-400/50 transition-all flex flex-col justify-between">
            <div className="space-y-3">
              <span className="font-mono text-xs font-bold text-amber-400 uppercase tracking-widest">
                04. CUT (LAPIDAÇÃO)
              </span>
              <h3 className="font-luxury text-xl font-bold text-stone-100">
                Lapidação Ideal
              </h3>
              <p className="text-xs text-stone-400 leading-relaxed">
                Lapidação com 57 ou 58 facetas perfeitamente simétricas (Brilhante Redondo). Garante o retorno total de luz para os olhos, gerando o brilho (brilliance) e fogo (fogo de dispersão cromática).
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-stone-800 text-[11px] text-amber-300/80">
              ✦ Simetria e Polimento Excelentes
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

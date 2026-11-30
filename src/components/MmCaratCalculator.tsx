import React, { useState } from 'react';
import { Diamond, StoreConfig } from '../types/diamond';
import { formatBRL, calcPixPrice } from '../utils/formatters';
import { Scale, Sparkles, ArrowRight, ShoppingBag } from 'lucide-react';

interface MmCaratCalculatorProps {
  diamonds: Diamond[];
  config: StoreConfig;
  onAddToCart: (diamond: Diamond) => void;
  onSelectDiamond: (diamond: Diamond) => void;
}

export const MmCaratCalculator: React.FC<MmCaratCalculatorProps> = ({
  diamonds,
  config,
  onAddToCart,
  onSelectDiamond,
}) => {
  const [selectedMm, setSelectedMm] = useState<number>(6.5);

  // Encontra o diamante mais próximo no catálogo
  const closestDiamond = diamonds.reduce((prev, curr) => {
    return Math.abs(curr.sizeMm - selectedMm) < Math.abs(prev.sizeMm - selectedMm) ? curr : prev;
  }, diamonds[0]);

  const pixPrice = closestDiamond ? calcPixPrice(closestDiamond.price, config.pixDiscountPercent) : 0;

  return (
    <section id="calculator" className="py-16 md:py-20 relative border-b border-amber-500/20 bg-[#07070a]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-amber-400 font-semibold mb-2">
            <Scale className="w-3.5 h-3.5" />
            <span>Ferramenta Interativa de Gemologia</span>
          </div>
          <h2 className="font-luxury text-2xl sm:text-3xl md:text-4xl font-bold text-gold-gradient uppercase">
            Calculadora de Conversão MM ⇄ Quilates
          </h2>
          <p className="text-stone-400 text-xs sm:text-sm mt-1 max-w-xl mx-auto">
            Descubra o tamanho exato da pedra para a sua montagem, anel solitário ou par de brincos.
          </p>
        </div>

        <div className="bg-[#0e0e14] border border-amber-500/30 rounded-2xl p-6 sm:p-8 shadow-xl">
          
          {/* Slider & Presets */}
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <label className="text-sm font-semibold text-amber-100 uppercase tracking-wider">
                Diâmetro da Gema (Milímetros):
              </label>
              <div className="flex items-center gap-2">
                <span className="font-mono text-2xl sm:text-3xl font-bold text-amber-300">
                  {selectedMm}
                </span>
                <span className="text-stone-400 text-sm">mm</span>
              </div>
            </div>

            <input
              type="range"
              min="1"
              max="12"
              step="0.5"
              value={selectedMm}
              onChange={(e) => setSelectedMm(parseFloat(e.target.value))}
              className="w-full h-2.5 bg-stone-800 rounded-lg appearance-none cursor-pointer accent-amber-400 hover:accent-amber-300 transition-all"
            />

            {/* Quick Presets Buttons */}
            <div className="flex items-center gap-2 flex-wrap justify-center">
              <span className="text-xs text-stone-500 mr-2">Atalhos rápidos:</span>
              {[1, 3, 4, 5, 6, 6.5, 8, 9, 10, 12].map((mm) => (
                <button
                  key={mm}
                  onClick={() => setSelectedMm(mm)}
                  className={`px-2.5 py-1 rounded text-xs font-mono transition-all ${
                    selectedMm === mm
                      ? 'bg-amber-500 text-black font-bold shadow-[0_0_10px_rgba(212,175,55,0.4)]'
                      : 'bg-stone-900 border border-stone-800 text-stone-300 hover:border-amber-500/40'
                  }`}
                >
                  {mm}mm
                </button>
              ))}
            </div>
          </div>

          {/* Result Card Match */}
          {closestDiamond && (
            <div className="mt-8 pt-6 border-t border-amber-500/20 bg-stone-950/70 rounded-xl p-5 border border-amber-500/15">
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                
                {/* Visual Scale Circle */}
                <div className="flex flex-col items-center">
                  <div className="w-28 h-28 rounded-full border border-dashed border-amber-500/40 flex items-center justify-center bg-stone-900/50 relative">
                    <div
                      style={{
                        width: `${Math.max(12, Math.min(95, closestDiamond.sizeMm * 7.5))}px`,
                        height: `${Math.max(12, Math.min(95, closestDiamond.sizeMm * 7.5))}px`,
                      }}
                      className="rounded-full bg-gradient-to-tr from-amber-200 via-white to-amber-300 shadow-[0_0_20px_rgba(255,255,255,0.7)] flex items-center justify-center text-[10px] text-black font-bold font-mono transition-all duration-300"
                    >
                      ✦
                    </div>
                  </div>
                  <span className="text-[10px] text-stone-400 mt-2 font-mono uppercase tracking-wider">
                    Escala proporcional ({closestDiamond.sizeMmLabel})
                  </span>
                </div>

                {/* Match Specs */}
                <div className="flex-1 text-center md:text-left space-y-2">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-medium">
                    <Sparkles className="w-3 h-3" />
                    <span>Gema Correspondente no Catálogo</span>
                  </div>

                  <h3 className="font-luxury text-xl sm:text-2xl font-bold text-amber-100">
                    {closestDiamond.shapeLabel} ({closestDiamond.sizeMmLabel})
                  </h3>

                  <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
                    Classificação <strong className="text-amber-200">{closestDiamond.clarity}</strong>, 
                    Cor <strong className="text-amber-200">{closestDiamond.color} ({closestDiamond.colorDescription})</strong>. 
                    Método <strong className="text-amber-200">{closestDiamond.method}</strong>. Código: <span className="font-mono text-amber-400">{closestDiamond.code}</span>.
                  </p>

                  <div className="flex items-baseline gap-3 justify-center md:justify-start pt-1">
                    <span className="text-2xl font-bold text-amber-300 font-mono">
                      {formatBRL(pixPrice)}
                    </span>
                    <span className="text-xs text-emerald-400 font-medium">
                      à vista com {config.pixDiscountPercent}% de Desconto PIX
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col gap-2 w-full md:w-auto">
                  <button
                    onClick={() => onAddToCart(closestDiamond)}
                    className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs tracking-wider uppercase transition-all shadow-md"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Adicionar à Bolsa</span>
                  </button>

                  <button
                    onClick={() => onSelectDiamond(closestDiamond)}
                    className="flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-stone-900 hover:bg-stone-800 border border-amber-500/30 text-stone-300 hover:text-amber-200 text-xs transition-all"
                  >
                    <span>Ver Ficha Técnica</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
};

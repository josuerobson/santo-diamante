import React, { useState } from 'react';
import { Diamond, StoreConfig } from '../types/diamond';
import { formatBRL, calcPixPrice } from '../utils/formatters';
import { Check, ShoppingBag, Sparkles, HelpCircle } from 'lucide-react';

interface PriceQuickTableProps {
  diamonds: Diamond[];
  config: StoreConfig;
  onAddToCart: (diamond: Diamond) => void;
  onSelectDiamond: (diamond: Diamond) => void;
}

export const PriceQuickTable: React.FC<PriceQuickTableProps> = ({
  diamonds,
  config,
  onAddToCart,
  onSelectDiamond,
}) => {
  const [pricingMode, setPricingMode] = useState<'standard' | 'pix' | 'installments'>('pix');
  const [addedIds, setAddedIds] = useState<{ [key: string]: boolean }>({});

  const handleAdd = (d: Diamond) => {
    onAddToCart(d);
    setAddedIds(prev => ({ ...prev, [d.id]: true }));
    setTimeout(() => {
      setAddedIds(prev => ({ ...prev, [d.id]: false }));
    }, 1500);
  };

  // Ordenar diamantes por tamanho crescente para tabela lógica
  const sortedDiamonds = [...diamonds].sort((a, b) => a.sizeMm - b.sizeMm);

  return (
    <section id="price-table" className="py-16 md:py-20 relative border-b border-amber-500/20 bg-[#09090d]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-amber-400 font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Consulta Rápida de Valores</span>
          </div>
          <h2 className="font-luxury text-2xl sm:text-3xl md:text-4xl font-bold text-gold-gradient uppercase">
            Tabela de Diamantes CVD & Naturais
          </h2>
          <p className="text-stone-400 text-xs sm:text-sm mt-1 max-w-xl mx-auto">
            Padronização internacional de diâmetro (mm), peso em quilates (CT) e pontuação com pureza VVS1 e Cor D.
          </p>

          {/* Pricing Toggle Tabs */}
          <div className="inline-flex p-1 mt-6 rounded-xl bg-stone-900 border border-amber-500/30">
            <button
              onClick={() => setPricingMode('pix')}
              className={`px-4 py-2 rounded-lg text-xs font-semibold tracking-wide transition-all ${
                pricingMode === 'pix'
                  ? 'bg-amber-500 text-stone-950 shadow-md font-bold'
                  : 'text-stone-300 hover:text-amber-300'
              }`}
            >
              ⚡ Com Desconto PIX (-{config.pixDiscountPercent}%)
            </button>
            <button
              onClick={() => setPricingMode('standard')}
              className={`px-4 py-2 rounded-lg text-xs font-semibold tracking-wide transition-all ${
                pricingMode === 'standard'
                  ? 'bg-amber-500 text-stone-950 shadow-md font-bold'
                  : 'text-stone-300 hover:text-amber-300'
              }`}
            >
              Tabela Base
            </button>
            <button
              onClick={() => setPricingMode('installments')}
              className={`px-4 py-2 rounded-lg text-xs font-semibold tracking-wide transition-all ${
                pricingMode === 'installments'
                  ? 'bg-amber-500 text-stone-950 shadow-md font-bold'
                  : 'text-stone-300 hover:text-amber-300'
              }`}
            >
              💳 Até {config.maxInstallments}x no Cartão
            </button>
          </div>
        </div>

        {/* Luxury Gold Box Frame Recreating Image 2 */}
        <div className="relative rounded-2xl p-1 bg-gradient-to-b from-amber-400/50 via-amber-700/20 to-amber-500/40 shadow-[0_0_40px_rgba(212,175,55,0.15)]">
          <div className="bg-[#0b0b10] rounded-[14px] p-4 sm:p-7 border border-amber-400/20">
            
            {/* Header banner inside card */}
            <div className="text-center pb-4 mb-4 border-b border-amber-500/20">
              <span className="font-luxury text-lg sm:text-xl font-bold tracking-widest text-amber-200 uppercase">
                ✦ DIAMANTES VVS1, COR D (INCOLOR) ✦
              </span>
              <p className="text-[11px] text-amber-400/80 uppercase tracking-widest mt-0.5">
                Valores Unitários para Pronta Entrega
              </p>
            </div>

            {/* Rows */}
            <div className="space-y-2.5">
              {sortedDiamonds.map((diamond) => {
                const pixPrice = calcPixPrice(diamond.price, config.pixDiscountPercent);
                const installmentPrice = diamond.price / config.maxInstallments;
                const isAdded = !!addedIds[diamond.id];

                return (
                  <div
                    key={diamond.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 sm:p-4 rounded-xl bg-stone-900/60 hover:bg-stone-800/80 border border-amber-500/15 hover:border-amber-400/50 transition-all group"
                  >
                    {/* Left: Spec info */}
                    <div 
                      onClick={() => onSelectDiamond(diamond)}
                      className="flex items-center gap-3 cursor-pointer"
                    >
                      <span className="text-amber-400 text-base">✦</span>
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-bold text-stone-100 text-sm sm:text-base tracking-wide group-hover:text-amber-200 transition-colors">
                            {diamond.sizeMmLabel} / {diamond.carat >= 1 ? `${diamond.carat}CT` : `${diamond.carat}CT`} ({diamond.points} PONTOS)
                          </span>
                          {diamond.minLot && diamond.minLot > 1 && (
                            <span className="text-[10px] bg-amber-950 text-amber-300 px-2 py-0.5 rounded border border-amber-500/30 font-medium">
                              {diamond.notes || `Lote Mín. ${diamond.minLot}un`}
                            </span>
                          )}
                          <span className="text-[10px] text-stone-400 font-mono">
                            [{diamond.code}]
                          </span>
                        </div>
                        <p className="text-xs text-stone-400 mt-0.5">
                          {diamond.shape} • {diamond.clarity} • Cor {diamond.color} • Método {diamond.method}
                        </p>
                      </div>
                    </div>

                    {/* Right: Value & Fast Add */}
                    <div className="flex items-center justify-between sm:justify-end gap-3 pt-2 sm:pt-0 border-t sm:border-t-0 border-stone-800">
                      <div className="text-right">
                        {pricingMode === 'pix' ? (
                          <>
                            <div className="font-bold text-base sm:text-lg text-amber-300 font-mono tracking-tight">
                              {formatBRL(pixPrice)} <span className="text-xs text-stone-400 font-sans font-normal">UN</span>
                            </div>
                            <div className="text-[10px] text-emerald-400 line-through text-stone-500 font-mono">
                              de {formatBRL(diamond.price)}
                            </div>
                          </>
                        ) : pricingMode === 'installments' ? (
                          <>
                            <div className="font-bold text-base sm:text-lg text-amber-200 font-mono tracking-tight">
                              {config.maxInstallments}x de {formatBRL(installmentPrice)}
                            </div>
                            <div className="text-[10px] text-stone-400">
                              Total no cartão: {formatBRL(diamond.price)}
                            </div>
                          </>
                        ) : (
                          <>
                            <div className="font-bold text-base sm:text-lg text-amber-200 font-mono tracking-tight">
                              {formatBRL(diamond.price)} <span className="text-xs text-stone-400 font-sans font-normal">UN</span>
                            </div>
                            <div className="text-[10px] text-stone-400">
                              Tabela à vista
                            </div>
                          </>
                        )}
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => onSelectDiamond(diamond)}
                          className="p-2 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300 hover:text-amber-200 transition-colors"
                          title="Ver Laudo e Detalhes da Gema"
                        >
                          <HelpCircle className="w-4 h-4" />
                        </button>

                        <button
                          onClick={() => handleAdd(diamond)}
                          className={`flex items-center gap-1 px-3 py-2 rounded-lg text-xs font-semibold tracking-wide transition-all ${
                            isAdded
                              ? 'bg-emerald-600 text-white'
                              : 'bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold hover:shadow-[0_0_12px_rgba(212,175,55,0.4)]'
                          }`}
                        >
                          {isAdded ? (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              <span className="hidden sm:inline">Adicionado!</span>
                            </>
                          ) : (
                            <>
                              <ShoppingBag className="w-3.5 h-3.5" />
                              <span>Adicionar</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom info footer note matching Image 2 */}
            <div className="mt-6 pt-4 border-t border-amber-500/20 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-400 gap-2">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Disponibilidade imediata para envio com nota e certificado
              </span>
              <span className="font-luxury text-amber-300 tracking-widest text-[11px]">
                ✦ SANTO DIAMANTE V° ✦
              </span>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

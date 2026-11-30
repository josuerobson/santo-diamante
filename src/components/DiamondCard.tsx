import React, { useState } from 'react';
import { Diamond, StoreConfig } from '../types/diamond';
import { formatBRL, calcPixPrice, generateSingleDiamondWhatsAppUrl } from '../utils/formatters';
import { ShoppingBag, MessageSquare, ZoomIn, Check, Sparkles } from 'lucide-react';

interface DiamondCardProps {
  diamond: Diamond;
  config: StoreConfig;
  onAddToCart: (diamond: Diamond) => void;
  onOpenDetails: (diamond: Diamond) => void;
}

export const DiamondCard: React.FC<DiamondCardProps> = ({
  diamond,
  config,
  onAddToCart,
  onOpenDetails,
}) => {
  const [justAdded, setJustAdded] = useState(false);
  const pixPrice = calcPixPrice(diamond.price, config.pixDiscountPercent);

  const handleAdd = () => {
    onAddToCart(diamond);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1500);
  };

  const directWhatsAppUrl = generateSingleDiamondWhatsAppUrl(diamond, config, 'pix');

  return (
    <div className="relative group rounded-xl p-[1px] bg-gradient-to-b from-amber-400/50 via-amber-700/20 to-amber-500/40 hover:from-amber-300 hover:to-amber-500 transition-all duration-300 shadow-[0_4px_25px_rgba(0,0,0,0.6)] hover:shadow-[0_0_35px_rgba(212,175,55,0.25)] flex flex-col justify-between">
      
      {/* Outer Card Luxury Frame */}
      <div className="bg-[#0b0b10] rounded-[11px] p-4 sm:p-5 h-full flex flex-col justify-between border border-amber-400/20 relative overflow-hidden">
        
        {/* Subtle background diamond watermark */}
        <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl pointer-events-none" />

        {/* Top Badges */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] uppercase font-mono tracking-wider px-2 py-0.5 rounded bg-stone-900 border border-amber-500/30 text-amber-300">
              {diamond.code}
            </span>
            {diamond.featured && (
              <span className="text-[10px] uppercase font-semibold tracking-wider px-2 py-0.5 rounded bg-gradient-to-r from-amber-500 to-amber-400 text-stone-950 flex items-center gap-1">
                <Sparkles className="w-2.5 h-2.5" />
                Destaque
              </span>
            )}
          </div>

          <button
            onClick={() => onOpenDetails(diamond)}
            className="text-stone-400 hover:text-amber-300 p-1 rounded-md hover:bg-stone-900 transition-colors"
            title="Ver Laudo e Zoom 360"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
        </div>

        {/* Card Body recreating exact design from Image 1 */}
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4">
          
          {/* Left: Diamond Facet Illustration with Realistic Glow */}
          <div 
            onClick={() => onOpenDetails(diamond)}
            className="w-28 h-28 sm:w-32 sm:h-32 shrink-0 rounded-xl bg-gradient-to-b from-stone-900 to-black border border-amber-500/30 flex items-center justify-center relative p-2 cursor-pointer group-hover:border-amber-400 transition-all shadow-inner overflow-hidden"
          >
            {/* Diamond Brilliant Graphic */}
            <svg
              viewBox="0 0 100 100"
              className="w-20 h-20 sm:w-24 sm:h-24 filter drop-shadow-[0_0_12px_rgba(255,255,255,0.7)] group-hover:scale-105 transition-transform duration-500"
            >
              <defs>
                <radialGradient id={`glow-${diamond.id}`} cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
                  <stop offset="40%" stopColor="#fef08a" stopOpacity="0.7" />
                  <stop offset="70%" stopColor="#93c5fd" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#60a5fa" stopOpacity="0" />
                </radialGradient>
              </defs>
              <circle cx="50" cy="50" r="46" fill={`url(#glow-${diamond.id})`} opacity="0.3" />
              {/* Outer Facets */}
              <circle cx="50" cy="50" r="44" stroke="#e5e7eb" strokeWidth="1" fill="none" opacity="0.8" />
              <polygon points="50,6 63,18 78,14 82,29 94,37 89,51 94,65 82,73 78,88 63,84 50,96 37,84 22,88 18,73 6,65 11,51 6,37 18,29 22,14 37,18" stroke="#ffffff" strokeWidth="0.8" fill="rgba(255,255,255,0.05)" />
              {/* Star facets */}
              <polygon points="50,16 68,26 84,44 84,58 68,76 50,86 32,76 16,58 16,44 32,26" stroke="#f3f4f6" strokeWidth="0.7" fill="none" opacity="0.9" />
              {/* Table / Center polygon */}
              <polygon points="50,30 64,36 70,50 64,64 50,70 36,64 30,50 36,36" stroke="#ffffff" strokeWidth="1" fill="rgba(255,255,255,0.15)" />
              {/* Cross facets */}
              <line x1="50" y1="6" x2="50" y2="30" stroke="#ffffff" strokeWidth="0.6" />
              <line x1="50" y1="70" x2="50" y2="96" stroke="#ffffff" strokeWidth="0.6" />
              <line x1="6" y1="50" x2="30" y2="50" stroke="#ffffff" strokeWidth="0.6" />
              <line x1="70" y1="50" x2="94" y2="50" stroke="#ffffff" strokeWidth="0.6" />
            </svg>

            {/* Sparkle badge */}
            <div className="absolute top-1 right-1 text-amber-300 animate-pulse">
              <Sparkles className="w-3.5 h-3.5" />
            </div>

            <span className="absolute bottom-1 font-mono text-[9px] text-amber-300/80 bg-black/70 px-1.5 py-0.5 rounded">
              {diamond.sizeMmLabel}
            </span>
          </div>

          {/* Right: Technical Specifications List (Exactly as Image 1) */}
          <div className="flex-1 w-full space-y-1 text-xs">
            <div className="flex items-start gap-1.5">
              <span className="text-amber-400 mt-0.5">◆</span>
              <span className="text-stone-300 font-medium">
                Tipo de Gema: <strong className="text-stone-100">{diamond.gemType}</strong>
              </span>
            </div>

            <div className="flex items-start gap-1.5">
              <span className="text-amber-400 mt-0.5">◆</span>
              <span className="text-stone-300 font-medium">
                Tamanho: <strong className="text-amber-200">{diamond.sizeMmLabel}</strong>
              </span>
            </div>

            <div className="flex items-start gap-1.5">
              <span className="text-amber-400 mt-0.5">◆</span>
              <span className="text-stone-300 font-medium">
                Forma: <strong className="text-stone-100">{diamond.shapeLabel}</strong>
              </span>
            </div>

            <div className="flex items-start gap-1.5">
              <span className="text-amber-400 mt-0.5">◆</span>
              <span className="text-stone-300 font-medium">
                Classificação: <strong className="text-amber-300 font-semibold">{diamond.clarity}</strong>
              </span>
            </div>

            <div className="flex items-start gap-1.5">
              <span className="text-amber-400 mt-0.5">◆</span>
              <span className="text-stone-300 font-medium">
                Cor: <strong className="text-amber-300 font-semibold">{diamond.color}</strong>
              </span>
            </div>

            <div className="flex items-start gap-1.5">
              <span className="text-amber-400 mt-0.5">◆</span>
              <span className="text-stone-300 font-medium">
                Método: <strong className="text-stone-100">{diamond.method}</strong>
              </span>
            </div>

            <div className="flex items-start gap-1.5">
              <span className="text-amber-400 mt-0.5">◆</span>
              <span className="text-stone-400 font-mono text-[11px]">
                Código: <strong className="text-amber-400">{diamond.code}</strong>
              </span>
            </div>
          </div>
        </div>

        {/* Divider & Value Line (Matching Image 1) */}
        <div className="mt-4 pt-3 border-t border-amber-500/25">
          <div className="flex items-baseline justify-between">
            <span className="font-luxury text-sm font-semibold text-stone-300 uppercase tracking-wider">
              Valor:
            </span>
            <div className="text-right">
              <span className="font-luxury text-xl sm:text-2xl font-bold text-amber-200 tracking-tight">
                {formatBRL(diamond.price)}
              </span>
              {diamond.notes && (
                <div className="text-[10px] text-amber-400/90 font-medium">
                  ({diamond.notes})
                </div>
              )}
            </div>
          </div>

          {/* PIX Discount Callout */}
          <div className="flex items-center justify-between text-xs mt-1 text-emerald-400 bg-emerald-950/40 px-2 py-1 rounded border border-emerald-500/20">
            <span>⚡ À vista no PIX (-{config.pixDiscountPercent}%):</span>
            <span className="font-bold font-mono">{formatBRL(pixPrice)}</span>
          </div>
        </div>

        {/* Action Buttons for WhatsApp & Cart */}
        <div className="grid grid-cols-2 gap-2 mt-4 pt-2">
          <button
            onClick={handleAdd}
            className={`flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg text-xs font-bold tracking-wide transition-all ${
              justAdded
                ? 'bg-emerald-600 text-white'
                : 'bg-stone-900 hover:bg-stone-800 text-amber-300 border border-amber-500/40 hover:border-amber-300'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Na Bolsa!</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Adicionar</span>
              </>
            )}
          </button>

          <a
            href={directWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg text-xs font-bold tracking-wide bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white shadow-sm hover:shadow-md transition-all text-center"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Pedir no Zap</span>
          </a>
        </div>

      </div>
    </div>
  );
};

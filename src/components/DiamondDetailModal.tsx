import React from 'react';
import { Diamond, StoreConfig } from '../types/diamond';
import { formatBRL, calcPixPrice, generateSingleDiamondWhatsAppUrl } from '../utils/formatters';
import { X, ShieldCheck, Award, Sparkles, ShoppingBag, MessageSquare, Check, Eye } from 'lucide-react';

interface DiamondDetailModalProps {
  diamond: Diamond | null;
  config: StoreConfig;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (diamond: Diamond) => void;
}

export const DiamondDetailModal: React.FC<DiamondDetailModalProps> = ({
  diamond,
  config,
  isOpen,
  onClose,
  onAddToCart,
}) => {
  if (!isOpen || !diamond) return null;

  const pixPrice = calcPixPrice(diamond.price, config.pixDiscountPercent);
  const directWhatsAppUrl = generateSingleDiamondWhatsAppUrl(diamond, config, 'pix');

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div 
        onClick={onClose}
        className="fixed inset-0 bg-black/85 backdrop-blur-md transition-opacity" 
      />

      <div className="flex min-h-full items-center justify-center p-4 sm:p-6 text-center">
        <div className="w-full max-w-3xl transform overflow-hidden rounded-2xl bg-[#0b0b12] border border-amber-500/40 p-6 sm:p-8 text-left shadow-[0_0_50px_rgba(212,175,55,0.2)] transition-all relative">
          
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full text-stone-400 hover:text-white bg-stone-900 border border-stone-800 hover:border-amber-500/50 transition-colors z-10"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            
            {/* Visualizer & Facet Showcase */}
            <div className="flex flex-col items-center justify-center bg-stone-950 rounded-xl p-6 border border-amber-500/20 relative group">
              <div className="relative w-48 h-48 sm:w-56 sm:h-56 flex items-center justify-center">
                {/* Radiant backdrop */}
                <div className="absolute inset-0 bg-amber-400/10 blur-3xl rounded-full" />
                
                {/* Big Facet SVG Graphic */}
                <svg
                  viewBox="0 0 100 100"
                  className="w-40 h-40 sm:w-48 sm:h-48 filter drop-shadow-[0_0_20px_rgba(255,255,255,0.85)] animate-pulse"
                >
                  <circle cx="50" cy="50" r="46" fill="rgba(254, 240, 138, 0.08)" />
                  <circle cx="50" cy="50" r="44" stroke="#d4af37" strokeWidth="0.8" fill="none" opacity="0.9" />
                  <polygon points="50,6 63,18 78,14 82,29 94,37 89,51 94,65 82,73 78,88 63,84 50,96 37,84 22,88 18,73 6,65 11,51 6,37 18,29 22,14 37,18" stroke="#ffffff" strokeWidth="1" fill="rgba(255,255,255,0.08)" />
                  <polygon points="50,16 68,26 84,44 84,58 68,76 50,86 32,76 16,58 16,44 32,26" stroke="#fef08a" strokeWidth="0.8" fill="none" opacity="0.9" />
                  <polygon points="50,30 64,36 70,50 64,64 50,70 36,64 30,50 36,36" stroke="#ffffff" strokeWidth="1.2" fill="rgba(255,255,255,0.25)" />
                  <line x1="50" y1="6" x2="50" y2="30" stroke="#ffffff" strokeWidth="0.7" />
                  <line x1="50" y1="70" x2="50" y2="96" stroke="#ffffff" strokeWidth="0.7" />
                  <line x1="6" y1="50" x2="30" y2="50" stroke="#ffffff" strokeWidth="0.7" />
                  <line x1="70" y1="50" x2="94" y2="50" stroke="#ffffff" strokeWidth="0.7" />
                </svg>

                {/* Sparkling dots */}
                <div className="absolute top-4 right-4 text-amber-300">
                  <Sparkles className="w-5 h-5" />
                </div>
              </div>

              <div className="mt-4 text-center">
                <span className="font-mono text-xs px-3 py-1 rounded-full bg-stone-900 border border-amber-500/30 text-amber-300 uppercase">
                  {diamond.code} • Diâmetro Exato {diamond.sizeMmLabel}
                </span>
                <p className="text-[11px] text-stone-400 mt-2">
                  Visualização óptica simulada sob luz natural de joalheria.
                </p>
              </div>

              {/* Authenticity Certificate Seal */}
              <div className="mt-4 flex items-center gap-2 p-2.5 rounded-lg bg-amber-950/40 border border-amber-500/30 text-xs text-amber-200">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Laudo Gemológico & Garantia Vitalícia da Santo Diamante</span>
              </div>
            </div>

            {/* Specifications Details */}
            <div className="space-y-5">
              <div>
                <span className="text-[11px] font-semibold text-amber-400 uppercase tracking-widest">
                  Ficha Técnica da Gema
                </span>
                <h3 className="font-luxury text-2xl sm:text-3xl font-bold text-gold-gradient uppercase mt-0.5">
                  {diamond.shapeLabel}
                </h3>
                <p className="text-xs text-stone-300 mt-2 leading-relaxed">
                  {diamond.description}
                </p>
              </div>

              {/* The 4Cs Grid */}
              <div className="grid grid-cols-2 gap-2.5">
                <div className="p-3 rounded-lg bg-stone-900/80 border border-amber-500/20">
                  <span className="text-[10px] text-stone-400 uppercase block font-medium">Carat (Quilates)</span>
                  <span className="font-bold text-amber-200 text-sm">{diamond.carat} ct ({diamond.points} pts)</span>
                </div>

                <div className="p-3 rounded-lg bg-stone-900/80 border border-amber-500/20">
                  <span className="text-[10px] text-stone-400 uppercase block font-medium">Clarity (Pureza)</span>
                  <span className="font-bold text-amber-200 text-sm">{diamond.clarity}</span>
                </div>

                <div className="p-3 rounded-lg bg-stone-900/80 border border-amber-500/20">
                  <span className="text-[10px] text-stone-400 uppercase block font-medium">Color (Cor)</span>
                  <span className="font-bold text-amber-200 text-sm">Cor {diamond.color} (Incolor)</span>
                </div>

                <div className="p-3 rounded-lg bg-stone-900/80 border border-amber-500/20">
                  <span className="text-[10px] text-stone-400 uppercase block font-medium">Cut (Lapidação)</span>
                  <span className="font-bold text-amber-200 text-sm">{diamond.cutGrade || 'Ideal'}</span>
                </div>
              </div>

              {/* Secondary Specs */}
              <div className="space-y-1.5 text-xs text-stone-300 bg-stone-950 p-3 rounded-lg border border-stone-800">
                <div className="flex justify-between">
                  <span className="text-stone-400">Método de Criação:</span>
                  <span className="font-medium text-stone-200">{diamond.method} (Lab Grown)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-400">Forma / Simetria:</span>
                  <span className="font-medium text-stone-200">{diamond.shape} • {diamond.symmetry || 'Excelente'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-400">Fluorescência:</span>
                  <span className="font-medium text-stone-200">{diamond.fluorescence || 'Nenhuma'}</span>
                </div>
                {diamond.notes && (
                  <div className="flex justify-between text-amber-400">
                    <span>Observação Comercial:</span>
                    <span className="font-medium">{diamond.notes}</span>
                  </div>
                )}
              </div>

              {/* Value and CTAs */}
              <div className="pt-2">
                <div className="flex items-baseline justify-between mb-3">
                  <div>
                    <span className="text-[10px] text-stone-400 uppercase block">Valor Unitário:</span>
                    <span className="font-luxury text-2xl font-bold text-amber-200">
                      {formatBRL(diamond.price)}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-emerald-400 uppercase block">À vista no PIX (-{config.pixDiscountPercent}%):</span>
                    <span className="font-mono text-lg font-bold text-emerald-400">
                      {formatBRL(pixPrice)}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => {
                      onAddToCart(diamond);
                      onClose();
                    }}
                    className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs uppercase tracking-wider transition-all shadow-md"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Adicionar à Bolsa</span>
                  </button>

                  <a
                    href={directWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider shadow-md transition-all text-center"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Pedir no WhatsApp</span>
                  </a>
                </div>
              </div>

            </div>

          </div>

        </div>
      </div>
    </div>
  );
};

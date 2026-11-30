import React, { useState } from 'react';
import { CartItem, StoreConfig } from '../types/diamond';
import { formatBRL, calcPixPrice, generateCartWhatsAppUrl } from '../utils/formatters';
import { X, Trash2, Plus, Minus, MessageSquare, CheckCircle2, CreditCard, Sparkles, ShoppingBag } from 'lucide-react';
import confetti from 'canvas-confetti';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
  config: StoreConfig;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  config,
}) => {
  const [paymentMethod, setPaymentMethod] = useState<'pix' | 'cartao'>('pix');
  const [clientNotes, setClientNotes] = useState('');

  if (!isOpen) return null;

  const totalRaw = cartItems.reduce((acc, item) => acc + item.diamond.price * item.quantity, 0);
  const totalPix = calcPixPrice(totalRaw, config.pixDiscountPercent);
  const discountSavings = totalRaw - totalPix;
  const installmentValue = totalRaw / config.maxInstallments;

  const handleCheckoutWhatsApp = () => {
    // Luxury celebration confetti
    try {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#d4af37', '#fef08a', '#ffffff'],
      });
    } catch {}

    const url = generateCartWhatsAppUrl(cartItems, config, paymentMethod, clientNotes);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        onClick={onClose}
        className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity" 
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#0a0a0f] border-l border-amber-500/30 flex flex-col shadow-2xl text-stone-200">
          
          {/* Header */}
          <div className="p-5 border-b border-amber-500/20 flex items-center justify-between bg-stone-900/60">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-300">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-luxury font-bold text-base text-amber-100 uppercase tracking-wider">
                  Bolsa de Diamantes
                </h3>
                <p className="text-[11px] text-amber-400/80">
                  {cartItems.length} {cartItems.length === 1 ? 'item selecionado' : 'itens selecionados'}
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-stone-400 hover:text-white hover:bg-stone-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body: Items or Empty state */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {cartItems.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
                <div className="w-16 h-16 rounded-full bg-stone-900 border border-amber-500/20 flex items-center justify-center text-stone-500">
                  <ShoppingBag className="w-8 h-8 text-amber-500/40" />
                </div>
                <h4 className="font-luxury text-lg text-stone-300 font-bold uppercase">
                  Sua Bolsa Está Vazia
                </h4>
                <p className="text-xs text-stone-400 max-w-xs leading-relaxed">
                  Navegue pelo nosso catálogo de diamantes CVD e selecione as gemas desejadas para solicitar cotação exclusiva.
                </p>
                <button
                  onClick={onClose}
                  className="px-6 py-2.5 rounded-xl bg-amber-500 text-stone-950 font-bold text-xs uppercase tracking-wider hover:bg-amber-400 transition-all shadow-md"
                >
                  Explorar Catálogo
                </button>
              </div>
            ) : (
              <>
                {cartItems.map((item) => {
                  const minStep = item.diamond.minLot || 1;
                  const itemSubtotal = item.diamond.price * item.quantity;
                  const itemPixSubtotal = calcPixPrice(itemSubtotal, config.pixDiscountPercent);

                  return (
                    <div
                      key={item.diamond.id}
                      className="p-3.5 rounded-xl bg-stone-900/70 border border-amber-500/20 relative group hover:border-amber-400/40 transition-all space-y-2.5"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="font-mono text-xs font-bold text-amber-300">
                              {item.diamond.code}
                            </span>
                            <span className="text-[10px] text-stone-400 bg-stone-800 px-1.5 py-0.5 rounded">
                              {item.diamond.sizeMmLabel}
                            </span>
                          </div>
                          <h4 className="text-xs font-semibold text-stone-100 mt-0.5">
                            {item.diamond.shapeLabel}
                          </h4>
                          <p className="text-[11px] text-stone-400">
                            {item.diamond.clarity} • Cor {item.diamond.color} • {item.diamond.method}
                          </p>
                        </div>

                        <button
                          onClick={() => onRemoveItem(item.diamond.id)}
                          className="text-stone-500 hover:text-rose-400 p-1 transition-colors"
                          title="Remover item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Quantity & Subtotal */}
                      <div className="flex items-center justify-between pt-2 border-t border-stone-800">
                        <div className="flex items-center gap-1.5 bg-stone-950 border border-stone-800 rounded-lg p-0.5">
                          <button
                            onClick={() => onUpdateQuantity(item.diamond.id, -minStep)}
                            className="p-1 text-stone-400 hover:text-white rounded hover:bg-stone-800 transition-colors"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-8 text-center text-xs font-mono font-bold text-stone-200">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQuantity(item.diamond.id, minStep)}
                            className="p-1 text-stone-400 hover:text-white rounded hover:bg-stone-800 transition-colors"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <div className="text-right">
                          <div className="font-mono text-xs font-bold text-amber-300">
                            {formatBRL(paymentMethod === 'pix' ? itemPixSubtotal : itemSubtotal)}
                          </div>
                          <div className="text-[10px] text-stone-500">
                            ({item.quantity}x {formatBRL(item.diamond.price)})
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}

                {/* Client notes input */}
                <div className="pt-2">
                  <label className="block text-xs font-semibold text-amber-200/90 mb-1">
                    Instruções especiais ou dúvidas (opcional):
                  </label>
                  <textarea
                    rows={2}
                    value={clientNotes}
                    onChange={(e) => setClientNotes(e.target.value)}
                    placeholder="Ex: Gostaria de saber prazo de entrega para SP e certificado de autenticidade."
                    className="w-full text-xs p-2.5 rounded-lg bg-stone-950 border border-stone-800 focus:border-amber-400 focus:outline-none text-stone-200 placeholder:text-stone-600 resize-none"
                  />
                </div>
              </>
            )}
          </div>

          {/* Footer Checkout Summary */}
          {cartItems.length > 0 && (
            <div className="p-5 border-t border-amber-500/20 bg-stone-900/90 space-y-4">
              
              {/* Payment selector */}
              <div>
                <span className="text-[11px] font-semibold text-stone-400 uppercase tracking-wider block mb-1.5">
                  Previsão de Pagamento:
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setPaymentMethod('pix')}
                    className={`flex items-center justify-center gap-1.5 p-2 rounded-lg text-xs font-semibold border transition-all ${
                      paymentMethod === 'pix'
                        ? 'bg-amber-500/20 border-amber-400 text-amber-300 font-bold'
                        : 'bg-stone-950 border-stone-800 text-stone-400'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span>PIX (-{config.pixDiscountPercent}%)</span>
                  </button>

                  <button
                    onClick={() => setPaymentMethod('cartao')}
                    className={`flex items-center justify-center gap-1.5 p-2 rounded-lg text-xs font-semibold border transition-all ${
                      paymentMethod === 'cartao'
                        ? 'bg-amber-500/20 border-amber-400 text-amber-300 font-bold'
                        : 'bg-stone-950 border-stone-800 text-stone-400'
                    }`}
                  >
                    <CreditCard className="w-3.5 h-3.5 text-amber-400" />
                    <span>Cartão 12x</span>
                  </button>
                </div>
              </div>

              {/* Price Breakdown */}
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-stone-400">
                  <span>Subtotal do Catálogo:</span>
                  <span className="font-mono">{formatBRL(totalRaw)}</span>
                </div>

                {paymentMethod === 'pix' ? (
                  <div className="flex justify-between text-emerald-400 font-medium">
                    <span>Economia Desconto PIX ({config.pixDiscountPercent}%):</span>
                    <span className="font-mono">-{formatBRL(discountSavings)}</span>
                  </div>
                ) : (
                  <div className="flex justify-between text-stone-400">
                    <span>Parcelamento no Cartão:</span>
                    <span className="font-mono">Até {config.maxInstallments}x de {formatBRL(installmentValue)}</span>
                  </div>
                )}

                <div className="pt-2 border-t border-stone-800 flex justify-between items-baseline">
                  <span className="font-luxury font-bold text-sm text-stone-100 uppercase">
                    Total Final:
                  </span>
                  <span className="font-mono text-xl font-bold text-amber-300">
                    {formatBRL(paymentMethod === 'pix' ? totalPix : totalRaw)}
                  </span>
                </div>
              </div>

              {/* Primary WhatsApp Action */}
              <button
                onClick={handleCheckoutWhatsApp}
                className="w-full flex items-center justify-center gap-2.5 py-3.5 px-4 rounded-xl bg-gradient-to-r from-emerald-600 via-emerald-500 to-emerald-600 hover:from-emerald-500 hover:to-emerald-400 text-white font-bold text-xs uppercase tracking-wider shadow-[0_0_20px_rgba(16,185,129,0.3)] transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Fechar Pedido no WhatsApp</span>
              </button>

              <div className="flex items-center justify-between text-[11px] text-stone-500">
                <button
                  onClick={onClearCart}
                  className="hover:text-rose-400 underline transition-colors"
                >
                  Limpar Bolsa
                </button>
                <span>Atendimento humanizado imediato</span>
              </div>

            </div>
          )}

        </div>
      </div>
    </div>
  );
};

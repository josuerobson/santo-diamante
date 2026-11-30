import React, { useState } from 'react';
import { Gem, ShoppingBag, ShieldCheck, Menu, X, PhoneCall, Sparkles, SlidersHorizontal } from 'lucide-react';
import { StoreConfig } from '../types/diamond';

interface HeaderProps {
  config: StoreConfig;
  cartCount: number;
  onOpenCart: () => void;
  isAdminView: boolean;
  onToggleAdmin: () => void;
  onNavigateToSection: (sectionId: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  config,
  cartCount,
  onOpenCart,
  isAdminView,
  onToggleAdmin,
  onNavigateToSection,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (sectionId: string) => {
    onNavigateToSection(sectionId);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#07070a]/90 backdrop-blur-md border-b border-amber-500/20 transition-all duration-300">
      {/* Top micro banner */}
      <div className="bg-gradient-to-r from-amber-950/80 via-amber-900/40 to-amber-950/80 border-b border-amber-500/15 py-1.5 px-3 text-center text-xs tracking-wider text-amber-200/90 font-medium">
        <span className="inline-flex items-center gap-1.5 justify-center">
          <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
          <span>{config.pixDiscountPercent}% de Desconto exclusivo no PIX à vista</span>
          <span className="hidden sm:inline">• Atendimento VIP com Gemologista</span>
          <span className="hidden md:inline">• Envio Seguro para todo o Brasil</span>
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Brand */}
          <div 
            onClick={() => handleNavClick('hero')} 
            className="flex items-center gap-3 cursor-pointer group select-none"
          >
            <div className="relative w-11 h-11 rounded-lg bg-gradient-to-br from-amber-300/20 via-amber-600/30 to-black border border-amber-400/50 p-2 flex items-center justify-center shadow-[0_0_15px_rgba(212,175,55,0.25)] group-hover:border-amber-300 transition-all">
              <Gem className="w-6 h-6 text-amber-300 transition-transform group-hover:scale-110 duration-300" />
              <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-amber-400 rounded-full animate-ping opacity-75" />
            </div>

            <div className="flex flex-col">
              <span className="font-luxury text-xl sm:text-2xl font-bold tracking-widest text-gold-gradient uppercase drop-shadow-sm">
                Santo Diamante
              </span>
              <span className="text-[10px] tracking-[0.25em] text-amber-400/75 uppercase font-medium">
                Pedras Preciosas & Joalheria
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7 text-xs font-semibold uppercase tracking-widest text-stone-300">
            <button
              onClick={() => handleNavClick('catalog')}
              className="hover:text-amber-300 transition-colors py-1 relative after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1px] after:bg-amber-400 after:scale-x-0 hover:after:scale-x-100 after:transition-transform"
            >
              Catálogo
            </button>
            <button
              onClick={() => handleNavClick('price-table')}
              className="hover:text-amber-300 transition-colors py-1 relative after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1px] after:bg-amber-400 after:scale-x-0 hover:after:scale-x-100 after:transition-transform"
            >
              Tabela de Preços
            </button>
            <button
              onClick={() => handleNavClick('calculator')}
              className="hover:text-amber-300 transition-colors py-1 relative after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1px] after:bg-amber-400 after:scale-x-0 hover:after:scale-x-100 after:transition-transform"
            >
              Calculadora MM/CT
            </button>
            <button
              onClick={() => handleNavClick('about-cvd')}
              className="hover:text-amber-300 transition-colors py-1 relative after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1px] after:bg-amber-400 after:scale-x-0 hover:after:scale-x-100 after:transition-transform"
            >
              Diamantes CVD
            </button>
            <button
              onClick={() => handleNavClick('four-cs')}
              className="hover:text-amber-300 transition-colors py-1 relative after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1px] after:bg-amber-400 after:scale-x-0 hover:after:scale-x-100 after:transition-transform"
            >
              Guia dos 4Cs
            </button>
          </nav>

          {/* Actions: Admin Toggle + Cart + WhatsApp */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Admin Switch Button */}
            <button
              onClick={onToggleAdmin}
              title={isAdminView ? "Voltar ao Catálogo do Cliente" : "Painel Administrativo da Santo Diamante"}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold tracking-wider transition-all border ${
                isAdminView
                  ? 'bg-amber-500 text-black border-amber-300 shadow-[0_0_15px_rgba(212,175,55,0.4)]'
                  : 'bg-stone-900/80 text-amber-300 border-amber-500/30 hover:border-amber-400/80 hover:bg-stone-800'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">
                {isAdminView ? "Modo Catálogo" : "Painel Admin"}
              </span>
            </button>

            {/* Cart / Jewelry Bag Button */}
            <button
              onClick={onOpenCart}
              className="relative p-2.5 rounded-full bg-stone-900/90 border border-amber-500/30 hover:border-amber-400 text-amber-200 transition-all hover:scale-105 active:scale-95 shadow-sm"
              aria-label="Abrir bolsa de joias e orçamento"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-gradient-to-r from-amber-500 to-amber-300 text-black font-bold text-[11px] w-5 h-5 rounded-full flex items-center justify-center shadow-lg animate-bounce">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Direct WhatsApp Call */}
            <a
              href={`https://wa.me/${config.whatsappNumber.replace(/\D/g, '')}?text=${encodeURIComponent('Olá! Gostaria de falar com um especialista da Santo Diamante.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white text-xs font-semibold tracking-wide shadow-[0_0_15px_rgba(16,185,129,0.25)] transition-all"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>WhatsApp VIP</span>
            </a>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-stone-300 hover:text-amber-300 focus:outline-none"
              aria-label="Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0c0c12] border-b border-amber-500/30 px-6 py-5 space-y-4 animate-in slide-in-from-top duration-200">
          <nav className="flex flex-col space-y-3 text-sm font-medium text-stone-300">
            <button
              onClick={() => handleNavClick('catalog')}
              className="text-left py-2 border-b border-stone-800 hover:text-amber-300 transition-colors flex items-center justify-between"
            >
              <span>💎 Catálogo Completo</span>
              <span className="text-xs text-amber-500 font-mono">1mm a 12mm</span>
            </button>
            <button
              onClick={() => handleNavClick('price-table')}
              className="text-left py-2 border-b border-stone-800 hover:text-amber-300 transition-colors flex items-center justify-between"
            >
              <span>📊 Tabela de Valores & Pontos</span>
              <span className="text-xs text-stone-400">Referência</span>
            </button>
            <button
              onClick={() => handleNavClick('calculator')}
              className="text-left py-2 border-b border-stone-800 hover:text-amber-300 transition-colors flex items-center justify-between"
            >
              <span>📐 Calculadora MM ⇄ Quilates</span>
              <span className="text-xs text-amber-400">Interativa</span>
            </button>
            <button
              onClick={() => handleNavClick('about-cvd')}
              className="text-left py-2 border-b border-stone-800 hover:text-amber-300 transition-colors"
            >
              ✨ Diamantes Lab Grown CVD vs Naturais
            </button>
            <button
              onClick={() => handleNavClick('four-cs')}
              className="text-left py-2 border-b border-stone-800 hover:text-amber-300 transition-colors"
            >
              📜 O Guia Internacional dos 4Cs
            </button>
          </nav>

          <div className="pt-2 flex flex-col gap-2">
            <button
              onClick={() => {
                onToggleAdmin();
                setMobileMenuOpen(false);
              }}
              className="w-full py-2.5 px-4 rounded-lg bg-amber-500/10 border border-amber-500/40 text-amber-300 font-semibold text-xs tracking-wider flex items-center justify-center gap-2"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>{isAdminView ? "Retornar ao App do Cliente" : "Acessar Painel Administrativo Web"}</span>
            </button>

            <a
              href={`https://wa.me/${config.whatsappNumber.replace(/\D/g, '')}?text=${encodeURIComponent('Olá! Gostaria de falar com um especialista da Santo Diamante.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 px-4 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs tracking-wider flex items-center justify-center gap-2 shadow-md"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Conversar com Consultor via WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

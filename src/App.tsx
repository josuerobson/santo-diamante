import React, { useState, useEffect, useMemo } from 'react';
import { useCatalog } from './hooks/useCatalog';
import { Diamond, CartItem } from './types/diamond';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { PriceQuickTable } from './components/PriceQuickTable';
import { MmCaratCalculator } from './components/MmCaratCalculator';
import { FilterBar } from './components/FilterBar';
import { DiamondCard } from './components/DiamondCard';
import { DiamondDetailModal } from './components/DiamondDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { AdminPanel } from './components/AdminPanel';
import { AboutCvd } from './components/AboutCvd';
import { FourCsGuide } from './components/FourCsGuide';
import { Footer } from './components/Footer';
import { ShoppingBag, MessageSquare, ArrowUp, Gem } from 'lucide-react';

const CART_STORAGE_KEY = 'santodiamante_cart_v1';

export function App() {
  const {
    diamonds,
    config,
    setConfig,
    addDiamond,
    updateDiamond,
    deleteDiamond,
    updatePrice,
    applyBulkPriceAdjustment,
    resetToDefaults,
  } = useCatalog();

  // Mode: Client App or Admin Dashboard
  const [isAdminView, setIsAdminView] = useState(false);

  // Cart State with LocalStorage
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {}
    return [];
  });
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Detail Modal State
  const [selectedDiamond, setSelectedDiamond] = useState<Diamond | null>(null);

  // Search, Filters & Sorting
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('size-desc');

  // Show scroll-to-top button
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {}
  }, [cartItems]);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Cart operations
  const handleAddToCart = (diamond: Diamond) => {
    const minQty = diamond.minLot || 1;
    setCartItems(prev => {
      const existing = prev.find(item => item.diamond.id === diamond.id);
      if (existing) {
        return prev.map(item =>
          item.diamond.id === diamond.id
            ? { ...item, quantity: item.quantity + minQty }
            : item
        );
      }
      return [...prev, { diamond, quantity: minQty }];
    });
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCartItems(prev => {
      return prev
        .map(item => {
          if (item.diamond.id === id) {
            const minStep = item.diamond.minLot || 1;
            const newQty = item.quantity + delta;
            return newQty >= minStep ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[];
    });
  };

  const handleRemoveFromCart = (id: string) => {
    setCartItems(prev => prev.filter(item => item.diamond.id !== id));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  // Filtered Diamonds calculation
  const filteredDiamonds = useMemo(() => {
    return diamonds
      .filter(item => {
        // Search filter
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matches =
            item.code.toLowerCase().includes(q) ||
            item.sizeMmLabel.toLowerCase().includes(q) ||
            item.shapeLabel.toLowerCase().includes(q) ||
            item.gemType.toLowerCase().includes(q) ||
            item.clarity.toLowerCase().includes(q) ||
            item.color.toLowerCase().includes(q);
          if (!matches) return false;
        }

        // Category filter
        if (selectedCategory === 'solitaries') {
          return item.sizeMm >= 6.5; // 1ct ou mais
        }
        if (selectedCategory === 'medium') {
          return item.sizeMm >= 4 && item.sizeMm < 6.5; // 0.3ct a 0.8ct
        }
        if (selectedCategory === 'melees') {
          return item.sizeMm <= 3; // 1mm a 3mm
        }
        if (selectedCategory === 'cvd') {
          return item.method === 'CVD';
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'size-desc') return b.sizeMm - a.sizeMm;
        if (sortBy === 'size-asc') return a.sizeMm - b.sizeMm;
        if (sortBy === 'price-desc') return b.price - a.price;
        if (sortBy === 'price-asc') return a.price - b.price;
        return 0;
      });
  }, [diamonds, searchQuery, selectedCategory, sortBy]);

  const scrollToSection = (sectionId: string) => {
    if (isAdminView) {
      setIsAdminView(false);
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#07070a] text-stone-100 flex flex-col font-sans selection:bg-amber-500/30 selection:text-amber-200">
      
      {/* Header */}
      <Header
        config={config}
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        isAdminView={isAdminView}
        onToggleAdmin={() => setIsAdminView(!isAdminView)}
        onNavigateToSection={scrollToSection}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {isAdminView ? (
          // 💻 PAINEL ADMINISTRATIVO WEB
          <AdminPanel
            diamonds={diamonds}
            config={config}
            onUpdateConfig={setConfig}
            onAddDiamond={addDiamond}
            onUpdateDiamond={updateDiamond}
            onDeleteDiamond={deleteDiamond}
            onUpdatePrice={updatePrice}
            onApplyBulkPriceAdjustment={applyBulkPriceAdjustment}
            onResetToDefaults={resetToDefaults}
            onExitAdmin={() => setIsAdminView(false)}
          />
        ) : (
          // 📱 APP DO CLIENTE (CATÁLOGO DE LUXO)
          <>
            {/* Hero VIP Showcase */}
            <Hero
              config={config}
              onExploreCatalog={() => scrollToSection('catalog')}
              onOpenQuickTable={() => scrollToSection('price-table')}
            />

            {/* Catalog Section with Image 1 Card Style */}
            <section id="catalog" className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-amber-500/20">
              
              <div className="text-center max-w-3xl mx-auto mb-10">
                <span className="font-mono text-xs text-amber-400 uppercase tracking-widest block mb-2 font-semibold">
                  ✦ Vitrine de Gemas Selecionadas ✦
                </span>
                <h2 className="font-luxury text-3xl sm:text-4xl md:text-5xl font-extrabold text-gold-gradient uppercase">
                  Catálogo de Diamantes
                </h2>
                <p className="text-stone-300 text-xs sm:text-sm mt-2 leading-relaxed">
                  Referência em Diamantes Lab Grown CVD e Naturais com lapidação Brilhante de altíssima precisão óptica, classificação VVS1 e Cor D.
                </p>
              </div>

              {/* Filters & Search */}
              <FilterBar
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                selectedCategory={selectedCategory}
                onSelectCategory={setSelectedCategory}
                sortBy={sortBy}
                onSortChange={setSortBy}
                totalCount={filteredDiamonds.length}
              />

              {/* Diamonds Grid Recreating Layout of Image 1 */}
              {filteredDiamonds.length === 0 ? (
                <div className="text-center py-16 p-8 rounded-2xl bg-stone-900/50 border border-stone-800">
                  <Gem className="w-12 h-12 mx-auto text-amber-500/50 mb-3" />
                  <h3 className="font-luxury text-lg font-bold text-stone-200">
                    Nenhum diamante encontrado
                  </h3>
                  <p className="text-xs text-stone-400 mt-1 max-w-md mx-auto">
                    Não encontramos gemas correspondentes aos critérios de busca ou filtros selecionados. Tente limpar os filtros.
                  </p>
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory('all');
                    }}
                    className="mt-4 px-4 py-2 rounded-lg bg-amber-500 text-stone-950 font-bold text-xs uppercase"
                  >
                    Ver Todo o Catálogo
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 sm:gap-7">
                  {filteredDiamonds.map((diamond) => (
                    <DiamondCard
                      key={diamond.id}
                      diamond={diamond}
                      config={config}
                      onAddToCart={handleAddToCart}
                      onOpenDetails={(d) => setSelectedDiamond(d)}
                    />
                  ))}
                </div>
              )}

            </section>

            {/* Quick Price Table matching Image 2 */}
            <PriceQuickTable
              diamonds={diamonds}
              config={config}
              onAddToCart={handleAddToCart}
              onSelectDiamond={(d) => setSelectedDiamond(d)}
            />

            {/* Interactive MM ⇄ Carats Converter */}
            <MmCaratCalculator
              diamonds={diamonds}
              config={config}
              onAddToCart={handleAddToCart}
              onSelectDiamond={(d) => setSelectedDiamond(d)}
            />

            {/* About CVD Lab Grown Diamonds vs Natural */}
            <AboutCvd />

            {/* The 4Cs International Diamond Guide */}
            <FourCsGuide />
          </>
        )}
      </main>

      {/* Footer */}
      <Footer
        config={config}
        onNavigateToSection={scrollToSection}
        onToggleAdmin={() => setIsAdminView(!isAdminView)}
      />

      {/* Floating Action Buttons for Mobile/Desktop */}
      {!isAdminView && (
        <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3 pointer-events-none">
          
          {/* Scroll to Top */}
          {showScrollTop && (
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="pointer-events-auto p-3 rounded-full bg-stone-900/90 border border-amber-500/30 text-amber-300 hover:text-white hover:bg-stone-800 shadow-xl transition-all hover:scale-105"
              title="Voltar ao Topo"
            >
              <ArrowUp className="w-5 h-5" />
            </button>
          )}

          {/* Floating Cart Button */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="pointer-events-auto relative p-3.5 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 text-stone-950 font-bold shadow-[0_0_25px_rgba(212,175,55,0.4)] hover:scale-105 transition-all flex items-center justify-center"
            title="Abrir Bolsa de Diamantes"
          >
            <ShoppingBag className="w-6 h-6 text-stone-950" />
            {totalCartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-black text-amber-300 font-mono text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center border border-amber-400 shadow-lg">
                {totalCartCount}
              </span>
            )}
          </button>

          {/* Floating WhatsApp Button */}
          <a
            href={`https://wa.me/${config.whatsappNumber.replace(/\D/g, '')}?text=${encodeURIComponent('Olá! Gostaria de atendimento exclusivo na Santo Diamante.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="pointer-events-auto flex items-center gap-2 p-3.5 sm:px-5 sm:py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider shadow-[0_0_20px_rgba(16,185,129,0.35)] hover:scale-105 transition-all"
            title="Falar no WhatsApp"
          >
            <MessageSquare className="w-5 h-5" />
            <span className="hidden sm:inline">WhatsApp Direto</span>
          </a>

        </div>
      )}

      {/* Slide-out Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveFromCart}
        onClearCart={handleClearCart}
        config={config}
      />

      {/* Diamond Detail Modal with 4Cs & Inspection */}
      <DiamondDetailModal
        diamond={selectedDiamond}
        config={config}
        isOpen={!!selectedDiamond}
        onClose={() => setSelectedDiamond(null)}
        onAddToCart={handleAddToCart}
      />

    </div>
  );
}

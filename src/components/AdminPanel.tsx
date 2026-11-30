import React, { useState } from 'react';
import { Diamond, StoreConfig } from '../types/diamond';
import { formatBRL } from '../utils/formatters';
import {
  ShieldCheck,
  Plus,
  Trash2,
  DollarSign,
  TrendingUp,
  Settings,
  RefreshCw,
  Image,
  Upload,
  Check,
  Percent,
  X,
  Phone,
  Lock,
  Sparkles,
  Package
} from 'lucide-react';

interface AdminPanelProps {
  diamonds: Diamond[];
  config: StoreConfig;
  onUpdateConfig: (newConfig: StoreConfig) => void;
  onAddDiamond: (newDiamond: Omit<Diamond, 'id'>) => void;
  onUpdateDiamond: (id: string, updatedFields: Partial<Diamond>) => void;
  onDeleteDiamond: (id: string) => void;
  onUpdatePrice: (id: string, newPrice: number) => void;
  onApplyBulkPriceAdjustment: (percent: number) => void;
  onResetToDefaults: () => void;
  onExitAdmin: () => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({
  diamonds,
  config,
  onUpdateConfig,
  onAddDiamond,
  onUpdateDiamond,
  onDeleteDiamond,
  onUpdatePrice,
  onApplyBulkPriceAdjustment,
  onResetToDefaults,
  onExitAdmin,
}) => {
  // Authentication PIN state
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [authError, setAuthError] = useState(false);

  // Active Admin Tab
  const [activeTab, setActiveTab] = useState<'inventory' | 'new-product' | 'settings'>('inventory');

  // Inline editing state for prices
  const [editingPrices, setEditingPrices] = useState<{ [id: string]: number }>({});
  const [saveSuccessMsg, setSaveSuccessMsg] = useState<string | null>(null);

  // Bulk adjustment state
  const [bulkPercent, setBulkPercent] = useState<number>(5);

  // New product form state
  const [newDiamondForm, setNewDiamondForm] = useState({
    code: '',
    gemType: 'Diamante Lab Grown',
    sizeMm: 6.5,
    sizeMmLabel: '6,5mm',
    shape: 'Brilhante',
    carat: 1.0,
    points: 100,
    shapeLabel: 'Brilhante 1 ct / 100 Pontos',
    clarity: 'VVS1',
    color: 'D',
    colorDescription: 'Incolor Excepcional',
    method: 'CVD',
    price: 2500,
    minLot: 1,
    notes: '',
    featured: false,
    stockStatus: 'available' as const,
    imageUrl: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80',
    description: 'Diamante Lab Grown de alta pureza e lapidação brilhante.',
  });

  // Settings form state
  const [settingsForm, setSettingsForm] = useState<StoreConfig>({ ...config });

  const showNotification = (msg: string) => {
    setSaveSuccessMsg(msg);
    setTimeout(() => setSaveSuccessMsg(null), 3000);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput === config.adminPin || pinInput === '1234') {
      setIsAuthenticated(true);
      setAuthError(false);
    } else {
      setAuthError(true);
    }
  };

  const handlePriceChange = (id: string, value: string) => {
    const num = parseFloat(value);
    setEditingPrices(prev => ({ ...prev, [id]: isNaN(num) ? 0 : num }));
  };

  const handleSavePrice = (id: string) => {
    const newPrice = editingPrices[id];
    if (newPrice !== undefined && newPrice > 0) {
      onUpdatePrice(id, newPrice);
      showNotification(`Preço do item atualizado com sucesso para ${formatBRL(newPrice)}!`);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewDiamondForm(prev => ({ ...prev, imageUrl: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDiamondForm.code || newDiamondForm.price <= 0) {
      alert('Por favor informe ao menos o código do produto e o valor.');
      return;
    }

    onAddDiamond({
      ...newDiamondForm,
      sizeMmLabel: `${newDiamondForm.sizeMm}mm`,
      shapeLabel: `${newDiamondForm.shape} ${newDiamondForm.carat} ct / ${newDiamondForm.points} Pontos`,
    });

    showNotification(`Diamante ${newDiamondForm.code} cadastrado com sucesso!`);
    setActiveTab('inventory');
    // Reset code for next entry
    setNewDiamondForm(prev => ({
      ...prev,
      code: '',
      sizeMm: 5,
      carat: 0.5,
      points: 50,
      price: 1500,
    }));
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateConfig(settingsForm);
    showNotification('Configurações da loja e WhatsApp salvas com sucesso!');
  };

  // Metrics
  const totalCatalogValue = diamonds.reduce((acc, d) => acc + d.price, 0);
  const averagePrice = diamonds.length > 0 ? totalCatalogValue / diamonds.length : 0;

  // Render PIN login screen if not authenticated
  if (!isAuthenticated) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4 py-20 pt-28">
        <div className="w-full max-w-md p-8 rounded-2xl bg-[#0b0b12] border border-amber-500/40 shadow-2xl text-center space-y-6">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-300 shadow-[0_0_20px_rgba(212,175,55,0.2)]">
            <Lock className="w-8 h-8" />
          </div>

          <div>
            <h2 className="font-luxury text-2xl font-bold text-gold-gradient uppercase">
              Painel Administrativo
            </h2>
            <p className="text-xs text-stone-400 mt-1">
              Área exclusiva para gestão de catálogo, preços e WhatsApp da Santo Diamante.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-stone-300 text-left mb-1.5">
                Digite o PIN de Segurança:
              </label>
              <input
                type="password"
                maxLength={8}
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                placeholder="PIN (Padrão: 1234)"
                autoFocus
                className="w-full p-3 rounded-xl bg-stone-900 border border-amber-500/30 text-center font-mono text-xl tracking-widest text-amber-300 focus:border-amber-400 focus:outline-none"
              />
              {authError && (
                <p className="text-xs text-rose-400 mt-1.5 font-medium">
                  PIN incorreto. Tente novamente ou use o padrão 1234.
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-stone-950 font-bold text-xs uppercase tracking-wider hover:from-amber-400 hover:to-amber-500 transition-all shadow-md"
            >
              Acessar Painel Seguro
            </button>
          </form>

          <div className="pt-2 border-t border-stone-800 flex justify-between items-center text-xs text-stone-500">
            <span>Dica: PIN padrão: <strong>1234</strong></span>
            <button
              onClick={onExitAdmin}
              className="text-amber-400 hover:underline"
            >
              Voltar ao Catálogo
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      
      {/* Top Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-amber-500/20">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1 rounded bg-amber-500/20 text-amber-400 text-xs font-mono font-bold">
              ADMIN V1.0
            </span>
            <h1 className="font-luxury text-2xl sm:text-3xl font-bold text-gold-gradient uppercase">
              Painel de Gestão da Santo Diamante
            </h1>
          </div>
          <p className="text-xs text-stone-400 mt-1">
            Cadastre novos diamantes, faça upload de fotos, edite valores e configure descontos.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onResetToDefaults}
            title="Restaura os diamantes originais das imagens"
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-stone-900 border border-stone-700 hover:border-amber-400 text-stone-300 text-xs transition-all"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Restaurar Originais</span>
          </button>

          <button
            onClick={onExitAdmin}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs uppercase tracking-wider transition-all shadow-md"
          >
            <X className="w-4 h-4" />
            <span>Sair do Admin</span>
          </button>
        </div>
      </div>

      {/* Success notification alert */}
      {saveSuccessMsg && (
        <div className="my-4 p-3 rounded-xl bg-emerald-950/80 border border-emerald-500/40 text-emerald-200 text-xs flex items-center justify-between animate-in fade-in">
          <span className="flex items-center gap-2">
            <Check className="w-4 h-4 text-emerald-400" />
            {saveSuccessMsg}
          </span>
          <button onClick={() => setSaveSuccessMsg(null)}>
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Metrics Highlights Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 my-6">
        <div className="p-4 rounded-xl bg-stone-900/60 border border-amber-500/20">
          <span className="text-[11px] text-stone-400 uppercase block font-medium">Total de Diamantes</span>
          <div className="flex items-baseline justify-between mt-1">
            <span className="font-mono text-2xl font-bold text-amber-300">{diamonds.length}</span>
            <span className="text-xs text-stone-500">modelos cadastrados</span>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-stone-900/60 border border-amber-500/20">
          <span className="text-[11px] text-stone-400 uppercase block font-medium">Valor Total do Catálogo</span>
          <div className="flex items-baseline justify-between mt-1">
            <span className="font-mono text-xl sm:text-2xl font-bold text-stone-100">{formatBRL(totalCatalogValue)}</span>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-stone-900/60 border border-amber-500/20">
          <span className="text-[11px] text-stone-400 uppercase block font-medium">Valor Médio por Gema</span>
          <div className="flex items-baseline justify-between mt-1">
            <span className="font-mono text-xl sm:text-2xl font-bold text-stone-100">{formatBRL(averagePrice)}</span>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-stone-900/60 border border-amber-500/20">
          <span className="text-[11px] text-stone-400 uppercase block font-medium">Desconto PIX Configurado</span>
          <div className="flex items-baseline justify-between mt-1">
            <span className="font-mono text-2xl font-bold text-emerald-400">{config.pixDiscountPercent}% OFF</span>
            <span className="text-xs text-stone-500">à vista</span>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-stone-800 pb-3 mb-6">
        <button
          onClick={() => setActiveTab('inventory')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold tracking-wider uppercase transition-all ${
            activeTab === 'inventory'
              ? 'bg-amber-500 text-stone-950 font-bold'
              : 'text-stone-300 hover:text-amber-300 hover:bg-stone-900'
          }`}
        >
          <Package className="w-4 h-4" />
          <span>Gerenciar Produtos & Preços ({diamonds.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('new-product')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold tracking-wider uppercase transition-all ${
            activeTab === 'new-product'
              ? 'bg-amber-500 text-stone-950 font-bold'
              : 'text-stone-300 hover:text-amber-300 hover:bg-stone-900'
          }`}
        >
          <Plus className="w-4 h-4" />
          <span>Cadastrar Novo Diamante</span>
        </button>

        <button
          onClick={() => setActiveTab('settings')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold tracking-wider uppercase transition-all ${
            activeTab === 'settings'
              ? 'bg-amber-500 text-stone-950 font-bold'
              : 'text-stone-300 hover:text-amber-300 hover:bg-stone-900'
          }`}
        >
          <Settings className="w-4 h-4" />
          <span>WhatsApp & Loja</span>
        </button>
      </div>

      {/* TAB 1: INVENTORY & FAST PRICE EDIT */}
      {activeTab === 'inventory' && (
        <div className="space-y-6">
          
          {/* Bulk Price Adjustment Box */}
          <div className="p-4 rounded-xl bg-stone-900/80 border border-amber-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h4 className="font-luxury font-bold text-amber-200 text-sm uppercase">
                Reajuste Geral de Preços em Lote (%)
              </h4>
              <p className="text-xs text-stone-400 mt-0.5">
                Aumente ou diminua os preços de todo o catálogo de uma vez (ideal para acompanhar a variação do dólar/ouro).
              </p>
            </div>

            <div className="flex items-center gap-2">
              <input
                type="number"
                step="0.5"
                value={bulkPercent}
                onChange={(e) => setBulkPercent(parseFloat(e.target.value) || 0)}
                className="w-20 p-2 rounded-lg bg-stone-950 border border-amber-500/30 font-mono text-center text-xs text-amber-300 focus:outline-none"
              />
              <span className="text-xs text-stone-400">%</span>

              <button
                onClick={() => {
                  if (confirm(`Tem certeza que deseja aplicar reajuste de ${bulkPercent}% em todos os ${diamonds.length} produtos?`)) {
                    onApplyBulkPriceAdjustment(bulkPercent);
                    showNotification(`Reajuste de ${bulkPercent}% aplicado com sucesso a todo o catálogo!`);
                  }
                }}
                className="px-3 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs uppercase tracking-wide transition-all"
              >
                Aplicar em Lote
              </button>
            </div>
          </div>

          {/* Table of Diamonds */}
          <div className="bg-[#0b0b10] border border-amber-500/20 rounded-2xl overflow-hidden shadow-xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-stone-300">
                <thead className="bg-stone-900 text-amber-300 uppercase tracking-wider font-semibold border-b border-amber-500/20">
                  <tr>
                    <th className="p-3.5">Código / Foto</th>
                    <th className="p-3.5">Especificações</th>
                    <th className="p-3.5">Pureza & Cor</th>
                    <th className="p-3.5">Valor Base Atual</th>
                    <th className="p-3.5">Novo Valor (R$)</th>
                    <th className="p-3.5 text-right">Ações</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-800/60">
                  {diamonds.map((diamond) => {
                    const currentEditingPrice = editingPrices[diamond.id] !== undefined
                      ? editingPrices[diamond.id]
                      : diamond.price;

                    return (
                      <tr key={diamond.id} className="hover:bg-stone-900/40 transition-colors">
                        
                        {/* Code & Thumbnail */}
                        <td className="p-3.5">
                          <div className="flex items-center gap-3">
                            <img
                              src={diamond.imageUrl || 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=200&q=80'}
                              alt={diamond.code}
                              className="w-10 h-10 rounded-lg object-cover border border-amber-500/20"
                            />
                            <div>
                              <span className="font-mono font-bold text-amber-300 block">
                                {diamond.code}
                              </span>
                              <span className="text-[10px] text-stone-500">
                                {diamond.gemType}
                              </span>
                            </div>
                          </div>
                        </td>

                        {/* Specs */}
                        <td className="p-3.5">
                          <span className="font-semibold text-stone-100 block">
                            {diamond.sizeMmLabel} ({diamond.shape})
                          </span>
                          <span className="text-[11px] text-stone-400">
                            {diamond.shapeLabel}
                          </span>
                        </td>

                        {/* Clarity & Color */}
                        <td className="p-3.5">
                          <span className="font-bold text-amber-200">
                            {diamond.clarity} • Cor {diamond.color}
                          </span>
                          <span className="block text-[10px] text-stone-400">
                            {diamond.method}
                          </span>
                        </td>

                        {/* Current Price */}
                        <td className="p-3.5 font-mono font-semibold text-stone-200">
                          {formatBRL(diamond.price)}
                        </td>

                        {/* Inline Edit Price */}
                        <td className="p-3.5">
                          <div className="flex items-center gap-1.5">
                            <span className="text-stone-500">R$</span>
                            <input
                              type="number"
                              step="0.01"
                              value={currentEditingPrice}
                              onChange={(e) => handlePriceChange(diamond.id, e.target.value)}
                              className="w-28 p-1.5 rounded-lg bg-stone-950 border border-stone-700 focus:border-amber-400 font-mono text-xs text-amber-200 focus:outline-none"
                            />
                            <button
                              onClick={() => handleSavePrice(diamond.id)}
                              className="p-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white"
                              title="Salvar novo preço deste item"
                            >
                              <Check className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>

                        {/* Actions */}
                        <td className="p-3.5 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => {
                                const newFeatured = !diamond.featured;
                                onUpdateDiamond(diamond.id, { featured: newFeatured });
                                showNotification(`${diamond.code} ${newFeatured ? 'marcado como Destaque' : 'removido dos Destaques'}.`);
                              }}
                              className={`p-1.5 rounded-lg border text-xs transition-colors ${
                                diamond.featured
                                  ? 'bg-amber-500 text-stone-950 border-amber-400'
                                  : 'bg-stone-900 text-stone-400 border-stone-800 hover:border-amber-400'
                              }`}
                              title={diamond.featured ? 'Item em destaque na vitrine' : 'Marcar como destaque'}
                            >
                              <Sparkles className="w-3.5 h-3.5" />
                            </button>

                            <button
                              onClick={() => {
                                if (confirm(`Deseja realmente excluir o diamante ${diamond.code}?`)) {
                                  onDeleteDiamond(diamond.id);
                                  showNotification(`Diamante ${diamond.code} excluído.`);
                                }
                              }}
                              className="p-1.5 rounded-lg bg-stone-900 border border-stone-800 text-stone-500 hover:text-rose-400 hover:border-rose-500/40 transition-colors"
                              title="Excluir item"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>

                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      )}

      {/* TAB 2: CREATE NEW DIAMOND */}
      {activeTab === 'new-product' && (
        <div className="max-w-3xl mx-auto bg-[#0b0b12] border border-amber-500/30 rounded-2xl p-6 sm:p-8 shadow-2xl">
          <div className="mb-6 pb-4 border-b border-amber-500/20">
            <h3 className="font-luxury text-xl font-bold text-amber-200 uppercase">
              Cadastrar Novo Diamante no Catálogo
            </h3>
            <p className="text-xs text-stone-400 mt-1">
              Preencha os dados técnicos da pedra. Ela aparecerá instantaneamente no catálogo e na bolsa de clientes.
            </p>
          </div>

          <form onSubmit={handleCreateProduct} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-stone-300 mb-1">
                  Código da Peça (ex: DLG-7MM ou NAT-5MM): *
                </label>
                <input
                  type="text"
                  required
                  value={newDiamondForm.code}
                  onChange={(e) => setNewDiamondForm(prev => ({ ...prev, code: e.target.value.toUpperCase() }))}
                  placeholder="DLG-7MM"
                  className="w-full p-2.5 rounded-xl bg-stone-950 border border-stone-800 focus:border-amber-400 font-mono text-xs text-amber-300"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-300 mb-1">
                  Tipo de Gema:
                </label>
                <select
                  value={newDiamondForm.gemType}
                  onChange={(e) => setNewDiamondForm(prev => ({ ...prev, gemType: e.target.value }))}
                  className="w-full p-2.5 rounded-xl bg-stone-950 border border-stone-800 focus:border-amber-400 text-xs text-stone-200"
                >
                  <option value="Diamante Lab Grown">Diamante Lab Grown</option>
                  <option value="Diamante Natural">Diamante Natural</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-stone-300 mb-1">
                  Tamanho em Milímetros (mm):
                </label>
                <input
                  type="number"
                  step="0.1"
                  required
                  value={newDiamondForm.sizeMm}
                  onChange={(e) => setNewDiamondForm(prev => ({ ...prev, sizeMm: parseFloat(e.target.value) || 0 }))}
                  className="w-full p-2.5 rounded-xl bg-stone-950 border border-stone-800 focus:border-amber-400 text-xs text-stone-200 font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-300 mb-1">
                  Quilates (CT):
                </label>
                <input
                  type="number"
                  step="0.01"
                  required
                  value={newDiamondForm.carat}
                  onChange={(e) => {
                    const ct = parseFloat(e.target.value) || 0;
                    setNewDiamondForm(prev => ({ ...prev, carat: ct, points: Math.round(ct * 100) }));
                  }}
                  className="w-full p-2.5 rounded-xl bg-stone-950 border border-stone-800 focus:border-amber-400 text-xs text-stone-200 font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-300 mb-1">
                  Pontos (Ex: 100 Pontos):
                </label>
                <input
                  type="number"
                  required
                  value={newDiamondForm.points}
                  onChange={(e) => setNewDiamondForm(prev => ({ ...prev, points: parseInt(e.target.value) || 0 }))}
                  className="w-full p-2.5 rounded-xl bg-stone-950 border border-stone-800 focus:border-amber-400 text-xs text-stone-200 font-mono"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-stone-300 mb-1">
                  Pureza (Clarity):
                </label>
                <select
                  value={newDiamondForm.clarity}
                  onChange={(e) => setNewDiamondForm(prev => ({ ...prev, clarity: e.target.value }))}
                  className="w-full p-2.5 rounded-xl bg-stone-950 border border-stone-800 focus:border-amber-400 text-xs text-stone-200"
                >
                  <option value="VVS1">VVS1 (Padrão Santo Diamante)</option>
                  <option value="VVS2">VVS2</option>
                  <option value="VS1">VS1</option>
                  <option value="VS2">VS2</option>
                  <option value="IF">IF (Internally Flawless)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-300 mb-1">
                  Cor:
                </label>
                <select
                  value={newDiamondForm.color}
                  onChange={(e) => setNewDiamondForm(prev => ({ ...prev, color: e.target.value }))}
                  className="w-full p-2.5 rounded-xl bg-stone-950 border border-stone-800 focus:border-amber-400 text-xs text-stone-200"
                >
                  <option value="D">D (Incolor Excepcional)</option>
                  <option value="E">E (Incolor Raro)</option>
                  <option value="F">F (Incolor Raro)</option>
                  <option value="G">G (Quase Incolor)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-300 mb-1">
                  Método de Obtenção:
                </label>
                <select
                  value={newDiamondForm.method}
                  onChange={(e) => setNewDiamondForm(prev => ({ ...prev, method: e.target.value }))}
                  className="w-full p-2.5 rounded-xl bg-stone-950 border border-stone-800 focus:border-amber-400 text-xs text-stone-200"
                >
                  <option value="CVD">CVD (Lab Grown)</option>
                  <option value="HPHT">HPHT (Lab Grown)</option>
                  <option value="Natural">Natural (Mina)</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-amber-300 mb-1">
                  Preço de Venda Unitário (R$): *
                </label>
                <input
                  type="number"
                  step="0.01"
                  required
                  value={newDiamondForm.price}
                  onChange={(e) => setNewDiamondForm(prev => ({ ...prev, price: parseFloat(e.target.value) || 0 }))}
                  className="w-full p-2.5 rounded-xl bg-stone-950 border border-amber-500/40 focus:border-amber-400 text-sm font-mono font-bold text-amber-200"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-300 mb-1">
                  Lote Mínimo de Venda (unidades):
                </label>
                <input
                  type="number"
                  value={newDiamondForm.minLot}
                  onChange={(e) => setNewDiamondForm(prev => ({ ...prev, minLot: parseInt(e.target.value) || 1 }))}
                  className="w-full p-2.5 rounded-xl bg-stone-950 border border-stone-800 focus:border-amber-400 text-xs text-stone-200 font-mono"
                />
              </div>
            </div>

            {/* Image Upload / URL */}
            <div>
              <label className="block text-xs font-semibold text-stone-300 mb-1">
                Foto do Diamante (Upload ou URL):
              </label>
              <div className="flex items-center gap-3">
                <input
                  type="text"
                  value={newDiamondForm.imageUrl}
                  onChange={(e) => setNewDiamondForm(prev => ({ ...prev, imageUrl: e.target.value }))}
                  placeholder="URL da imagem ou faça upload ao lado..."
                  className="flex-1 p-2.5 rounded-xl bg-stone-950 border border-stone-800 text-xs text-stone-300"
                />
                <label className="cursor-pointer px-4 py-2.5 rounded-xl bg-stone-900 border border-amber-500/30 hover:border-amber-400 text-amber-300 text-xs font-semibold flex items-center gap-1.5 transition-all">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload Foto</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </label>
              </div>
            </div>

            {/* Checkbox: Destaque */}
            <div className="flex items-center gap-2 pt-2">
              <input
                type="checkbox"
                id="featCheck"
                checked={newDiamondForm.featured}
                onChange={(e) => setNewDiamondForm(prev => ({ ...prev, featured: e.target.checked }))}
                className="w-4 h-4 rounded text-amber-500 focus:ring-amber-400"
              />
              <label htmlFor="featCheck" className="text-xs text-stone-300 cursor-pointer">
                Exibir este diamante com selo de <strong>Destaque VIP</strong> na vitrine
              </label>
            </div>

            <div className="pt-4 border-t border-stone-800 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setActiveTab('inventory')}
                className="px-4 py-2.5 rounded-xl bg-stone-900 text-stone-400 hover:text-white text-xs font-semibold"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-bold text-xs uppercase tracking-wider shadow-lg transition-all"
              >
                Salvar e Publicar no Catálogo
              </button>
            </div>
          </form>
        </div>
      )}

      {/* TAB 3: SETTINGS & WHATSAPP CONFIG */}
      {activeTab === 'settings' && (
        <div className="max-w-2xl mx-auto bg-[#0b0b12] border border-amber-500/30 rounded-2xl p-6 sm:p-8 shadow-2xl">
          <div className="mb-6 pb-4 border-b border-amber-500/20">
            <h3 className="font-luxury text-xl font-bold text-amber-200 uppercase">
              Configurações de Vendas & WhatsApp
            </h3>
            <p className="text-xs text-stone-400 mt-1">
              Personalize o número que recebe os orçamentos e as condições de pagamento do catálogo.
            </p>
          </div>

          <form onSubmit={handleSaveSettings} className="space-y-5">
            <div>
              <label className="block text-xs font-semibold text-stone-300 mb-1">
                Número do WhatsApp para Fechamento de Vendas (DDI + DDD + Número):
              </label>
              <div className="relative">
                <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-400" />
                <input
                  type="text"
                  required
                  value={settingsForm.whatsappNumber}
                  onChange={(e) => setSettingsForm(prev => ({ ...prev, whatsappNumber: e.target.value }))}
                  placeholder="5511999999999"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-stone-950 border border-stone-800 focus:border-amber-400 font-mono text-xs text-emerald-300"
                />
              </div>
              <p className="text-[11px] text-stone-500 mt-1">
                Exemplo: 5511999999999 (sem traços ou espaços). Todos os pedidos serão enviados para este WhatsApp.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-stone-300 mb-1">
                  % de Desconto no PIX à vista:
                </label>
                <input
                  type="number"
                  min="0"
                  max="50"
                  value={settingsForm.pixDiscountPercent}
                  onChange={(e) => setSettingsForm(prev => ({ ...prev, pixDiscountPercent: parseFloat(e.target.value) || 0 }))}
                  className="w-full p-2.5 rounded-xl bg-stone-950 border border-stone-800 focus:border-amber-400 font-mono text-xs text-amber-300"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-300 mb-1">
                  Máximo de Parcelas no Cartão:
                </label>
                <input
                  type="number"
                  min="1"
                  max="24"
                  value={settingsForm.maxInstallments}
                  onChange={(e) => setSettingsForm(prev => ({ ...prev, maxInstallments: parseInt(e.target.value) || 12 }))}
                  className="w-full p-2.5 rounded-xl bg-stone-950 border border-stone-800 focus:border-amber-400 font-mono text-xs text-stone-200"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-300 mb-1">
                PIN de Acesso ao Painel Admin:
              </label>
              <input
                type="text"
                maxLength={8}
                value={settingsForm.adminPin}
                onChange={(e) => setSettingsForm(prev => ({ ...prev, adminPin: e.target.value }))}
                placeholder="1234"
                className="w-full p-2.5 rounded-xl bg-stone-950 border border-stone-800 focus:border-amber-400 font-mono text-xs text-amber-300"
              />
              <p className="text-[11px] text-stone-500 mt-1">
                Chave para desbloquear este painel administrativo.
              </p>
            </div>

            <div className="pt-4 border-t border-stone-800 flex justify-end">
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-bold text-xs uppercase tracking-wider shadow-lg transition-all"
              >
                Salvar Configurações
              </button>
            </div>
          </form>
        </div>
      )}

    </div>
  );
};

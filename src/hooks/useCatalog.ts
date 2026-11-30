import { useState, useEffect } from 'react';
import { Diamond, StoreConfig } from '../types/diamond';
import { INITIAL_DIAMONDS, DEFAULT_STORE_CONFIG } from '../data/initialDiamonds';

const DIAMONDS_STORAGE_KEY = 'santodiamante_catalog_v1';
const CONFIG_STORAGE_KEY = 'santodiamante_config_v1';

export function useCatalog() {
  const [diamonds, setDiamonds] = useState<Diamond[]>(() => {
    try {
      const saved = localStorage.getItem(DIAMONDS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (e) {
      console.warn('Erro ao carregar catálogo salvo, utilizando padrão.', e);
    }
    return INITIAL_DIAMONDS;
  });

  const [config, setConfig] = useState<StoreConfig>(() => {
    try {
      const saved = localStorage.getItem(CONFIG_STORAGE_KEY);
      if (saved) {
        return { ...DEFAULT_STORE_CONFIG, ...JSON.parse(saved) };
      }
    } catch (e) {
      console.warn('Erro ao carregar configurações salvas, utilizando padrão.', e);
    }
    return DEFAULT_STORE_CONFIG;
  });

  useEffect(() => {
    try {
      localStorage.setItem(DIAMONDS_STORAGE_KEY, JSON.stringify(diamonds));
    } catch (e) {
      console.error('Falha ao salvar catálogo no localStorage:', e);
    }
  }, [diamonds]);

  useEffect(() => {
    try {
      localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(config));
    } catch (e) {
      console.error('Falha ao salvar configurações no localStorage:', e);
    }
  }, [config]);

  const addDiamond = (newDiamond: Omit<Diamond, 'id'>) => {
    const id = `dlg-${Date.now()}`;
    const diamondWithId: Diamond = { ...newDiamond, id };
    setDiamonds(prev => [diamondWithId, ...prev]);
    return diamondWithId;
  };

  const updateDiamond = (id: string, updatedFields: Partial<Diamond>) => {
    setDiamonds(prev =>
      prev.map(item => (item.id === id ? { ...item, ...updatedFields } : item))
    );
  };

  const deleteDiamond = (id: string) => {
    setDiamonds(prev => prev.filter(item => item.id !== id));
  };

  const updatePrice = (id: string, newPrice: number) => {
    setDiamonds(prev =>
      prev.map(item => (item.id === id ? { ...item, price: newPrice } : item))
    );
  };

  // Reajuste em lote percentual (ex: +5% ou -3%) para flutuações de cotação de mercado
  const applyBulkPriceAdjustment = (percent: number) => {
    setDiamonds(prev =>
      prev.map(item => {
        const multiplier = 1 + percent / 100;
        const adjustedPrice = Math.round(item.price * multiplier * 100) / 100;
        return { ...item, price: adjustedPrice };
      })
    );
  };

  const resetToDefaults = () => {
    setDiamonds(INITIAL_DIAMONDS);
    setConfig(DEFAULT_STORE_CONFIG);
    localStorage.removeItem(DIAMONDS_STORAGE_KEY);
    localStorage.removeItem(CONFIG_STORAGE_KEY);
  };

  return {
    diamonds,
    config,
    setConfig,
    addDiamond,
    updateDiamond,
    deleteDiamond,
    updatePrice,
    applyBulkPriceAdjustment,
    resetToDefaults,
  };
}

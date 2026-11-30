import React from 'react';
import { Search, SlidersHorizontal, Sparkles } from 'lucide-react';

interface FilterBarProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  selectedCategory: string;
  onSelectCategory: (cat: string) => void;
  sortBy: string;
  onSortChange: (sort: string) => void;
  totalCount: number;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onSelectCategory,
  sortBy,
  onSortChange,
  totalCount,
}) => {
  const categories = [
    { id: 'all', label: 'Todos os Diamantes' },
    { id: 'solitaries', label: '💎 Solitários (1ct a 6ct)' },
    { id: 'medium', label: '✨ Médios (0.3ct a 0.8ct)' },
    { id: 'melees', label: '🔹 Delicados (1mm a 3mm)' },
    { id: 'cvd', label: 'Laboratório (CVD)' },
  ];

  return (
    <div className="mb-10 space-y-4">
      {/* Top Search & Sort Row */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Search Input */}
        <div className="relative w-full md:max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-amber-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Buscar por código (ex: DLG-6.5MM), milímetros ou quilates..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-stone-900/90 border border-amber-500/30 focus:border-amber-400 focus:outline-none text-stone-200 text-xs sm:text-sm placeholder:text-stone-500 transition-all shadow-inner"
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-500 hover:text-stone-300 text-xs"
            >
              Limpar
            </button>
          )}
        </div>

        {/* Sort and Count */}
        <div className="flex items-center justify-between w-full md:w-auto gap-4">
          <span className="text-xs text-stone-400 font-medium">
            Exibindo <strong className="text-amber-300">{totalCount}</strong> opções
          </span>

          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-3.5 h-3.5 text-amber-400" />
            <select
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value)}
              className="bg-stone-900 border border-amber-500/30 text-stone-200 text-xs rounded-lg px-3 py-2 focus:outline-none focus:border-amber-400 cursor-pointer"
            >
              <option value="size-desc">Maior Tamanho (12mm → 1mm)</option>
              <option value="size-asc">Menor Tamanho (1mm → 12mm)</option>
              <option value="price-desc">Maior Valor (R$)</option>
              <option value="price-asc">Menor Valor (R$)</option>
            </select>
          </div>
        </div>

      </div>

      {/* Category Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => onSelectCategory(cat.id)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all border ${
              selectedCategory === cat.id
                ? 'bg-amber-500 text-stone-950 border-amber-400 shadow-[0_0_12px_rgba(212,175,55,0.3)] font-bold'
                : 'bg-stone-900/60 text-stone-300 border-amber-500/20 hover:border-amber-500/50 hover:bg-stone-800'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>
    </div>
  );
};

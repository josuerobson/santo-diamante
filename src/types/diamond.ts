export interface Diamond {
  id: string;
  code: string;            // e.g., "DLG-12MM"
  gemType: string;         // "Diamante Lab Grown" | "Diamante Natural"
  sizeMm: number;          // 12, 10, 9, 8, 6.5, 6, 5, 4, 3, 1
  sizeMmLabel: string;     // "12mm", "6,5mm"
  shape: string;           // "Brilhante"
  carat: number;           // 6.0, 1.0, 0.005
  points: number;          // 600, 100, 0.5
  shapeLabel: string;      // "Brilhante 6 ct / 600 Pontos"
  clarity: string;         // "VVS1", "VVS2", "VS1"
  color: string;           // "D", "E", "F"
  colorDescription: string;// "Incolor excepcional", "Branco raro"
  method: string;          // "CVD", "HPHT", "Natural"
  price: number;           // Valor em R$ (ex: 12250.00)
  minLot?: number;         // Lote mínimo (ex: 10 para 1mm)
  notes?: string;          // Observações como "Lote mínimo de 10UN"
  featured?: boolean;      // Destaque
  stockStatus: 'available' | 'low_stock' | 'on_demand';
  imageUrl?: string;
  description?: string;
  cutGrade?: 'Excelente' | 'Ideal' | 'Muito Bom';
  symmetry?: 'Excelente' | 'Muito Bom';
  polish?: 'Excelente' | 'Muito Bom';
  fluorescence?: 'Nenhuma' | 'Faca' | 'Média';
}

export interface CartItem {
  diamond: Diamond;
  quantity: number;
}

export interface StoreConfig {
  storeName: string;
  tagline: string;
  whatsappNumber: string; // ex: "5511999999999"
  whatsappMessageHeader: string;
  pixDiscountPercent: number; // ex: 5% a vista
  maxInstallments: number; // ex: 12
  cardInterestNote: string; // "Em até 12x no cartão com acréscimo da operadora"
  adminPin: string; // PIN padrão para entrar no admin
}

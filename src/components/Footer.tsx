import React from 'react';
import { Gem, ShieldCheck, PhoneCall, Sparkles, MapPin, Mail } from 'lucide-react';
import { StoreConfig } from '../types/diamond';

interface FooterProps {
  config: StoreConfig;
  onNavigateToSection: (sectionId: string) => void;
  onToggleAdmin: () => void;
}

export const Footer: React.FC<FooterProps> = ({ config, onNavigateToSection, onToggleAdmin }) => {
  return (
    <footer className="bg-[#050508] border-t border-amber-500/20 text-stone-400 text-xs">
      
      {/* Top Footer Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Column 1: Brand & Bio */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-300/20 via-amber-600/30 to-black border border-amber-400/40 p-2 flex items-center justify-center text-amber-300">
                <Gem className="w-5 h-5" />
              </div>
              <div>
                <span className="font-luxury text-xl font-bold tracking-widest text-gold-gradient uppercase block">
                  Santo Diamante
                </span>
                <span className="text-[9px] tracking-[0.25em] text-amber-400/80 uppercase font-medium">
                  Pedras Preciosas & Joalheria
                </span>
              </div>
            </div>

            <p className="text-stone-400 text-xs leading-relaxed">
              Especialistas em Diamantes Naturais e Diamantes CVD Lab Grown. Pureza VVS1, Cor D, lapidação brilhante com laudo gemológico de excelência e atendimento personalizado para todo o Brasil.
            </p>

            <div className="pt-2 flex items-center gap-2 text-stone-400 text-xs">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Garantia vitalícia de autenticidade</span>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="space-y-3">
            <h4 className="font-luxury font-bold text-amber-200 text-xs uppercase tracking-widest">
              Navegação
            </h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => onNavigateToSection('catalog')}
                  className="hover:text-amber-300 transition-colors"
                >
                  Catálogo de Diamantes (1mm a 12mm)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateToSection('price-table')}
                  className="hover:text-amber-300 transition-colors"
                >
                  Tabela Rápida de Valores
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateToSection('calculator')}
                  className="hover:text-amber-300 transition-colors"
                >
                  Calculadora MM ⇄ Quilates
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateToSection('about-cvd')}
                  className="hover:text-amber-300 transition-colors"
                >
                  O que é Diamante CVD?
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateToSection('four-cs')}
                  className="hover:text-amber-300 transition-colors"
                >
                  Guia dos 4Cs Internacionais
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: SEO Keywords & Joalheria info */}
          <div className="space-y-3">
            <h4 className="font-luxury font-bold text-amber-200 text-xs uppercase tracking-widest">
              Alta Gemologia
            </h4>
            <ul className="space-y-2 text-stone-400">
              <li>• Solitários de 1ct a 6ct para Anéis de Noivado</li>
              <li>• Diamantes Melees 1mm a 3mm para Cravação e Pavê</li>
              <li>• Diamantes CVD Tipo IIa (Grau Óptico Máximo)</li>
              <li>• Certificação GIA / IGI / Laudo Gemológico</li>
              <li>• Desconto exclusivo de {config.pixDiscountPercent}% no PIX</li>
            </ul>
          </div>

          {/* Column 4: Contact & Exclusive WhatsApp */}
          <div className="space-y-3">
            <h4 className="font-luxury font-bold text-amber-200 text-xs uppercase tracking-widest">
              Atendimento VIP
            </h4>
            <p className="text-xs text-stone-400 leading-relaxed">
              Consulte disponibilidades exclusivas, lotes para ourivesaria ou solicite laudo com nosso gemologista:
            </p>

            <a
              href={`https://wa.me/${config.whatsappNumber.replace(/\D/g, '')}?text=${encodeURIComponent('Olá! Gostaria de falar com a consultoria da Santo Diamante.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wide transition-all shadow-md"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>WhatsApp Comercial</span>
            </a>

            <div className="pt-2">
              <button
                onClick={onToggleAdmin}
                className="text-[11px] text-amber-400/80 hover:text-amber-300 underline"
              >
                Acesso Restrito: Painel Administrativo
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Security */}
        <div className="mt-12 pt-6 border-t border-stone-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-stone-500">
          <div>
            © {new Date().getFullYear()} {config.storeName}. Todos os direitos reservados.
          </div>
          <div className="flex items-center gap-4">
            <span>PIX Instantâneo</span>
            <span>•</span>
            <span>Cartão de Crédito em até 12x</span>
            <span>•</span>
            <span>Ambiente Seguro SSL 256-Bit</span>
          </div>
        </div>

      </div>
    </footer>
  );
};

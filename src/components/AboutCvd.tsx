import React from 'react';
import { Sparkles, CheckCircle2, ShieldCheck, Atom, Leaf, Award } from 'lucide-react';

export const AboutCvd: React.FC = () => {
  return (
    <section id="about-cvd" className="py-16 md:py-24 border-b border-amber-500/20 bg-[#09090e] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-amber-400 font-semibold mb-2">
            <Atom className="w-3.5 h-3.5" />
            <span>Ciência & Alta Joalheria</span>
          </div>
          <h2 className="font-luxury text-3xl sm:text-4xl md:text-5xl font-bold text-gold-gradient uppercase">
            O Que São Diamantes CVD?
          </h2>
          <p className="text-stone-300 text-sm sm:text-base mt-3 leading-relaxed">
            CVD significa <em>Chemical Vapor Deposition</em> (Deposição Química de Vapor). 
            É o método mais refinado do mundo para cultivar diamantes verdadeiros átomo por átomo a partir de uma semente de diamante puro.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          
          <div className="p-6 rounded-2xl bg-stone-900/60 border border-amber-500/20 hover:border-amber-400/40 transition-all space-y-3">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-300">
              <Atom className="w-6 h-6" />
            </div>
            <h3 className="font-luxury text-lg font-bold text-amber-100">
              100% Diamante Verdadeiro
            </h3>
            <p className="text-xs text-stone-400 leading-relaxed">
              Não é imitação nem simulante (como zircônia). Possui a mesmíssima estrutura cristalina cúbica de carbono sp3, dureza máxima 10 na escala Mohs e índice de refração 2.42. Testadores eletrônicos e condutividade térmica confirmam: é diamante.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-stone-900/60 border border-amber-500/20 hover:border-amber-400/40 transition-all space-y-3">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-300">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="font-luxury text-lg font-bold text-amber-100">
              Pureza Óptica Superior (Tipo IIa)
            </h3>
            <p className="text-xs text-stone-400 leading-relaxed">
              Apenas 2% dos diamantes minerados na Terra atingem a pureza Tipo IIa (sem nitrogênio residual). Os diamantes CVD da Santo Diamante são classificados com cor D incolor e pureza VVS1, proporcionando luminosidade inigualável.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-stone-900/60 border border-amber-500/20 hover:border-amber-400/40 transition-all space-y-3">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-300">
              <Leaf className="w-6 h-6" />
            </div>
            <h3 className="font-luxury text-lg font-bold text-amber-100">
              Ética, Origem Limpa & Alto Valor
            </h3>
            <p className="text-xs text-stone-400 leading-relaxed">
              Sem impacto destrutivo de mineração em ecossistemas e sem conflitos geopolíticos. Você adquire uma gema de 1 a 6 quilates com valores expressivamente mais acessíveis, sem abrir mão do luxo e do brilho eterno.
            </p>
          </div>

        </div>

        {/* Comparison Table */}
        <div className="bg-stone-950 rounded-2xl border border-amber-500/30 overflow-hidden shadow-2xl">
          <div className="p-4 sm:p-5 bg-gradient-to-r from-amber-950/80 to-stone-900 border-b border-amber-500/20 text-center sm:text-left">
            <h4 className="font-luxury font-bold text-amber-200 text-sm sm:text-base uppercase tracking-wider">
              Comparativo Técnico: Diamante CVD vs Diamante de Mina vs Zircônia
            </h4>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-stone-900/80 text-stone-300 uppercase tracking-wider border-b border-stone-800">
                <tr>
                  <th className="p-3.5 sm:p-4">Propriedade</th>
                  <th className="p-3.5 sm:p-4 text-amber-300 font-bold">Diamante CVD (Santo Diamante)</th>
                  <th className="p-3.5 sm:p-4">Diamante de Mina (Natural)</th>
                  <th className="p-3.5 sm:p-4 text-stone-500">Zircônia Cúbica (Simulante)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-800/60 text-stone-300">
                <tr>
                  <td className="p-3.5 sm:p-4 font-semibold text-stone-200">Composição Química</td>
                  <td className="p-3.5 sm:p-4 text-amber-200 font-medium">Carbono Puro (C)</td>
                  <td className="p-3.5 sm:p-4">Carbono Puro (C)</td>
                  <td className="p-3.5 sm:p-4 text-stone-500">Óxido de Zircônio (ZrO2)</td>
                </tr>
                <tr>
                  <td className="p-3.5 sm:p-4 font-semibold text-stone-200">Dureza (Escala Mohs)</td>
                  <td className="p-3.5 sm:p-4 text-emerald-400 font-bold">10 (Máxima Possível no Planeta)</td>
                  <td className="p-3.5 sm:p-4">10 (Máxima)</td>
                  <td className="p-3.5 sm:p-4 text-stone-500">8.0 a 8.5 (Risca com o tempo)</td>
                </tr>
                <tr>
                  <td className="p-3.5 sm:p-4 font-semibold text-stone-200">Índice de Refração (Brilho)</td>
                  <td className="p-3.5 sm:p-4 text-amber-200 font-medium">2.42 (Brilho Adamantino)</td>
                  <td className="p-3.5 sm:p-4">2.42</td>
                  <td className="p-3.5 sm:p-4 text-stone-500">2.15 (Efeito vidro)</td>
                </tr>
                <tr>
                  <td className="p-3.5 sm:p-4 font-semibold text-stone-200">Dispersão de Fogo</td>
                  <td className="p-3.5 sm:p-4 text-amber-200 font-medium">0.044 (Fogo de diamante autêntico)</td>
                  <td className="p-3.5 sm:p-4">0.044</td>
                  <td className="p-3.5 sm:p-4 text-stone-500">0.060 (Cores artificiais excessivas)</td>
                </tr>
                <tr>
                  <td className="p-3.5 sm:p-4 font-semibold text-stone-200">Durabilidade para Toda Vida</td>
                  <td className="p-3.5 sm:p-4 text-emerald-400 font-bold">Sim, Eterna</td>
                  <td className="p-3.5 sm:p-4">Sim, Eterna</td>
                  <td className="p-3.5 sm:p-4 text-rose-400">Não (Fica opaca após 1-2 anos)</td>
                </tr>
                <tr>
                  <td className="p-3.5 sm:p-4 font-semibold text-stone-200">Certificação Gemológica (GIA/IGI)</td>
                  <td className="p-3.5 sm:p-4 text-emerald-400 font-bold">Sim, Certificado Oficial de Diamante</td>
                  <td className="p-3.5 sm:p-4">Sim</td>
                  <td className="p-3.5 sm:p-4 text-stone-500">Não Elegível</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </section>
  );
};

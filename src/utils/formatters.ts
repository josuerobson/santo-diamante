import { CartItem, Diamond, StoreConfig } from '../types/diamond';

export const formatBRL = (value: number): string => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
};

export const calcPixPrice = (price: number, discountPercent: number): number => {
  return price * (1 - discountPercent / 100);
};

export const calcInstallment = (price: number, installments: number): number => {
  return price / installments;
};

// Gera URL do WhatsApp para um item único com mensagem estruturada de luxo
export const generateSingleDiamondWhatsAppUrl = (
  diamond: Diamond,
  config: StoreConfig,
  paymentMethod: 'pix' | 'cartao' = 'pix'
): string => {
  const pixPrice = calcPixPrice(diamond.price, config.pixDiscountPercent);
  const minQty = diamond.minLot || 1;
  const totalPrice = diamond.price * minQty;
  const totalPixPrice = pixPrice * minQty;

  const lines = [
    `💎 *SOLICITAÇÃO DE COTAÇÃO - ${config.storeName.toUpperCase()}* 💎`,
    ``,
    `Olá! Tenho interesse no seguinte diamante do catálogo:`,
    `━━━━━━━━━━━━━━━━━━━━━━`,
    `💎 *Gema:* ${diamond.gemType}`,
    `📏 *Tamanho:* ${diamond.sizeMmLabel} (${diamond.shapeLabel})`,
    `✨ *Pureza / Cor:* ${diamond.clarity} | Cor ${diamond.color}`,
    `🔬 *Método:* ${diamond.method}`,
    `🔖 *Código:* ${diamond.code}`,
    `📦 *Quantidade:* ${minQty} un ${diamond.minLot ? `(Lote mín. ${diamond.minLot}un)` : ''}`,
    `━━━━━━━━━━━━━━━━━━━━━━`,
    `💰 *Valor Unitário:* ${formatBRL(diamond.price)}`,
    `⚡ *Com Desconto PIX:* ${formatBRL(pixPrice)} à vista (-${config.pixDiscountPercent}%)`,
    `💳 *Ou em até ${config.maxInstallments}x no Cartão*`,
    `━━━━━━━━━━━━━━━━━━━━━━`,
    paymentMethod === 'pix' 
      ? `🎯 *Previsão de pagamento:* À vista com desconto PIX (${formatBRL(totalPixPrice)})`
      : `🎯 *Previsão de pagamento:* Cartão de Crédito (${formatBRL(totalPrice)})`,
    ``,
    `Gostaria de confirmar a disponibilidade e prazos de entrega/retirada com laudo. Aguardo atendimento exclusivo!`
  ];

  const text = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${config.whatsappNumber.replace(/\D/g, '')}?text=${text}`;
};

// Gera URL do WhatsApp para múltiplos itens da bolsa de compras
export const generateCartWhatsAppUrl = (
  cartItems: CartItem[],
  config: StoreConfig,
  paymentMethod: 'pix' | 'cartao' = 'pix',
  clientNotes?: string
): string => {
  if (cartItems.length === 0) return '';

  const totalRaw = cartItems.reduce((acc, item) => acc + item.diamond.price * item.quantity, 0);
  const totalPix = calcPixPrice(totalRaw, config.pixDiscountPercent);

  const lines = [
    `💎 *PEDIDO DE ORÇAMENTO EXCLUSIVO - ${config.storeName.toUpperCase()}* 💎`,
    ``,
    `Olá! Selecionei os seguintes diamantes através do catálogo online:`,
    `━━━━━━━━━━━━━━━━━━━━━━`,
  ];

  cartItems.forEach((item, index) => {
    const subtotal = item.diamond.price * item.quantity;
    lines.push(
      `*${index + 1}. ${item.diamond.code} - ${item.diamond.sizeMmLabel}*`,
      `   • Forma: ${item.diamond.shapeLabel}`,
      `   • Cor/Pureza: ${item.diamond.color} / ${item.diamond.clarity} (${item.diamond.method})`,
      `   • Qtd: ${item.quantity} un x ${formatBRL(item.diamond.price)} = *${formatBRL(subtotal)}*`,
      ``
    );
  });

  lines.push(
    `━━━━━━━━━━━━━━━━━━━━━━`,
    `💵 *Total Catálogo:* ${formatBRL(totalRaw)}`,
    `⚡ *Total com Desconto PIX (-${config.pixDiscountPercent}%):* *${formatBRL(totalPix)}*`,
    `💳 *Opção Cartão:* Em até ${config.maxInstallments}x de ${formatBRL(totalRaw / config.maxInstallments)}`,
    `━━━━━━━━━━━━━━━━━━━━━━`,
    `🎯 *Forma preferencial:* ${paymentMethod === 'pix' ? 'À vista com Desconto PIX' : 'Cartão de Crédito'}`
  );

  if (clientNotes && clientNotes.trim()) {
    lines.push(
      ``,
      `📝 *Observações do cliente:*`,
      `"${clientNotes.trim()}"`
    );
  }

  lines.push(
    ``,
    `Por favor, poderiam confirmar a separação das peças e o prazo de envio com seguro? Muito obrigado!`
  );

  const text = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${config.whatsappNumber.replace(/\D/g, '')}?text=${text}`;
};

// Estimativa matemática de conversão de mm para quilates para lapidação brilhante redonda moderna
export const estimateCaratFromMm = (mm: number): { carat: number; points: number } => {
  if (mm <= 0) return { carat: 0, points: 0 };
  // Fórmula aproximada de corte brilhante redondo padrão: Carat ≈ mm^3 * 0.00366
  // Ou interpolação padrão da joalheria
  let carat = 0;
  if (mm >= 12) carat = 6.0;
  else if (mm >= 10) carat = 4.0;
  else if (mm >= 9) carat = 3.0;
  else if (mm >= 8) carat = 2.0;
  else if (mm >= 6.5) carat = 1.0;
  else if (mm >= 6) carat = 0.8;
  else if (mm >= 5) carat = 0.5;
  else if (mm >= 4) carat = 0.3;
  else if (mm >= 3) carat = 0.1;
  else if (mm >= 1) carat = 0.005;
  else carat = Math.round(Math.pow(mm, 3) * 0.00366 * 100) / 100;

  const points = Math.round(carat * 100);
  return { carat, points };
};

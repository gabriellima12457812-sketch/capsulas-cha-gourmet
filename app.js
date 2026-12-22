import { BRAND_CONFIG, BRAND_STUDIO_DATA } from './config.js';

// ============================================================================
// ESTADO DA APLICAÇÃO
// ============================================================================

const REELS_STORAGE_KEY = 'cha_gourmet_reels_checklist_v1';
const ORDERS_STORAGE_KEY = 'cha_gourmet_orders_history_v1';
const ORDER_SEQ_KEY = 'cha_gourmet_order_seq_v1';

const state = {
  selectedKitId: 'classica', // Mais vendida pré-selecionada
  flavorQuantities: Object.fromEntries(BRAND_CONFIG.flavors.map((f) => [f.id, 0])),
  includeCreatine: true,
  selectedShapeId: BRAND_CONFIG.shapes[0].id,
  customerName: '',
  customerNotes: '',
  currentOrderNumber: '',
  currentOrderDate: '',
  reelsDone: loadReelsProgress(),
  ordersHistory: loadOrdersHistory(),
};

// ============================================================================
// UTILITÁRIOS
// ============================================================================

function formatBRL(value) {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

function getSelectedKit() {
  return BRAND_CONFIG.kits.find((k) => k.id === state.selectedKitId) || BRAND_CONFIG.kits[0];
}

function getSelectedShape() {
  return BRAND_CONFIG.shapes.find((s) => s.id === state.selectedShapeId) || BRAND_CONFIG.shapes[0];
}

function getTotalSelectedCapsules() {
  return Object.values(state.flavorQuantities).reduce((sum, qty) => sum + qty, 0);
}

function getFitnessQuantity() {
  const fitnessFlavor = BRAND_CONFIG.flavors.find((f) => f.hasCreatineOption);
  return fitnessFlavor ? state.flavorQuantities[fitnessFlavor.id] || 0 : 0;
}

function calculateTotalPrice() {
  const kit = getSelectedKit();
  const extraCreatine =
    state.includeCreatine && BRAND_CONFIG.creatineExtraPerCapsule > 0
      ? getFitnessQuantity() * BRAND_CONFIG.creatineExtraPerCapsule
      : 0;
  return kit.price + extraCreatine;
}

function cleanPhoneNumber(raw) {
  return String(raw || '').replace(/\D/g, '');
}

function loadReelsProgress() {
  try {
    const saved = localStorage.getItem(REELS_STORAGE_KEY);
    return saved ? JSON.parse(saved) : {};
  } catch {
    return {};
  }
}

function saveReelsProgress() {
  try {
    localStorage.setItem(REELS_STORAGE_KEY, JSON.stringify(state.reelsDone));
  } catch {
    // ignora caso storage esteja indisponível
  }
}

function loadOrdersHistory() {
  try {
    const saved = localStorage.getItem(ORDERS_STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

function saveOrdersHistory() {
  try {
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(state.ordersHistory.slice(0, 20)));
  } catch {
    // ignora caso storage esteja indisponível
  }
}

function formatDateTimeBR(date = new Date()) {
  return date.toLocaleString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function generateOrderNumber() {
  const now = new Date();
  const dd = String(now.getDate()).padStart(2, '0');
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  let seq = 1;
  try {
    const prev = Number(localStorage.getItem(ORDER_SEQ_KEY) || '0');
    seq = prev + 1;
    localStorage.setItem(ORDER_SEQ_KEY, String(seq));
  } catch {
    seq = Math.floor(100 + Math.random() * 899);
  }
  const suffix = String(seq).padStart(3, '0');
  return `#PED-${dd}${mm}-${suffix}`;
}

function recordOrderInHistory(order) {
  const existsIdx = state.ordersHistory.findIndex((o) => o.orderNumber === order.orderNumber);
  if (existsIdx >= 0) {
    state.ordersHistory[existsIdx] = order;
  } else {
    state.ordersHistory.unshift(order);
  }
  state.ordersHistory = state.ordersHistory.slice(0, 20);
  saveOrdersHistory();
  renderOrderHistory();
}

let toastTimer = null;
function showToast(message) {
  const toastEl = document.getElementById('toast');
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.hidden = true;
  }, 2600);
}

async function copyTextToClipboard(text, feedbackBtn = null) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
    } else {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }

    if (feedbackBtn) {
      const original = feedbackBtn.textContent;
      feedbackBtn.textContent = 'Copiado!';
      feedbackBtn.classList.add('is-copied');
      setTimeout(() => {
        feedbackBtn.textContent = original;
        feedbackBtn.classList.remove('is-copied');
      }, 1800);
    } else {
      showToast('Texto copiado!');
    }
  } catch {
    showToast('Não foi possível copiar automaticamente.');
  }
}

// ============================================================================
// ÍCONES SVG DOS FORMATOS
// ============================================================================

const SHAPE_SVGS = {
  rosas: `<svg class="shape-icon" viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
    <path d="M18 26c5.5 0 10-4.2 10-9.6 0-3.4-2-6.4-5-7.6-1.2 2.4-3 3.6-5 3.6s-3.8-1.2-5-3.6c-3 1.2-5 4.2-5 7.6 0 5.4 4.5 9.6 10 9.6Z"/>
    <path d="M18 11c2.5 0 4.5 1.9 4.5 4.3S20.5 19.6 18 19.6s-4.5-1.9-4.5-4.3c0-1.5.8-2.8 2-3.6"/>
    <path d="M18 14.2c1.1 0 2 .8 2 1.8s-.9 1.8-2 1.8-2-.8-2-1.8"/>
    <path d="M18 26v5M14 29c1.4 0 2.8-.6 4-1.6 1.2 1 2.6 1.6 4 1.6"/>
  </svg>`,
  flores: `<svg class="shape-icon" viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
    <circle cx="18" cy="18" r="3.2"/>
    <path d="M18 7c2.4 0 4 2.4 3.2 5.2-.5 1.4-1.7 2.6-3.2 2.6s-2.7-1.2-3.2-2.6C14 9.4 15.6 7 18 7Z"/>
    <path d="M18 29c-2.4 0-4-2.4-3.2-5.2.5-1.4 1.7-2.6 3.2-2.6s2.7 1.2 3.2 2.6c.8 2.8-.8 5.2-3.2 5.2Z"/>
    <path d="M7 18c0-2.4 2.4-4 5.2-3.2 1.4.5 2.6 1.7 2.6 3.2s-1.2 2.7-2.6 3.2C9.4 22 7 20.4 7 18Z"/>
    <path d="M29 18c0 2.4-2.4 4-5.2 3.2-1.4-.5-2.6-1.7-2.6-3.2s1.2-2.7 2.6-3.2c2.8-.8 5.2.8 5.2 3.2Z"/>
  </svg>`,
  borboletas: `<svg class="shape-icon" viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
    <path d="M18 11v15"/>
    <path d="M18 15C14.5 9.5 7 8.5 7 14c0 3.2 2.5 5 5.6 5.2-2.5 1-4.1 3-3.6 5.4.6 2.8 4.4 3.2 7 1.2 1.1-.9 2-2.5 2-4.3"/>
    <path d="M18 15c3.5-5.5 11-6.5 11-1 0 3.2-2.5 5-5.6 5.2 2.5 1 4.1 3 3.6 5.4-.6 2.8-4.4 3.2-7 1.2-1.1-.9-2-2.5-2-4.3"/>
    <path d="M16 8.5c.8.8 1.5 1.8 2 2.8.5-1 1.2-2 2-2.8"/>
  </svg>`,
  coracoes: `<svg class="shape-icon" viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
    <path d="M18 28.5s-10-6.2-10-13.4C8 11.4 10.7 9 14 9c2 0 3.4 1.1 4 2.5.6-1.4 2-2.5 4-2.5 3.3 0 6 2.4 6 6.1 0 7.2-10 13.4-10 13.4Z"/>
  </svg>`,
  cilindrico: `<svg class="shape-icon" viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
    <ellipse cx="18" cy="12" rx="9" ry="3.8"/>
    <path d="M9 12v11.5C9 25.6 13 27.3 18 27.3s9-1.7 9-3.8V12"/>
    <path d="M13 18.5c1.4.6 3.2 1 5 1s3.6-.4 5-1" opacity="0.55"/>
  </svg>`,
};

// ============================================================================
// FORMATAÇÃO DA MENSAGEM DO WHATSAPP & RECIBO DE CONTROLE
// ============================================================================

function getPickedFlavorsSummaryLines() {
  const kit = getSelectedKit();
  const totalSelected = getTotalSelectedCapsules();
  const pickedFlavors = BRAND_CONFIG.flavors.filter((f) => state.flavorQuantities[f.id] > 0);
  if (pickedFlavors.length === 0) {
    return ['• (Sabores a combinar / mix variado)'];
  }
  const list = pickedFlavors.map((flavor) => {
    const qty = state.flavorQuantities[flavor.id];
    let suffix = '';
    if (flavor.hasCreatineOption) {
      suffix = state.includeCreatine
        ? ` — com ${BRAND_CONFIG.creatineLabel}`
        : ' — sem creatina';
    }
    return `• ${qty}x ${flavor.name}${suffix}`;
  });
  const missing = kit.capsules - totalSelected;
  if (missing > 0) {
    list.push(`• + ${missing}x a combinar no atendimento`);
  }
  return list;
}

function getCurrentStorefrontOrderObject() {
  const kit = getSelectedKit();
  const shape = getSelectedShape();
  const orderNumber = state.currentOrderNumber || generateOrderNumber();
  const dateStr = state.currentOrderDate || formatDateTimeBR();
  state.currentOrderNumber = orderNumber;
  state.currentOrderDate = dateStr;

  return {
    orderNumber,
    dateStr,
    channel: 'Vitrine Online',
    customer: state.customerName.trim() || 'Não informado',
    kit: `${kit.name} (${kit.capsules} cápsulas)`,
    shape: shape.name,
    items: getPickedFlavorsSummaryLines().join('\n'),
    notes: state.customerNotes.trim(),
    total: formatBRL(calculateTotalPrice()),
  };
}

function buildWhatsAppMessage() {
  const order = getCurrentStorefrontOrderObject();

  const lines = [
    `Olá! Gostaria de encomendar um kit da *${BRAND_CONFIG.brandName}* ☕✨`,
    `*Pedido Nº:* ${order.orderNumber}`,
    `*Data:* ${order.dateStr}`,
    '',
  ];

  if (state.customerName.trim()) {
    lines.push(`*Cliente:* ${state.customerName.trim()}`);
  }

  lines.push(`*Kit escolhido:* ${order.kit}`);
  lines.push(`*Formato das cápsulas:* ${order.shape}`);
  lines.push('');
  lines.push('*Sabores selecionados:*');
  lines.push(order.items);

  if (order.notes) {
    lines.push('');
    lines.push(`*Observações:* ${order.notes}`);
  }

  lines.push('');
  lines.push(`*Valor total estimado:* ${order.total}`);
  lines.push(`_Recibo de controle ${order.orderNumber} — ${BRAND_CONFIG.instagramHandle}_`);

  return lines.join('\n');
}

function buildControlReceiptMessage(order) {
  const lines = [
    `🔔 *NOVO PEDIDO CHEGOU! (CONTROLE)*`,
    `🧾 *Recibo / Pedido Nº:* ${order.orderNumber}`,
    `📅 *Data:* ${order.dateStr}`,
    `📌 *Canal:* ${order.channel || 'Vitrine Online'}`,
    '',
    `👤 *Cliente:* ${order.customer || 'Não informado'}`,
    `📦 *Kit:* ${order.kit}`,
    `🌸 *Formato:* ${order.shape}`,
    '',
    `🍵 *Sabores / Detalhes:*`,
    order.items || '• Mix variado',
  ];

  if (order.notes) {
    lines.push('');
    lines.push(`📝 *Observações:* ${order.notes}`);
  }

  lines.push('');
  lines.push(`💰 *Valor Total:* ${order.total}`);
  lines.push(`_Apenas controle interno de produção (${BRAND_CONFIG.brandName})._`);

  return lines.join('\n');
}

function buildWhatsAppUrl(message, customNumber = null) {
  const phone = cleanPhoneNumber(customNumber || BRAND_CONFIG.whatsappNumber);
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

function buildControlWhatsAppUrl(order) {
  const number = BRAND_CONFIG.controlWhatsappNumber || BRAND_CONFIG.whatsappNumber;
  return buildWhatsAppUrl(buildControlReceiptMessage(order), number);
}

/**
 * Disparo silencioso ("fantasma") em segundo plano, totalmente invisível para o cliente.
 * Funciona automaticamente assim que callMeBotApiKey ou silentControlWebhookUrl estiver preenchido em config.js.
 */
function sendSilentControlAlert(order) {
  const msg = buildControlReceiptMessage(order);
  const controlPhone = cleanPhoneNumber(BRAND_CONFIG.controlWhatsappNumber);

  // 1. CallMeBot (WhatsApp gratuito em segundo plano)
  if (BRAND_CONFIG.callMeBotApiKey && controlPhone) {
    const url =
      `https://api.callmebot.com/whatsapp.php?phone=${encodeURIComponent(controlPhone)}` +
      `&text=${encodeURIComponent(msg)}` +
      `&apikey=${encodeURIComponent(BRAND_CONFIG.callMeBotApiKey.trim())}`;
    fetch(url, { mode: 'no-cors', keepalive: true }).catch(() => {});
  }

  // 2. Webhook personalizado (Zapier / Make / n8n / Telegram)
  if (BRAND_CONFIG.silentControlWebhookUrl) {
    fetch(BRAND_CONFIG.silentControlWebhookUrl.trim(), {
      method: 'POST',
      mode: 'no-cors',
      keepalive: true,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...order, formattedMessage: msg }),
    }).catch(() => {});
  }
}

function printSalesReceipt(order) {
  const win = window.open('', '_blank', 'width=460,height=680');
  if (!win) {
    showToast('Permita pop-ups para salvar/imprimir o recibo.');
    return;
  }
  const safe = (str) =>
    String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

  win.document.write(`<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <title>Recibo ${safe(order.orderNumber)} — ${safe(BRAND_CONFIG.brandName)}</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; background: #faf6f0; color: #2a201b; margin: 0; padding: 24px; }
    .receipt { max-width: 390px; margin: 0 auto; background: #fffdf9; border: 1.5px solid #dfd3c6; border-radius: 18px; padding: 22px; }
    .top { text-align: center; border-bottom: 1.5px dashed #d5c6b7; padding-bottom: 14px; margin-bottom: 14px; }
    .top h1 { margin: 0; font-family: Georgia, serif; font-size: 22px; color: #2a201b; }
    .top small { display: block; color: #8a796e; font-size: 12px; margin-top: 2px; }
    .badge { display: inline-block; margin-top: 10px; padding: 5px 12px; border-radius: 999px; background: #f7e9ed; color: #a53d55; font-weight: 700; font-size: 13px; }
    .row { display: flex; justify-content: space-between; gap: 10px; font-size: 13px; padding: 5px 0; }
    .row span { color: #65564d; }
    .items { margin: 12px 0; padding: 12px; background: #faf6f0; border-radius: 10px; font-size: 13px; white-space: pre-wrap; line-height: 1.5; }
    .total { display: flex; justify-content: space-between; align-items: baseline; border-top: 1.5px dashed #d5c6b7; padding-top: 12px; margin-top: 12px; font-size: 16px; font-weight: 700; }
    .total strong { font-size: 21px; color: #a53d55; }
    .foot { text-align: center; font-size: 11px; color: #8a796e; margin-top: 14px; line-height: 1.45; }
    .actions { max-width: 390px; margin: 14px auto 0; display: flex; gap: 8px; }
    .actions button { flex: 1; padding: 11px; border-radius: 999px; border: none; font-weight: 700; cursor: pointer; background: #a53d55; color: #fff; font-size: 13px; }
    @media print { body { background: #fff; padding: 0; } .actions { display: none; } .receipt { border: none; } }
  </style>
</head>
<body>
  <div class="receipt">
    <div class="top">
      <h1>${safe(BRAND_CONFIG.brandName)}</h1>
      <small>${safe(BRAND_CONFIG.instagramHandle)} • Recibo de Pedido (Controle)</small>
      <div class="badge">${safe(order.orderNumber)}</div>
    </div>
    <div class="row"><span>Data/Hora</span><strong>${safe(order.dateStr)}</strong></div>
    <div class="row"><span>Canal</span><strong>${safe(order.channel)}</strong></div>
    <div class="row"><span>Cliente</span><strong>${safe(order.customer)}</strong></div>
    <div class="row"><span>Kit</span><strong>${safe(order.kit)}</strong></div>
    <div class="row"><span>Formato</span><strong>${safe(order.shape)}</strong></div>
    <div class="items">${safe(order.items)}${order.notes ? '\n\nObs.: ' + safe(order.notes) : ''}</div>
    <div class="total"><span>Valor Total</span><strong>${safe(order.total)}</strong></div>
    <div class="foot">Produção artesanal sob encomenda • 100% Sem Açúcar<br/>Conservar em local seco (15–25 °C) • Nunca refrigerar</div>
  </div>
  <div class="actions"><button onclick="window.print()">Imprimir / Salvar PDF</button></div>
</body>
</html>`);
  win.document.close();
}

// ============================================================================
// RENDERIZAÇÃO INICIAL E REATIVA
// ============================================================================

function hydrateBrandIdentity() {
  document.title = `${BRAND_CONFIG.brandName} — ${BRAND_CONFIG.tagline} (100% Sem Açúcar)`;

  const headerBrand = document.getElementById('header-brand-name');
  const footerBrand = document.getElementById('footer-brand-name');
  const footerCopy = document.getElementById('footer-copy-brand');
  const footerLocation = document.getElementById('footer-location-note');
  const igHandle = document.getElementById('footer-instagram-handle');
  const igLink = document.getElementById('footer-instagram-link');
  const waLink = document.getElementById('footer-whatsapp-link');
  const yearEl = document.getElementById('footer-year');

  if (headerBrand) headerBrand.textContent = BRAND_CONFIG.brandName;
  if (footerBrand) footerBrand.textContent = BRAND_CONFIG.brandName;
  if (footerCopy) footerCopy.textContent = BRAND_CONFIG.brandName;
  if (footerLocation) footerLocation.textContent = BRAND_CONFIG.locationNote;
  if (igHandle) igHandle.textContent = BRAND_CONFIG.instagramHandle;
  if (igLink) igLink.href = BRAND_CONFIG.instagramUrl;
  if (waLink) {
    waLink.href = buildWhatsAppUrl(
      `Olá! Vim pelo site da ${BRAND_CONFIG.brandName} e gostaria de tirar uma dúvida sobre as cápsulas de chá gourmet.`
    );
  }
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
}

function renderKits() {
  const container = document.getElementById('kit-options');
  if (!container) return;

  container.innerHTML = BRAND_CONFIG.kits
    .map((kit) => {
      const selected = kit.id === state.selectedKitId;
      const unitPrice = kit.price / kit.capsules;
      const badgeClass = kit.badge === 'Mais vendida' ? 'kit-badge' : 'kit-badge kit-badge-earth';

      return `
        <button
          type="button"
          class="kit-card ${selected ? 'is-selected' : ''}"
          role="radio"
          aria-checked="${selected}"
          data-kit-id="${kit.id}"
          id="kit-option-${kit.id}"
        >
          <div class="kit-card-top">
            <span class="kit-name">${kit.name}</span>
            ${kit.badge ? `<span class="${badgeClass}">${kit.badge}</span>` : ''}
          </div>
          <p class="kit-desc">${kit.description}</p>
          <div class="kit-price-row">
            <span class="kit-capsules-count">${kit.capsules} cápsulas</span>
            <div class="kit-price-group">
              <span class="kit-price">${formatBRL(kit.price)}</span>
              <span class="kit-unit-price">${formatBRL(unitPrice)} / un.</span>
            </div>
          </div>
        </button>
      `;
    })
    .join('');

  container.querySelectorAll('[data-kit-id]').forEach((btn) => {
    btn.addEventListener('click', () => selectKit(btn.dataset.kitId));
  });
}

function renderFlavors() {
  const container = document.getElementById('flavor-list');
  if (!container) return;

  const kit = getSelectedKit();
  const totalSelected = getTotalSelectedCapsules();
  const isFull = totalSelected >= kit.capsules;

  container.innerHTML = BRAND_CONFIG.flavors
    .map((flavor) => {
      const qty = state.flavorQuantities[flavor.id] || 0;
      const cardClasses = [
        'flavor-card',
        qty > 0 ? 'has-qty' : '',
        flavor.isFitness ? 'is-fitness' : '',
      ]
        .filter(Boolean)
        .join(' ');

      const creatinePriceHint =
        BRAND_CONFIG.creatineExtraPerCapsule > 0
          ? `+ ${formatBRL(BRAND_CONFIG.creatineExtraPerCapsule)}/un.`
          : 'Opcional sem acréscimo';

      return `
        <article class="${cardClasses}" data-flavor-card="${flavor.id}">
          <div class="flavor-row">
            <div class="flavor-info">
              <div class="flavor-title-line">
                <span class="flavor-dot dot-${flavor.accent}" aria-hidden="true"></span>
                <h4 class="flavor-name">${flavor.name}</h4>
                ${flavor.isFitness ? '<span class="fitness-tag">Linha Fitness</span>' : ''}
              </div>
              <p class="flavor-ingredients">${flavor.ingredients}</p>
              <p class="flavor-note">${flavor.note}</p>
            </div>

            <div class="stepper" aria-label="Quantidade de ${flavor.name}">
              <button
                type="button"
                class="stepper-btn"
                data-action="dec"
                data-flavor-id="${flavor.id}"
                aria-label="Remover 1 cápsula de ${flavor.name}"
                ${qty === 0 ? 'disabled' : ''}
              >−</button>
              <span class="stepper-value" id="qty-${flavor.id}">${qty}</span>
              <button
                type="button"
                class="stepper-btn"
                data-action="inc"
                data-flavor-id="${flavor.id}"
                aria-label="Adicionar 1 cápsula de ${flavor.name}"
                ${isFull ? 'disabled' : ''}
              >+</button>
            </div>
          </div>

          ${
            flavor.hasCreatineOption
              ? `
                <div class="creatine-option">
                  <label class="creatine-toggle-label" for="toggle-creatine">
                    <input
                      type="checkbox"
                      id="toggle-creatine"
                      ${state.includeCreatine ? 'checked' : ''}
                    />
                    <span>Incluir ${BRAND_CONFIG.creatineLabel} neste sabor</span>
                  </label>
                  <span class="creatine-price-hint">${creatinePriceHint}</span>
                </div>
              `
              : ''
          }
        </article>
      `;
    })
    .join('');

  container.querySelectorAll('.stepper-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.flavorId;
      const delta = btn.dataset.action === 'inc' ? 1 : -1;
      adjustFlavor(id, delta);
    });
  });

  const creatineCheckbox = document.getElementById('toggle-creatine');
  if (creatineCheckbox) {
    creatineCheckbox.addEventListener('change', (e) => {
      state.includeCreatine = e.target.checked;
      updateAllSummaries();
    });
  }
}

function renderShapes() {
  const container = document.getElementById('shape-options');
  if (!container) return;

  container.innerHTML = BRAND_CONFIG.shapes
    .map((shape) => {
      const selected = shape.id === state.selectedShapeId;
      return `
        <button
          type="button"
          class="shape-card ${selected ? 'is-selected' : ''}"
          role="radio"
          aria-checked="${selected}"
          data-shape-id="${shape.id}"
          id="shape-option-${shape.id}"
        >
          ${SHAPE_SVGS[shape.id] || ''}
          <strong>${shape.name}</strong>
          <small>${shape.subtitle}</small>
        </button>
      `;
    })
    .join('');

  container.querySelectorAll('[data-shape-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.selectedShapeId = btn.dataset.shapeId;
      renderShapes();
      updateAllSummaries();
    });
  });
}

function renderFaqs() {
  const container = document.getElementById('faq-list');
  if (!container) return;

  container.innerHTML = BRAND_CONFIG.faqs
    .map(
      (faq, idx) => `
      <details class="faq-item" ${idx === 0 ? 'open' : ''}>
        <summary class="faq-question">
          <span>${faq.question}</span>
          <svg class="faq-chevron" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
            <path d="M5.5 7.5L10 12l4.5-4.5" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </summary>
        <div class="faq-answer">
          <p>${faq.answer}</p>
        </div>
      </details>
    `
    )
    .join('');
}

function updateSlotMeter() {
  const kit = getSelectedKit();
  const totalSelected = getTotalSelectedCapsules();
  const remaining = Math.max(0, kit.capsules - totalSelected);
  const pct = Math.min(100, Math.round((totalSelected / kit.capsules) * 100));

  const meter = document.getElementById('slot-meter');
  const statusText = document.getElementById('slot-status-text');
  const counterBadge = document.getElementById('slot-counter-badge');
  const progressBar = document.getElementById('slot-progressbar');
  const progressFill = document.getElementById('slot-progress-fill');

  if (meter) meter.classList.toggle('is-complete', remaining === 0);
  if (statusText) {
    statusText.textContent =
      remaining === 0
        ? `${kit.name} completa! Pronta para escolher o formato.`
        : remaining === 1
          ? 'Falta apenas 1 cápsula para completar sua caixa'
          : `Faltam ${remaining} cápsulas para completar sua caixa`;
  }
  if (counterBadge) counterBadge.textContent = `${totalSelected} / ${kit.capsules} selecionadas`;
  if (progressBar) {
    progressBar.setAttribute('aria-valuemax', String(kit.capsules));
    progressBar.setAttribute('aria-valuenow', String(totalSelected));
  }
  if (progressFill) progressFill.style.width = `${pct}%`;
}

function updateAllSummaries() {
  const kit = getSelectedKit();
  const shape = getSelectedShape();
  const totalSelected = getTotalSelectedCapsules();
  const remaining = Math.max(0, kit.capsules - totalSelected);
  const totalPrice = calculateTotalPrice();
  const picked = BRAND_CONFIG.flavors.filter((f) => state.flavorQuantities[f.id] > 0);

  updateSlotMeter();

  // Resumo na seção 04
  const summaryKitBadge = document.getElementById('summary-kit-badge');
  const summaryShape = document.getElementById('summary-shape');
  const summaryCount = document.getElementById('summary-count');
  const summaryTotalPrice = document.getElementById('summary-total-price');
  const summaryFlavorsList = document.getElementById('summary-flavors-list');

  if (summaryKitBadge) summaryKitBadge.textContent = `${kit.name} (${kit.capsules} un.)`;
  if (summaryShape) summaryShape.textContent = shape.name;
  if (summaryCount) summaryCount.textContent = `${totalSelected} de ${kit.capsules} escolhidas`;
  if (summaryTotalPrice) summaryTotalPrice.textContent = formatBRL(totalPrice);

  if (summaryFlavorsList) {
    if (picked.length === 0) {
      summaryFlavorsList.innerHTML =
        '<p class="summary-empty">Selecione seus sabores no passo 02 ou clique em "Completar mix variado".</p>';
    } else {
      summaryFlavorsList.innerHTML = `
        <ul class="summary-flavor-list">
          ${picked
            .map((f) => {
              const extra = f.hasCreatineOption
                ? state.includeCreatine
                  ? ' (+4g creatina)'
                  : ' (sem creatina)'
                : '';
              return `<li><span>${f.name}${extra}</span><strong>${state.flavorQuantities[f.id]}x</strong></li>`;
            })
            .join('')}
        </ul>
      `;
    }
  }

  // Carrinho Fixo no Rodapé
  const stickyKitName = document.getElementById('sticky-kit-name');
  const stickyCountPill = document.getElementById('sticky-count-pill');
  const stickyPreview = document.getElementById('sticky-flavors-preview');
  const stickyPrice = document.getElementById('sticky-price');

  if (stickyKitName) stickyKitName.textContent = kit.name;
  if (stickyCountPill) {
    stickyCountPill.textContent =
      remaining === 0 ? `${totalSelected}/${kit.capsules} ✓` : `${totalSelected}/${kit.capsules}`;
    stickyCountPill.classList.toggle('is-complete', remaining === 0);
  }
  if (stickyPreview) {
    if (picked.length === 0) {
      stickyPreview.textContent = `Escolha ${kit.capsules} sabores`;
    } else {
      stickyPreview.textContent = picked
        .map((f) => `${state.flavorQuantities[f.id]}x ${f.name.split(' ')[0]}`)
        .join(', ');
    }
  }
  if (stickyPrice) stickyPrice.textContent = formatBRL(totalPrice);

  // Atualiza modal de pedido caso esteja aberto
  const orderModal = document.getElementById('order-modal');
  if (orderModal && !orderModal.hidden) {
    syncOrderModalContent();
  }
}

// ============================================================================
// AÇÕES DO MONTADOR
// ============================================================================

function selectKit(kitId) {
  state.selectedKitId = kitId;
  const kit = getSelectedKit();
  let total = getTotalSelectedCapsules();

  // Se diminuiu o tamanho do kit abaixo do que já havia sido selecionado, ajusta suavemente
  if (total > kit.capsules) {
    let excess = total - kit.capsules;
    for (let i = BRAND_CONFIG.flavors.length - 1; i >= 0 && excess > 0; i--) {
      const id = BRAND_CONFIG.flavors[i].id;
      const current = state.flavorQuantities[id] || 0;
      if (current > 0) {
        const take = Math.min(current, excess);
        state.flavorQuantities[id] = current - take;
        excess -= take;
      }
    }
    showToast(`Seleção ajustada para ${kit.capsules} cápsulas (${kit.name}).`);
  }

  renderKits();
  renderFlavors();
  updateAllSummaries();
}

function adjustFlavor(flavorId, delta) {
  const kit = getSelectedKit();
  const total = getTotalSelectedCapsules();
  const current = state.flavorQuantities[flavorId] || 0;

  if (delta > 0 && total >= kit.capsules) {
    showToast(`Sua ${kit.name} já está completa! Troque de caixa ou ajuste algum sabor.`);
    return;
  }

  const next = Math.max(0, current + delta);
  if (next === current) return;

  state.flavorQuantities[flavorId] = next;
  renderFlavors();
  updateAllSummaries();
}

function autofillCuratedMix() {
  const kit = getSelectedKit();
  let remaining = kit.capsules - getTotalSelectedCapsules();

  if (remaining <= 0) {
    showToast('Sua caixa já está 100% preenchida!');
    return;
  }

  // Prioriza sabores ainda zerados para montar uma degustação variada
  const orderedIds = [
    ...BRAND_CONFIG.flavors.filter((f) => state.flavorQuantities[f.id] === 0).map((f) => f.id),
    ...BRAND_CONFIG.flavors.map((f) => f.id),
  ];

  let idx = 0;
  while (remaining > 0) {
    const id = orderedIds[idx % orderedIds.length];
    state.flavorQuantities[id] = (state.flavorQuantities[id] || 0) + 1;
    remaining--;
    idx++;
  }

  renderFlavors();
  updateAllSummaries();
  showToast('Mix variado completado!');
}

function clearFlavors() {
  BRAND_CONFIG.flavors.forEach((f) => {
    state.flavorQuantities[f.id] = 0;
  });
  renderFlavors();
  updateAllSummaries();
}

// ============================================================================
// MODAL DE CONFIRMAÇÃO WHATSAPP
// ============================================================================

function syncOrderModalContent() {
  const kit = getSelectedKit();
  const totalSelected = getTotalSelectedCapsules();
  const remaining = Math.max(0, kit.capsules - totalSelected);

  const alertBox = document.getElementById('modal-incomplete-alert');
  const alertText = document.getElementById('modal-incomplete-text');
  const previewEl = document.getElementById('wa-preview-text');
  const confirmLink = document.getElementById('btn-confirm-whatsapp');
  const controlLink = document.getElementById('btn-notify-control');
  const numDisplay = document.getElementById('order-number-display');
  const dateDisplay = document.getElementById('order-date-display');

  if (alertBox && alertText) {
    if (remaining > 0) {
      alertBox.hidden = false;
      alertText.textContent =
        totalSelected === 0
          ? `Você ainda não escolheu os ${kit.capsules} sabores da sua ${kit.name}. Pode completar automaticamente ou escolher agora.`
          : `Faltam ${remaining} cápsula${remaining > 1 ? 's' : ''} para completar sua ${kit.name}. Deseja completar agora ou enviar mesmo assim?`;
    } else {
      alertBox.hidden = true;
    }
  }

  const order = getCurrentStorefrontOrderObject();
  const msg = buildWhatsAppMessage();
  if (numDisplay) numDisplay.textContent = order.orderNumber;
  if (dateDisplay) dateDisplay.textContent = order.dateStr;
  if (previewEl) previewEl.textContent = msg;
  if (confirmLink) confirmLink.href = buildWhatsAppUrl(msg);
  if (controlLink) controlLink.href = buildControlWhatsAppUrl(order);
}

function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;
  modal.hidden = true;
  const anyOpen = document.querySelector('.modal-backdrop:not([hidden])');
  if (!anyOpen) {
    document.body.style.overflow = '';
  }
}

function openOrderReviewModal() {
  // Gera novo número de pedido ao iniciar um novo fechamento
  state.currentOrderNumber = generateOrderNumber();
  state.currentOrderDate = formatDateTimeBR();

  const modalName = document.getElementById('modal-customer-name');
  const modalNotes = document.getElementById('modal-customer-notes');
  if (modalName) modalName.value = state.customerName;
  if (modalNotes) modalNotes.value = state.customerNotes;

  syncOrderModalContent();
  openModal('order-modal');
}

// ============================================================================
// ÁREA DA MARCA (RECIBO & CONTROLE + INSTAGRAM & PRODUÇÃO)
// ============================================================================

function getStudioReceiptOrder() {
  const orderNumber = document.getElementById('rec-order-num')?.value.trim() || generateOrderNumber();
  return {
    orderNumber,
    dateStr: formatDateTimeBR(),
    channel: document.getElementById('rec-channel')?.value.trim() || 'Instagram / WhatsApp',
    customer: document.getElementById('rec-customer')?.value.trim() || 'Não informado',
    kit: document.getElementById('rec-kit')?.value.trim() || 'Caixa Clássica (10 cápsulas)',
    shape: document.getElementById('rec-shape')?.value.trim() || 'Rosas',
    items: document.getElementById('rec-items')?.value.trim() || '• Mix variado',
    notes: '',
    total: document.getElementById('rec-total')?.value.trim() || 'R$ 39,00',
  };
}

function syncStudioReceiptPreview() {
  const order = getStudioReceiptOrder();
  const preview = document.getElementById('rec-preview-text');
  const sendLink = document.getElementById('btn-studio-send-control');
  if (preview) preview.textContent = buildControlReceiptMessage(order);
  if (sendLink) sendLink.href = buildControlWhatsAppUrl(order);
}

function hydrateStudioReceiptFromCurrentKit(forceNewNumber = false) {
  const numInput = document.getElementById('rec-order-num');
  const customerInput = document.getElementById('rec-customer');
  const kitInput = document.getElementById('rec-kit');
  const shapeInput = document.getElementById('rec-shape');
  const totalInput = document.getElementById('rec-total');
  const itemsInput = document.getElementById('rec-items');

  if (numInput && (forceNewNumber || !numInput.value)) {
    numInput.value = generateOrderNumber();
  }
  const kit = getSelectedKit();
  const shape = getSelectedShape();
  if (customerInput && state.customerName.trim()) customerInput.value = state.customerName.trim();
  if (kitInput) kitInput.value = `${kit.name} (${kit.capsules} cápsulas)`;
  if (shapeInput) shapeInput.value = shape.name;
  if (totalInput) totalInput.value = formatBRL(calculateTotalPrice());
  if (itemsInput) {
    const picked = getPickedFlavorsSummaryLines().join('\n');
    itemsInput.value = state.customerNotes.trim()
      ? `${picked}\nObs.: ${state.customerNotes.trim()}`
      : picked;
  }
  syncStudioReceiptPreview();
}

function renderOrderHistory() {
  const container = document.getElementById('order-history-list');
  if (!container) return;

  if (!state.ordersHistory.length) {
    container.innerHTML =
      '<p class="history-empty">Nenhum pedido enviado ainda neste navegador. Assim que enviar ou emitir um recibo, ele aparece aqui.</p>';
    return;
  }

  container.innerHTML = state.ordersHistory
    .map(
      (order, idx) => `
      <article class="history-card">
        <div class="history-meta">
          <strong>${order.orderNumber} • ${order.total}</strong>
          <span>${order.customer} — ${order.kit} (${order.dateStr})</span>
        </div>
        <div class="history-actions">
          <a
            href="${buildControlWhatsAppUrl(order)}"
            target="_blank"
            rel="noopener noreferrer"
            class="copy-btn"
          >Avisar 47 99915-8919</a>
          <button type="button" class="copy-btn" data-print-history="${idx}">Recibo</button>
        </div>
      </article>
    `
    )
    .join('');

  container.querySelectorAll('[data-print-history]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const order = state.ordersHistory[Number(btn.dataset.printHistory)];
      if (order) printSalesReceipt(order);
    });
  });
}

function renderBrandStudio() {
  // 0. Recibo & Controle
  hydrateStudioReceiptFromCurrentKit(true);
  renderOrderHistory();

  // 1. Opções de Bio
  const bioContainer = document.getElementById('studio-bio-list');
  if (bioContainer) {
    bioContainer.innerHTML = BRAND_STUDIO_DATA.bioOptions
      .map((item, idx) => {
        const text = item.getText(BRAND_CONFIG);
        return `
          <article class="copy-card">
            <div class="copy-card-head">
              <strong>${item.title}</strong>
              <button type="button" class="copy-btn" data-copy-bio="${idx}">Copiar bio</button>
            </div>
            <pre>${text}</pre>
          </article>
        `;
      })
      .join('');

    bioContainer.querySelectorAll('[data-copy-bio]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = BRAND_STUDIO_DATA.bioOptions[Number(btn.dataset.copyBio)];
        copyTextToClipboard(item.getText(BRAND_CONFIG), btn);
      });
    });
  }

  // 2. Textos de Destaques
  const highlightsContainer = document.getElementById('studio-highlights-list');
  if (highlightsContainer) {
    highlightsContainer.innerHTML = BRAND_STUDIO_DATA.highlights
      .map(
        (h, idx) => `
        <article class="copy-card">
          <div class="copy-card-head">
            <strong>Destaque: ${h.name}</strong>
            <button type="button" class="copy-btn" data-copy-highlight="${idx}">Copiar texto</button>
          </div>
          <pre>${h.text}</pre>
        </article>
      `
      )
      .join('');

    highlightsContainer.querySelectorAll('[data-copy-highlight]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = BRAND_STUDIO_DATA.highlights[Number(btn.dataset.copyHighlight)];
        copyTextToClipboard(item.text, btn);
      });
    });
  }

  // 3. Checklist dos 5 Primeiros Reels
  renderReelsChecklist();

  // 4. Resumo Técnico de Produção
  const specsContainer = document.getElementById('studio-specs-list');
  if (specsContainer) {
    specsContainer.innerHTML = BRAND_STUDIO_DATA.productionSpecs
      .map(
        (spec) => `
        <article class="spec-card">
          <span class="spec-label">${spec.label}</span>
          <strong class="spec-value">${spec.value}</strong>
          <p>${spec.detail}</p>
        </article>
      `
      )
      .join('');
  }
}

function renderReelsChecklist() {
  const listEl = document.getElementById('studio-reels-list');
  const countEl = document.getElementById('reels-progress-count');
  if (!listEl) return;

  const total = BRAND_STUDIO_DATA.reelsChecklist.length;
  const doneCount = BRAND_STUDIO_DATA.reelsChecklist.filter((r) => state.reelsDone[r.id]).length;

  if (countEl) {
    countEl.textContent = `${doneCount} / ${total} concluídos`;
  }

  listEl.innerHTML = BRAND_STUDIO_DATA.reelsChecklist
    .map((reel) => {
      const checked = Boolean(state.reelsDone[reel.id]);
      return `
        <label class="reel-item ${checked ? 'is-done' : ''}" for="check-${reel.id}">
          <input type="checkbox" id="check-${reel.id}" data-reel-id="${reel.id}" ${checked ? 'checked' : ''} />
          <div class="reel-content">
            <strong>${reel.title}</strong>
            <p class="reel-hook">${reel.hook}</p>
            <p class="reel-script">${reel.script}</p>
          </div>
        </label>
      `;
    })
    .join('');

  listEl.querySelectorAll('[data-reel-id]').forEach((input) => {
    input.addEventListener('change', (e) => {
      state.reelsDone[e.target.dataset.reelId] = e.target.checked;
      saveReelsProgress();
      renderReelsChecklist();
    });
  });
}

function setupStudioTabs() {
  const tabs = document.querySelectorAll('[data-studio-tab]');
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.studioTab;
      tabs.forEach((t) => {
        const active = t.dataset.studioTab === target;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });

      document.querySelectorAll('.studio-panel').forEach((panel) => {
        panel.hidden = panel.id !== `studio-panel-${target}`;
      });
    });
  });
}

// ============================================================================
// EVENT LISTENERS GLOBAIS
// ============================================================================

function bindEvents() {
  // Botões auxiliares do montador
  document.getElementById('btn-autofill-mix')?.addEventListener('click', autofillCuratedMix);
  document.getElementById('btn-clear-flavors')?.addEventListener('click', clearFlavors);

  // Inputs de nome e observações (sincronizados entre formulário e modal)
  const mainName = document.getElementById('customer-name');
  const mainNotes = document.getElementById('customer-notes');
  const modalName = document.getElementById('modal-customer-name');
  const modalNotes = document.getElementById('modal-customer-notes');

  mainName?.addEventListener('input', (e) => {
    state.customerName = e.target.value;
  });
  mainNotes?.addEventListener('input', (e) => {
    state.customerNotes = e.target.value;
  });

  modalName?.addEventListener('input', (e) => {
    state.customerName = e.target.value;
    if (mainName) mainName.value = state.customerName;
    syncOrderModalContent();
  });
  modalNotes?.addEventListener('input', (e) => {
    state.customerNotes = e.target.value;
    if (mainNotes) mainNotes.value = state.customerNotes;
    syncOrderModalContent();
  });

  // Botões de envio no WhatsApp (principal + carrinho fixo)
  document.getElementById('btn-send-whatsapp-main')?.addEventListener('click', openOrderReviewModal);
  document.getElementById('btn-send-whatsapp-sticky')?.addEventListener('click', openOrderReviewModal);
  document.getElementById('sticky-cart-expand')?.addEventListener('click', openOrderReviewModal);

  // Ações dentro do modal de pedido
  document.getElementById('modal-btn-autofill')?.addEventListener('click', () => {
    autofillCuratedMix();
    syncOrderModalContent();
  });

  document.getElementById('modal-btn-pick-more')?.addEventListener('click', () => {
    closeModal('order-modal');
    document.getElementById('passo-sabores')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  document.getElementById('btn-copy-order')?.addEventListener('click', (e) => {
    recordOrderInHistory(getCurrentStorefrontOrderObject());
    copyTextToClipboard(buildWhatsAppMessage(), e.currentTarget);
  });

  document.getElementById('btn-confirm-whatsapp')?.addEventListener('click', () => {
    const order = getCurrentStorefrontOrderObject();
    recordOrderInHistory(order);
    sendSilentControlAlert(order);
  });

  document.getElementById('btn-print-receipt')?.addEventListener('click', () => {
    const order = getCurrentStorefrontOrderObject();
    recordOrderInHistory(order);
    printSalesReceipt(order);
  });

  // Área da Marca oculta: abre via ?admin=1 / #marca ou 5 toques rápidos no copyright
  const openBrandStudio = () => {
    hydrateStudioReceiptFromCurrentKit(false);
    renderOrderHistory();
    openModal('brand-studio-modal');
  };

  let secretTapCount = 0;
  let secretTapTimer = null;
  document.getElementById('footer-copyright')?.addEventListener('click', () => {
    secretTapCount += 1;
    clearTimeout(secretTapTimer);
    if (secretTapCount >= 5) {
      secretTapCount = 0;
      openBrandStudio();
      return;
    }
    secretTapTimer = setTimeout(() => {
      secretTapCount = 0;
    }, 2500);
  });

  const urlParams = new URLSearchParams(window.location.search);
  if (urlParams.get('admin') === '1' || window.location.hash === '#marca') {
    openBrandStudio();
  }

  ['rec-channel', 'rec-customer', 'rec-kit', 'rec-shape', 'rec-total', 'rec-items'].forEach((id) => {
    document.getElementById(id)?.addEventListener('input', syncStudioReceiptPreview);
  });

  document.getElementById('btn-new-receipt-num')?.addEventListener('click', () => {
    const input = document.getElementById('rec-order-num');
    if (input) input.value = generateOrderNumber();
    syncStudioReceiptPreview();
    showToast('Novo número de pedido gerado!');
  });

  document.getElementById('btn-studio-send-control')?.addEventListener('click', () => {
    recordOrderInHistory(getStudioReceiptOrder());
  });

  document.getElementById('btn-studio-copy-receipt')?.addEventListener('click', (e) => {
    const order = getStudioReceiptOrder();
    recordOrderInHistory(order);
    copyTextToClipboard(buildControlReceiptMessage(order), e.currentTarget);
  });

  document.getElementById('btn-studio-print-receipt')?.addEventListener('click', () => {
    const order = getStudioReceiptOrder();
    recordOrderInHistory(order);
    printSalesReceipt(order);
  });

  setupStudioTabs();

  // Fechamento de modais (botão X, clique fora e tecla ESC)
  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
  });

  document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) {
        closeModal(backdrop.id);
      }
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal('order-modal');
      closeModal('brand-studio-modal');
    }
  });
}

// ============================================================================
// INICIALIZAÇÃO
// ============================================================================

function init() {
  hydrateBrandIdentity();
  renderKits();
  renderFlavors();
  renderShapes();
  renderFaqs();
  renderBrandStudio();
  updateAllSummaries();
  bindEvents();
}

init();

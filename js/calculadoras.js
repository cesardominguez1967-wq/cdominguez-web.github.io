/* ============================================================
   C. DOMÍNGUEZ — Calculadoras de proyecto
   Entregan estimaciones de cantidad/dimensiones, nunca precios.
   ============================================================ */

// Constantes editables
const ANCHO_UTIL = { zinc: 0.83, teja: 1.00, policarbonato: 1.05 };

/* ---------- Helpers ---------- */
function fmt(n, dec = 2) {
  return Number(n).toLocaleString('es-PA', { minimumFractionDigits: dec, maximumFractionDigits: dec });
}

function renderItems(containerId, items) {
  const el = document.getElementById(containerId);
  el.innerHTML = items.map(i =>
    `<div class="result-item">
       <span class="result-item-label">${i.label}</span>
       <span class="result-item-value">${i.value}</span>
     </div>`
  ).join('');
}

function showResult(panelId) {
  const el = document.getElementById(panelId);
  el.hidden = false;
  el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function getNum(id) {
  const v = parseFloat(document.getElementById(id).value);
  return isNaN(v) ? null : v;
}

function validate(fields) {
  for (const [id, label] of fields) {
    const v = getNum(id);
    if (v === null || v <= 0) {
      alert(`Por favor ingresa un valor válido para: ${label}`);
      document.getElementById(id).focus();
      return false;
    }
  }
  return true;
}

/* ---------- Calcular ir al formulario ---------- */
function irAFormulario(servicio, estimado) {
  const sel = document.getElementById('servicio');
  if (sel) sel.value = servicio;

  const hidden = document.getElementById('estimado_calculadora');
  if (hidden) hidden.value = estimado.replace(/\n/g, ' | ');

  const detalle = document.getElementById('detalle');
  if (detalle && detalle.value.trim() === '') {
    detalle.value = `Estimado calculado:\n${estimado}`;
  }

  const section = document.getElementById('contacto');
  if (section) section.scrollIntoView({ behavior: 'smooth' });
}

/* ============================================================
   A — CALCULADORA DE TECHOS
   ============================================================ */
function calcTechos() {
  if (!validate([
    ['techo-largo', 'Largo'],
    ['techo-ancho', 'Ancho']
  ])) return;

  const largo      = getNum('techo-largo');
  const ancho      = getNum('techo-ancho');
  const tipo       = document.getElementById('techo-tipo').value;
  const lamina     = parseFloat(document.getElementById('techo-lamina').value);
  const desperdicio = getNum('techo-desperdicio') ?? 10;

  const anchoUtil   = ANCHO_UTIL[tipo];
  const area        = largo * ancho;
  const areaAdj     = area * (1 + desperdicio / 100);
  const laminas     = Math.ceil(areaAdj / (anchoUtil * lamina));
  const cumbrera    = largo;

  const tipoLabel = { zinc: 'Zinc', teja: 'Teja', policarbonato: 'Policarbonato' }[tipo];

  renderItems('result-techos-items', [
    { label: 'Área total',              value: `${fmt(area)} m²` },
    { label: 'Área ajustada (con desperdicio)', value: `${fmt(areaAdj)} m²` },
    { label: `Láminas ${tipoLabel} estimadas`, value: `${laminas} unidades` },
    { label: 'Largo de lámina',         value: `${lamina} m` },
    { label: 'Cumbrera / caballete estimado', value: `${fmt(cumbrera, 1)} m` },
  ]);

  showResult('result-techos');
}

/* ============================================================
   B — ESTIMADOR CERCAS, REJAS Y PORTONES
   ============================================================ */
function calcCercas() {
  if (!validate([
    ['cerca-metros', 'Metros lineales'],
    ['cerca-altura', 'Altura']
  ])) return;

  const metros = getNum('cerca-metros');
  const altura = getNum('cerca-altura');
  const tipo   = document.getElementById('cerca-tipo').value;
  const sep    = getNum('cerca-sep') ?? 0.12;

  const area   = metros * altura;
  const tubos  = Math.ceil(metros / sep);

  renderItems('result-cercas-items', [
    { label: 'Tipo',                   value: tipo },
    { label: 'Área total',             value: `${fmt(area)} m²` },
    { label: 'Metros lineales',        value: `${fmt(metros, 1)} m` },
    { label: 'Altura',                 value: `${fmt(altura, 1)} m` },
    { label: 'Tubos verticales estimados', value: `${tubos} unidades` },
    { label: 'Separación entre tubos', value: `${fmt(sep, 2)} m` },
  ]);

  showResult('result-cercas');
}

/* ============================================================
   C — CALCULADORA ESTRUCTURA / GALPÓN
   ============================================================ */
function calcGalpon() {
  if (!validate([
    ['galpon-largo', 'Largo'],
    ['galpon-ancho', 'Ancho']
  ])) return;

  const largo = getNum('galpon-largo');
  const ancho = getNum('galpon-ancho');

  const area       = largo * ancho;
  const perimetro  = 2 * (largo + ancho);

  renderItems('result-galpon-items', [
    { label: 'Área techada',  value: `${fmt(area)} m²` },
    { label: 'Perímetro',     value: `${fmt(perimetro, 1)} m` },
    { label: 'Largo',         value: `${fmt(largo, 1)} m` },
    { label: 'Ancho',         value: `${fmt(ancho, 1)} m` },
  ]);

  showResult('result-galpon');
}

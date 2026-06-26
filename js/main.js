/* ============================================================
   C. DOMÍNGUEZ — main.js
   Navegación, hero bg, galería, lightbox, animaciones, formulario
   ============================================================ */

/* ===== APPS SCRIPT URL — REEMPLAZA ESTE VALOR =====
   Pega aquí la URL de tu Google Apps Script Web App.
   Ejemplo: https://script.google.com/macros/s/AKfyc.../exec  */
const APPS_SCRIPT_URL = '[APPS_SCRIPT_URL]';

/* ============================================================
   HEADER — compactar al scroll
   ============================================================ */
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

/* ============================================================
   MENÚ HAMBURGUESA
   ============================================================ */
const menuToggle = document.getElementById('menu-toggle');
const mainNav    = document.getElementById('main-nav');

menuToggle.addEventListener('click', () => {
  const open = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});

// Cerrar menú al hacer clic en un enlace
mainNav.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

/* ============================================================
   HERO — fondo con foto de mayor impacto
   ============================================================ */
const heroBg = document.getElementById('hero-bg');
const HERO_IMAGE = 'Fotos/Proyecto%201-Reemplazo%2C%20soldadura%2C%20reparacion%20e%20impermiabilizacion%20de%20techo%20industrial/Paso-3.jpg';

const heroImg = new Image();
heroImg.onload = () => {
  heroBg.style.backgroundImage = `url('${HERO_IMAGE}')`;
  heroBg.classList.add('loaded');
};
heroImg.onerror = () => {
  // Fallback al tejado si falla
  heroBg.style.backgroundImage = "url('tejado.jpeg')";
  heroBg.classList.add('loaded');
};
heroImg.src = HERO_IMAGE;

/* ============================================================
   GALERÍA — datos de fotos organizadas por categoría
   ============================================================ */
const PHOTOS = [
  // --- TECHOS ---
  {
    src: 'Fotos/Proyecto%201-Reemplazo%2C%20soldadura%2C%20reparacion%20e%20impermiabilizacion%20de%20techo%20industrial/paso-1.jpg',
    alt: 'Proyecto de reemplazo y reparación de techo industrial — paso 1',
    label: 'Techo industrial',
    cat: 'techos'
  },
  {
    src: 'Fotos/Proyecto%201-Reemplazo%2C%20soldadura%2C%20reparacion%20e%20impermiabilizacion%20de%20techo%20industrial/Paso-4.jpg',
    alt: 'Reemplazo de techo industrial — paso 4',
    label: 'Techo industrial',
    cat: 'techos'
  },
  {
    src: 'Fotos/Proyecto%202-Restauracion%20e%20imperbialización%20de%20techo_Provincias%20centrales/Paso%201.jpg',
    alt: 'Restauración e impermeabilización de techo — provincias centrales',
    label: 'Restauración de techo',
    cat: 'techos'
  },
  {
    src: 'Fotos/Proyecto%204-Instalacion%20de%20techo%20laminado/Paso%201.jpg',
    alt: 'Instalación de techo laminado — paso 1',
    label: 'Techo laminado',
    cat: 'techos'
  },
  {
    src: 'Fotos/Proyecto%204-Instalacion%20de%20techo%20laminado/Paso%202.jpg',
    alt: 'Instalación de techo laminado — paso 2',
    label: 'Techo laminado',
    cat: 'techos'
  },
  {
    src: 'Fotos/Proyecto%205-Reparacion%20y%20Impermiabilización/IMG-20260514-WA0005.jpg',
    alt: 'Reparación e impermeabilización de techo',
    label: 'Reparación de techo',
    cat: 'techos'
  },
  {
    src: 'Fotos/Proyecto%206-Reparacion%20y%20reemplazo%20de%20laminas%20de%20techos/Paso-1.jpg',
    alt: 'Reparación y reemplazo de láminas de techo — paso 1',
    label: 'Reemplazo de láminas',
    cat: 'techos'
  },
  {
    src: 'Fotos/proyecto%207-restauracion%20limpieza%20e%20impermiabilizacion%20de%20techo%20comercial/Paso-1.jpg',
    alt: 'Restauración de techo comercial — paso 1',
    label: 'Techo comercial',
    cat: 'techos'
  },
  {
    src: 'Fotos/Proyecto%208-Limpieza%20y%20pintura%20de%20techo%20de%20concreto-local%20comercial%20Panamá/Paso%201.jpg',
    alt: 'Limpieza y pintura de techo de concreto — local comercial',
    label: 'Pintura de techo',
    cat: 'techos'
  },
  {
    src: 'Fotos/Proyecto%209-Limpieza%2C%20pintura%20e%20impermiabilizacion%20de%20techo%20residencial/paso%201.jpg',
    alt: 'Limpieza, pintura e impermeabilización de techo residencial',
    label: 'Techo residencial',
    cat: 'techos'
  },
  {
    src: 'Fotos/Proyecto%2010-Reparacion%2C%20limpieza%2C%20pintura%20e%20impermiabilizacion%20detecho/Paso%201.jpg',
    alt: 'Reparación, limpieza, pintura e impermeabilización de techo',
    label: 'Mantenimiento de techo',
    cat: 'techos'
  },
  {
    src: 'tejado.jpeg',
    alt: 'Trabajo de techo',
    label: 'Techos',
    cat: 'techos'
  },

  // --- HERRERÍA Y SOLDADURA ---
  {
    src: 'Fotos/Proyecto%2011-trabajos%20variados%20de%20soldadura%20y%20herreria/Herreria%20de%20verjas%201.jpg',
    alt: 'Herrería de verjas — trabajo 1',
    label: 'Herrería de verjas',
    cat: 'herreria'
  },
  {
    src: 'Fotos/Proyecto%2011-trabajos%20variados%20de%20soldadura%20y%20herreria/Herreria%20de%20verjas%202.jpg',
    alt: 'Herrería de verjas — trabajo 2',
    label: 'Herrería de verjas',
    cat: 'herreria'
  },
  {
    src: 'Fotos/Proyecto%2011-trabajos%20variados%20de%20soldadura%20y%20herreria/Terraza%201%20de%20cero-1.jpg',
    alt: 'Terraza metálica construida desde cero',
    label: 'Terraza metálica',
    cat: 'herreria'
  },
  {
    src: 'Fotos/Proyecto%2011-trabajos%20variados%20de%20soldadura%20y%20herreria/Terraza%20de%20cero-2.jpg',
    alt: 'Terraza metálica — vista 2',
    label: 'Terraza metálica',
    cat: 'herreria'
  },
  {
    src: 'Fotos/Proyecto%2011-trabajos%20variados%20de%20soldadura%20y%20herreria/Tipo%20de%20verjas%201.jpg',
    alt: 'Diseño de verjas metálicas',
    label: 'Verjas',
    cat: 'herreria'
  },
  {
    src: 'Fotos/Proyecto%2011-trabajos%20variados%20de%20soldadura%20y%20herreria/Tipo%20de%20verjas%204.jpg',
    alt: 'Verjas metálicas — diseño 4',
    label: 'Verjas',
    cat: 'herreria'
  },
  {
    src: 'Fotos/Proyecto%2011-trabajos%20variados%20de%20soldadura%20y%20herreria/Tipor%20de%20verjas%202.jpg',
    alt: 'Verjas metálicas — diseño 2',
    label: 'Verjas',
    cat: 'herreria'
  },
  {
    src: 'desde%20cero%20soldadura%20verjas.jpg',
    alt: 'Soldadura de verjas desde cero',
    label: 'Soldadura de verjas',
    cat: 'herreria'
  },

  // --- ESTRUCTURAS ---
  {
    src: 'Fotos/Proyecto%203-Instalacion%20de%20Correagua/Paso-1.jpg',
    alt: 'Instalación de correagua — paso 1',
    label: 'Correagua',
    cat: 'estructuras'
  },
  {
    src: 'Fotos/Proyecto%203-Instalacion%20de%20Correagua/Paso-2.jpg',
    alt: 'Instalación de correagua — paso 2',
    label: 'Correagua',
    cat: 'estructuras'
  },
  {
    src: 'Fotos/Proyecto%203-Instalacion%20de%20Correagua/Paso-3.jpg',
    alt: 'Instalación de correagua — paso 3',
    label: 'Correagua',
    cat: 'estructuras'
  },
];

/* Renderizar galería */
const galleryGrid = document.getElementById('gallery-grid');
let currentFilter = 'all';
let lightboxIndex = 0;
let visiblePhotos  = [];

function buildGallery(filter) {
  currentFilter = filter;
  visiblePhotos  = filter === 'all' ? PHOTOS : PHOTOS.filter(p => p.cat === filter);
  galleryGrid.innerHTML = '';

  visiblePhotos.forEach((photo, i) => {
    const item = document.createElement('div');
    item.className = 'gallery-item';
    item.setAttribute('role', 'listitem');
    item.setAttribute('tabindex', '0');
    item.setAttribute('aria-label', photo.alt);

    item.innerHTML = `
      <img src="${photo.src}" alt="${photo.alt}" loading="lazy" width="400" height="300" />
      <div class="gallery-item-overlay">
        <span class="gallery-item-label">${photo.label}</span>
      </div>`;

    item.addEventListener('click', () => openLightbox(i));
    item.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') openLightbox(i); });
    galleryGrid.appendChild(item);
  });

  // Reactivar reveal en nuevos elementos
  observeReveal();
}

document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    buildGallery(btn.dataset.filter);
  });
});

buildGallery('all');

/* ============================================================
   LIGHTBOX
   ============================================================ */
const lightbox = document.getElementById('lightbox');
const lbImg    = document.getElementById('lb-img');
const lbCap    = document.getElementById('lb-caption');

function openLightbox(i) {
  lightboxIndex = i;
  updateLightbox();
  openLightboxDisplay();
  document.body.style.overflow = 'hidden';
  document.getElementById('lb-close').focus();
}

function closeLightbox() {
  lightbox.hidden = true;
  lightbox.style.display = 'none';
  document.body.style.overflow = '';
}

function openLightboxDisplay() {
  lightbox.hidden = false;
  lightbox.style.display = 'flex';
}

function updateLightbox() {
  const photo = visiblePhotos[lightboxIndex];
  lbImg.src  = photo.src;
  lbImg.alt  = photo.alt;
  lbCap.textContent = `${photo.label}  (${lightboxIndex + 1} / ${visiblePhotos.length})`;
}

document.getElementById('lb-close').addEventListener('click', closeLightbox);
document.getElementById('lb-prev').addEventListener('click', () => {
  lightboxIndex = (lightboxIndex - 1 + visiblePhotos.length) % visiblePhotos.length;
  updateLightbox();
});
document.getElementById('lb-next').addEventListener('click', () => {
  lightboxIndex = (lightboxIndex + 1) % visiblePhotos.length;
  updateLightbox();
});
lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', e => {
  if (lightbox.hidden) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft')  { lightboxIndex = (lightboxIndex - 1 + visiblePhotos.length) % visiblePhotos.length; updateLightbox(); }
  if (e.key === 'ArrowRight') { lightboxIndex = (lightboxIndex + 1) % visiblePhotos.length; updateLightbox(); }
});

/* ============================================================
   TABS CALCULADORAS
   ============================================================ */
document.querySelectorAll('.calc-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.calc-tab').forEach(t => {
      t.classList.remove('active');
      t.setAttribute('aria-selected', 'false');
    });
    document.querySelectorAll('.calc-panel').forEach(p => { p.hidden = true; p.classList.remove('active'); });

    tab.classList.add('active');
    tab.setAttribute('aria-selected', 'true');
    const panel = document.getElementById(tab.getAttribute('aria-controls'));
    panel.hidden = false;
    panel.classList.add('active');
  });
});

/* ============================================================
   SCROLL REVEAL
   ============================================================ */
function observeReveal() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach(el => {
    if (!el.classList.contains('visible')) io.observe(el);
  });
}
observeReveal();

/* ============================================================
   FORMULARIO DE COTIZACIÓN
   ============================================================ */
const form       = document.getElementById('cotizacion-form');
const submitBtn  = document.getElementById('submit-btn');
const btnText    = document.getElementById('btn-text');
const btnLoading = document.getElementById('btn-loading');
const formSuccess = document.getElementById('form-success');
const formError   = document.getElementById('form-error');

function setLoading(on) {
  submitBtn.disabled = on;
  btnText.hidden     = on;
  btnLoading.hidden  = !on;
}

function showMsg(el, show) {
  el.hidden = !show;
  if (show) el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function validateForm() {
  let ok = true;

  const nombre = document.getElementById('nombre');
  const errNombre = document.getElementById('err-nombre');
  if (!nombre.value.trim()) {
    errNombre.textContent = 'Por favor ingresa tu nombre.';
    ok = false;
  } else { errNombre.textContent = ''; }

  const telefono = document.getElementById('telefono');
  const errTel = document.getElementById('err-telefono');
  const telVal = telefono.value.replace(/\D/g, '');
  if (!telVal || telVal.length < 7) {
    errTel.textContent = 'Ingresa un número de teléfono válido.';
    ok = false;
  } else { errTel.textContent = ''; }

  return ok;
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  // Honeypot
  if (document.getElementById('hp-field').value) return;

  if (!validateForm()) return;

  // Si no se ha configurado el endpoint, avisa y redirige a WhatsApp
  if (!APPS_SCRIPT_URL || APPS_SCRIPT_URL === '[APPS_SCRIPT_URL]') {
    const nombre   = document.getElementById('nombre').value.trim();
    const telefono = document.getElementById('telefono').value.trim();
    const servicio = document.getElementById('servicio').value;
    const ubicacion= document.getElementById('ubicacion').value.trim();
    const detalle  = document.getElementById('detalle').value.trim();

    const msg = encodeURIComponent(
      `Hola, me llamo ${nombre}.\nTeléfono: +507 ${telefono}\nServicio: ${servicio || 'No especificado'}\nUbicación: ${ubicacion || 'No indicada'}\nDetalle: ${detalle || 'Sin detalle'}`
    );
    window.open(`https://wa.me/50766317023?text=${msg}`, '_blank');
    return;
  }

  setLoading(true);
  showMsg(formSuccess, false);
  showMsg(formError, false);

  const data = {
    nombre:    document.getElementById('nombre').value.trim(),
    telefono:  '+507 ' + document.getElementById('telefono').value.trim(),
    servicio:  document.getElementById('servicio').value,
    ubicacion: document.getElementById('ubicacion').value.trim(),
    detalle:   document.getElementById('detalle').value.trim(),
    estimado:  document.getElementById('estimado_calculadora').value,
    fecha:     new Date().toLocaleString('es-PA'),
  };

  try {
    await fetch(APPS_SCRIPT_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    form.reset();
    document.getElementById('estimado_calculadora').value = '';
    showMsg(formSuccess, true);
  } catch {
    showMsg(formError, true);
  } finally {
    setLoading(false);
  }
});

/* Limpiar error en tiempo real */
['nombre','telefono'].forEach(id => {
  document.getElementById(id).addEventListener('input', () => {
    document.getElementById(`err-${id}`).textContent = '';
  });
});

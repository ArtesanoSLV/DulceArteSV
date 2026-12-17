/* Dulce Arte · tienda
   Catálogo, filtros y pedido. El pedido se guarda en el navegador y se envía por WhatsApp:
   sin pasarela de pago, se paga al recibir y el costo de envío se confirma por WhatsApp. */
(() => {
  const WHATSAPP = '50376805905';
  const KEY = 'dulcearte-pedido-v2';
  const SHIP_KEY = 'dulcearte-entrega';
  const PROMO_KEY = 'dulcearte-promo';
  /* Códigos de promoción: CÓDIGO → % de descuento sobre el total (productos + envío).
     Para agregar otro: { ARTE10: 10, NAVIDAD15: 15 }.
     Ojo: estos códigos se pueden ver en el código fuente; el pedido se confirma por WhatsApp. */
  const PROMOS = { ARTE10: 10 };
  const SHIPPING = {
    retiro:    { label: 'Entrega en Quezaltepeque', cost: 0 },
    domicilio: { label: 'Envío a domicilio por Xpress El Salvador', cost: 3.75 },
  };
  const IMG = 'assets/dulces/';

  /* ---------- catálogo (precios en US$) ---------- */
  const T = 'Típicos', C = 'Caramelos', S = 'Semillas y snacks', K = 'Combos';
  const MV = 'Más vendido', N = 'Nuevo', R = 'Para regalo';
  const PRODUCTS = [
    // Más vendidos
    { id: 'maranon',         name: 'Semilla de Marañón',       price: 12,   cat: S, badge: MV, desc: '1 libra de semillas de marañón seleccionadas, de delicioso sabor y alto valor nutricional. Ideales como snack o en recetas dulces y saladas.' },
    { id: 'mani',            name: 'Maní Dulce o Garrapiñado', price: 2.25, cat: S, badge: MV, desc: 'Maní garrapiñado con una capa dulce y un toque de anís. Crujiente, con el equilibrio justo entre dulzura y aroma.' },
    { id: 'huevitos-mani',   name: 'Dulce de Huevitos',        price: 2,    cat: S, badge: MV, desc: 'Huevitos de maní seleccionado con un delicioso recubrimiento dulce. Crujientes y de sabor equilibrado.' },
    { id: 'mani-japones',    name: 'Maní Japonés con Sal',     price: 2.5,  cat: S, badge: MV, desc: 'Maní japonés crujiente, con una capa dorada que resalta su sabor. Ideal para compartir.' },
    { id: 'platanito-chile', name: 'Platanito Chile Limón',    price: 2.25, cat: S, badge: MV, desc: 'Platanitos crujientes con chile y limón: ácidos, picantes y salados. Para los amantes de los sabores intensos.' },
    { id: 'miel',            name: 'Caramelo de Miel',         price: 2,    cat: C, badge: MV, desc: 'Caramelo artesanal de sabor dulce y suave, con el toque natural de la miel.' },
    { id: 'menta',           name: 'Caramelo de Menta',        price: 2,    cat: C, badge: MV, desc: 'Caramelo artesanal de sabor fresco y refrescante. Ideal después de las comidas.' },
    // Nuevos
    { id: 'coquito',         name: 'Dulces Coquito',           price: 1,    cat: T, badge: N,  desc: 'Dulces de coco.' },
    { id: 'espumillas',      name: 'Tira de Espumillas',       price: 3,    cat: T, badge: N,  desc: 'Espumillas artesanales clásicas, dulces y crujientes. Tira de 12 bolsas de 4 unidades c/u.' },
    { id: 'jengibre',        name: 'Jengibre Redondo',         price: 2,    cat: C, badge: N,  desc: 'Caramelo de jengibre de sabor intenso y ligeramente picante, con un toque tradicional.' },
    { id: 'canela',          name: 'Caramelo de Canela',       price: 2,    cat: C, badge: N,  desc: 'El equilibrio perfecto entre dulzura y el toque intenso de la canela. Crujiente y artesanal.' },
    { id: 'pasas',           name: 'Pasas',                    price: 3.75, cat: S, badge: N,  desc: 'Pasas deshidratadas de sabor naturalmente dulce, de uvas cuidadosamente seleccionadas.' },
    // Ofertas
    { id: 'jengibre-pacho',  name: 'Jengibre Pacho',           price: 2,    cat: C, badge: 'Oferta', desc: 'Caramelo de jengibre de sabor intenso y ligeramente picante. Un dulce con carácter.' },
    { id: 'paleton',         name: 'Chilindrina o Paletón',    price: 0.35, was: 0.5, cat: T, badge: 'Oferta', desc: 'Dulce tradicional de textura crujiente y sabor dulce característico.' },
    // Perfectos para regalo
    { id: 'nance',           name: 'Dulce de Nance',           price: 2.5,  cat: T, badge: R,  desc: 'Nance artesanal de sabor auténtico: dulce, con un ligero toque ácido.' },
    { id: 'tamarindo',       name: 'Dulce de Tamarindo',       price: 2.25, cat: T, badge: R,  desc: 'Tamarindo artesanal con el equilibrio perfecto entre lo dulce y lo ácido.' },
    { id: 'cocada',          name: 'Dulce Cocada',             price: 2,    cat: T, badge: R,  desc: 'Cocada artesanal de coco rallado, dulce, suave y auténtica. Un clásico tradicional.' },
    { id: 'coco-rayado',     name: 'Coco Rayado',              price: 2.5,  cat: T, badge: R,  desc: 'Coco rayado fresco y lleno de sabor natural, para tus postres y recetas.' },
    { id: 'alegria',         name: 'Dulce de Alegría',         price: 2.25, cat: T, badge: R,  desc: 'Alegría artesanal con amaranto y miel, crujiente y llena de tradición salvadoreña.' },
    { id: 'anis',            name: 'Dulce de Anís',            price: 2.25, cat: T, badge: R,  desc: 'Dulce tradicional de sabor y aroma característicos.' },
    { id: 'chilindrina',     name: 'Chilindrina en tira',      price: 2.25, cat: T, badge: R,  desc: '13 unidades de chilindrina dulce y crujiente, perfecta para compartir en el trabajo, en familia o con amigos.' },
    { id: 'trocitos',        name: 'Caramelo Trocitos',        price: 2.25, cat: C, badge: R,  desc: '24 caramelos pequeños, crujientes y dulces, ideales para compartir.' },
    { id: 'colores',         name: 'Caramelo de colores',      price: 2,    cat: C, badge: R,  desc: 'Caramelos artesanales de colores, dulces, crujientes y de sabor tradicional.' },
    { id: 'pachanga',        name: 'Dulce Pachanga',           price: 2.75, cat: S, badge: R,  desc: 'La mezcla perfecta de maní crujiente, pasas dulces y pepitoria.' },
    { id: 'pepitoria',       name: 'Pepitoria',                price: 3.5,  cat: S, badge: R,  desc: 'Semillas seleccionadas de sabor suave y textura crujiente. Como snack o en recetas.' },
    { id: 'mani-limon',      name: 'Maní Sal Limón',           price: 2,    cat: S, badge: R,  desc: 'Maní crujiente con el equilibrio justo entre lo salado y lo cítrico.' },
    { id: 'mani-chile',      name: 'Maní Chile Limón',         price: 2,    cat: S, badge: R,  img: 'mani-limon', desc: 'Maní con chile y limón: picante, ácido y salado.' },
    { id: 'mani-picante',    name: 'Maní Japonés Picante',     price: 2.5,  cat: S, badge: R,  img: 'mani-japones', desc: 'Maní japonés crujiente con capa dorada y un toque picante.' },
    { id: 'platanito',       name: 'Platanito Salado',         price: 2,    cat: S, badge: R,  desc: 'Platanitos salados y crujientes, de sabor auténtico.' },
    { id: 'mostacilla-fina', name: 'Mostacilla Fina',          price: 2.25, cat: S, badge: R,  desc: 'Para decorar chocobananos, sorbetes, helados y todo tipo de dulces. Crujiente y de colores vibrantes.' },
    { id: 'mostacilla-gruesa', name: 'Mostacilla Gruesa',      price: 2.5,  cat: S, badge: R,  desc: 'Para decorar chocobananos, sorbetes, helados y todo tipo de dulces. Crujiente y de colores vibrantes.' },
    // Combos
    { id: 'compra2lleva3',   name: 'Compra 2, llévate 3',      price: 14,   cat: K, badge: 'Oferta', desc: '1 libra de semilla de marañón horneada, 1 libra de huevitos de maní dulce y, gratis, una chilindrina grande. Por tiempo limitado.' },
    { id: 'combomani',       name: 'Combo Maní',               price: 5.75, was: 6.25, cat: K, badge: N, desc: 'Nuestras 3 combinaciones de maní: limón, dulce y picante.' },
    { id: 'carameluco',      name: 'Combo Carameluco',         price: 5.5,  cat: K, badge: N,  desc: 'Caramelo de miel, menta y colorico: dulce, fresco y divertido.' },
    { id: 'hotcombo',        name: 'Hot Combo',                price: 6.75, cat: K, badge: N,  desc: 'Dulces picantes: una mezcla explosiva de sabores intensos.' },
    { id: 'superpack',       name: 'Super Pack',               price: 6,    cat: K,            desc: 'Maní dulce, caramelo de cereza, caramelo mentolado y caramelo de jengibre.' },
    { id: 'artesanal',       name: 'Combo Artesanal',          price: 7,    cat: K,            desc: 'Tamarindo con chile, dulce de nance y coco rallado.' },
  ];
  const byId = Object.fromEntries(PRODUCTS.map(p => [p.id, p]));
  const CATS = ['Todos', 'Más vendidos', 'Típicos', 'Caramelos', 'Semillas y snacks', 'Combos'];
  const inCat = (p, c) => c === 'Todos' || p.cat === c || (c === 'Más vendidos' && p.badge === MV);
  const TINTS = ['#fde7ea', '#fff0dc', '#f3e6f3', '#fbf1cf', '#e6f1ea', '#e7eef9'];

  const money = n => '$' + Number(n).toFixed(2);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const wa = text => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
  /* Abre WhatsApp con el mensaje:
     - celular: la app de WhatsApp, en la misma pestaña (abrir otra pestaña falla en algunos navegadores y en Instagram/Facebook)
     - computadora: intenta abrir la app de escritorio (whatsapp://). Si la ventana pierde el foco, la app se abrió.
       Si no pasa nada en 2,5 s, ofrece WhatsApp Web. */
  const isMobile = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) ||
    (navigator.maxTouchPoints > 1 && /Macintosh/.test(navigator.userAgent));
  let waToast = null, waTimer = 0;

  function hideWaToast() { clearTimeout(waTimer); waToast?.remove(); waToast = null; }

  function showWaToast(webUrl, appUrl) {
    hideWaToast();
    waToast = document.createElement('div');
    waToast.className = 'wa-toast';
    waToast.setAttribute('role', 'status');
    waToast.innerHTML = `
      <p><b>¿No se abrió WhatsApp?</b>Si no tienes la app de escritorio, usa WhatsApp Web.</p>
      <div class="wa-toast__btns">
        <a class="btn btn--pink" href="${webUrl}" target="_blank" rel="noopener">Abrir WhatsApp Web</a>
        <a class="btn btn--ghost" href="${appUrl}">Reintentar app</a>
      </div>
      <button type="button" class="wa-toast__x" aria-label="Cerrar">×</button>`;
    waToast.querySelector('.wa-toast__x').addEventListener('click', hideWaToast);
    waToast.querySelector('.btn--pink').addEventListener('click', () => setTimeout(hideWaToast, 300));
    document.body.append(waToast);
  }

  function sendWhatsApp(text = '') {
    const q = `phone=${WHATSAPP}` + (text ? `&text=${encodeURIComponent(text)}` : '');
    if (isMobile) { location.href = `https://api.whatsapp.com/send?${q}`; return; }

    const appUrl = `whatsapp://send?${q}`;
    const webUrl = `https://web.whatsapp.com/send?${q}`;
    hideWaToast();
    let opened = false;
    const onLeave = () => { opened = true; };
    const onVis = () => { if (document.hidden) opened = true; };
    addEventListener('blur', onLeave, { once: true });
    document.addEventListener('visibilitychange', onVis);
    location.href = appUrl;
    waTimer = setTimeout(() => {
      removeEventListener('blur', onLeave);
      document.removeEventListener('visibilitychange', onVis);
      if (!opened) showWaToast(webUrl, appUrl);
    }, 2500);
  }

  /* todos los enlaces wa.me de la página usan el mismo método */
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="https://wa.me/"]');
    if (!a || a.hasAttribute('data-send') || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    sendWhatsApp(new URL(a.href).searchParams.get('text') || '');
  });
  const pic = (p, cls = '') => p.noImg
    ? `<div class="card__ph ${cls}" aria-hidden="true"><svg width="48" height="48"><use href="#i-candy"/></svg></div>`
    : `<img class="${cls}" src="${IMG + (p.img || p.id)}.webp" width="700" height="700" loading="lazy" alt="${esc(p.name)}">`;

  /* ---------- estado del pedido ---------- */
  let order = {};
  try { order = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { order = {}; }
  for (const id in order) if (!byId[id]) delete order[id];
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(order)); } catch {} };

  function setQty(id, qty) {
    if (qty <= 0) delete order[id]; else order[id] = qty;
    save(); renderCart(); syncCards();
  }
  const add = id => { setQty(id, (order[id] || 0) + 1); bump(); };

  /* ---------- catálogo y filtros ---------- */
  const grid = document.querySelector('[data-grid]');
  const filters = document.querySelector('[data-filters]');
  let current = 'Todos';

  filters.innerHTML = CATS.map(c =>
    `<button type="button" role="tab" aria-selected="${c === current}" data-cat="${c}">${c}</button>`).join('');
  filters.addEventListener('click', e => {
    const b = e.target.closest('[data-cat]');
    if (b) setCat(b.dataset.cat);
  });
  /* evita que el navegador desplace la página al enfocar un filtro fuera de la vista */
  filters.addEventListener('pointerdown', e => {
    const b = e.target.closest('[data-cat]');
    if (b) { e.preventDefault(); b.focus({ preventScroll: true }); }
  });
  const edge = () => filters.classList.toggle('at-end', filters.scrollLeft + filters.clientWidth >= filters.scrollWidth - 4);
  filters.addEventListener('scroll', edge, { passive: true });
  addEventListener('resize', edge);
  edge();

  function setCat(c) {
    current = c;
    filters.querySelectorAll('[data-cat]').forEach(b => {
      const on = b.dataset.cat === c;
      b.setAttribute('aria-selected', on);
      /* desliza solo la fila de filtros (no la página) para centrar el elegido */
      if (on && filters.scrollWidth > filters.clientWidth) {
        const left = b.offsetLeft - (filters.clientWidth - b.offsetWidth) / 2;
        filters.scrollTo({ left: Math.max(0, left), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      }
    });
    renderGrid();
  }

  function control(id) {
    const q = order[id] || 0;
    const name = esc(byId[id].name);
    return q
      ? `<div class="qty"><button type="button" data-minus="${id}" aria-label="Quitar uno: ${name}">−</button><output>${q}</output><button type="button" data-plus="${id}" aria-label="Agregar otro: ${name}">+</button></div>`
      : `<button type="button" class="add" data-plus="${id}" aria-label="Agregar al pedido: ${name}">Agregar</button>`;
  }

  function renderGrid() {
    const list = PRODUCTS.filter(p => inCat(p, current));
    grid.innerHTML = list.map((p, i) => `
      <article class="card" style="--tint:${TINTS[i % TINTS.length]};--d:${Math.min(i, 10) * 40}ms">
        <div class="card__pic" data-peek="${p.id}">${pic(p)}${p.badge ? `<span class="card__badge">${p.badge}</span>` : ''}
          <span class="card__veil"><button type="button" class="card__view" data-view="${p.id}" aria-label="Ver detalle: ${esc(p.name)}">Ver detalle</button></span>
        </div>
        <div class="card__body">
          <h3 class="card__name">${esc(p.name)}</h3>
          <p class="card__cat">${p.cat}</p>
          ${p.desc ? `<p class="card__desc">${esc(p.desc)}</p>` : ''}
          <div class="card__row">
            <p class="card__price">${money(p.price)}${p.was ? `<s>${money(p.was)}</s>` : ''}</p>
            <div data-ctl="${p.id}">${control(p.id)}</div>
          </div>
        </div>
      </article>`).join('');
  }

  function syncCards() {
    document.querySelectorAll('[data-ctl]').forEach(el => {
      const had = el.contains(document.activeElement);
      el.innerHTML = control(el.dataset.ctl);
      if (had) el.querySelector('[data-plus]')?.focus();
    });
    if (pdId) pd.querySelector('[data-pd-cart]').hidden = !order[pdId];
  }

  /* ---------- detalle de producto ---------- */
  const pd = document.querySelector('[data-pd]');
  let pdId = null, pdReturn = null, cartAfterClose = false;
  const productHash = id => '#producto-' + id;

  function clearPeek() { document.querySelectorAll('.card.is-peek').forEach(c => c.classList.remove('is-peek')); }

  function openProduct(id, push = true) {
    const p = byId[id];
    if (!p) return;
    pdId = id;
    pdReturn = document.querySelector(`[data-view="${id}"]`);
    pd.querySelector('[data-pd-pic]').innerHTML = pic(p).replace(' loading="lazy"', '');
    const badge = pd.querySelector('[data-pd-badge]');
    badge.textContent = p.badge || '';
    badge.hidden = !p.badge;
    pd.querySelector('[data-pd-name]').textContent = p.name;
    pd.querySelector('[data-pd-cat]').textContent = p.cat;
    pd.querySelector('[data-pd-price]').innerHTML = money(p.price) + (p.was ? ` <s>${money(p.was)}</s>` : '');
    pd.querySelector('[data-pd-desc]').textContent = p.desc || '';
    pd.querySelector('[data-pd-ctl]').innerHTML = `<div data-ctl="${id}">${control(id)}</div>`;
    pd.querySelector('[data-pd-cart]').hidden = !order[id];
    pd.hidden = false;
    pd.querySelector('.pd__panel').scrollTop = 0;
    document.body.style.overflow = 'hidden';
    if (push) history.pushState({ producto: id }, '', productHash(id));
    pd.querySelector('.pd__back').focus({ preventScroll: true });
  }

  function hideProduct() {
    if (pd.hidden) return;
    pd.hidden = true;
    pd.querySelector('[data-pd-ctl]').innerHTML = '';   // que syncCards no lo siga tocando
    pdId = null;
    document.body.style.overflow = '';
    clearPeek();
    pdReturn?.focus({ preventScroll: true });          // vuelve al mismo producto sin mover la página
    pdReturn = null;
    if (cartAfterClose) { cartAfterClose = false; openCart(); }
  }

  /* Regresar: usa el historial para que el botón "atrás" del teléfono haga lo mismo */
  function closeProduct() {
    if (history.state && history.state.producto) history.back();
    else { history.replaceState(null, '', location.pathname + location.search); hideProduct(); }
  }

  addEventListener('popstate', e => {
    const id = e.state && e.state.producto;
    if (id && byId[id]) openProduct(id, false);
    else hideProduct();
  });
  pd.querySelectorAll('[data-pd-close]').forEach(b => b.addEventListener('click', closeProduct));
  pd.querySelector('[data-pd-cart]').addEventListener('click', () => { cartAfterClose = true; closeProduct(); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !pd.hidden) closeProduct(); });

  /* tocar la foto: primero muestra "Ver detalle"; en computadora el cursor ya lo muestra */
  const canHover = matchMedia('(hover: hover) and (pointer: fine)');
  document.addEventListener('click', e => {
    const view = e.target.closest('[data-view]');
    const picEl = e.target.closest('[data-peek]');
    if (view) { openProduct(view.dataset.view); return; }
    if (picEl) {
      const card = picEl.closest('.card');
      if (canHover.matches || card.classList.contains('is-peek')) openProduct(picEl.dataset.peek);
      else { clearPeek(); card.classList.add('is-peek'); }
      return;
    }
    if (!e.target.closest('.pd')) clearPeek();
  });

  document.addEventListener('click', e => {
    const plus = e.target.closest('[data-plus]');
    const minus = e.target.closest('[data-minus]');
    const offer = e.target.closest('[data-add]');
    if (plus) add(plus.dataset.plus);
    else if (minus) setQty(minus.dataset.minus, (order[minus.dataset.minus] || 0) - 1);
    else if (offer) { add(offer.dataset.add); openCart(); }

    const jump = e.target.closest('[data-jump]');
    if (jump) setCat(jump.dataset.jump);
    else if (e.target.closest('a[href="#dulces"]')) setCat('Todos');
  });

  /* ---------- cajón del pedido ---------- */
  const drawer = document.querySelector('[data-drawer]');
  const cartBtn = document.querySelector('.cart-btn');
  const countEl = document.querySelector('[data-count]');
  const bar = document.querySelector('[data-bar]');
  let orderText = '';
  drawer.querySelector('[data-send]').addEventListener('click', e => {
    if (!orderText) return;
    e.preventDefault();
    sendWhatsApp(orderText);
  });

  let ship = 'retiro';
  try { if (SHIPPING[localStorage.getItem(SHIP_KEY)]) ship = localStorage.getItem(SHIP_KEY); } catch {}
  /* código de promoción */
  let promo = null;
  try { const p = localStorage.getItem(PROMO_KEY); if (PROMOS[p]) promo = p; } catch {}
  const promoForm = drawer.querySelector('[data-promo-form]');
  const promoInput = promoForm.querySelector('input');
  const promoMsg = drawer.querySelector('[data-promo-msg]');
  const setPromoMsg = (text, ok) => { promoMsg.textContent = text; promoMsg.classList.toggle('is-ok', !!ok); promoMsg.classList.toggle('is-err', !ok && !!text); };
  promoForm.addEventListener('submit', e => {
    e.preventDefault();
    const code = promoInput.value.trim().toUpperCase().replace(/\s+/g, '');
    if (!code) { setPromoMsg('Escribe un código.'); promoInput.focus(); return; }
    if (!PROMOS[code]) { setPromoMsg('Ese código no es válido.'); promoInput.select(); return; }
    promo = code;
    try { localStorage.setItem(PROMO_KEY, promo); } catch {}
    promoInput.value = '';
    setPromoMsg(`¡Listo! Se aplicó ${PROMOS[code]}% de descuento.`, true);
    renderCart();
    drawer.querySelector('[data-promo-remove]').focus();
  });
  drawer.querySelector('[data-promo-remove]').addEventListener('click', () => {
    promo = null;
    try { localStorage.removeItem(PROMO_KEY); } catch {}
    setPromoMsg('');
    renderCart();
    promoInput.focus();
  });
  promoInput.addEventListener('input', () => { if (promoMsg.classList.contains('is-err')) setPromoMsg(''); });

  const shipRadios = [...drawer.querySelectorAll('input[name="entrega"]')];
  shipRadios.forEach(r => {
    r.checked = r.value === ship;
    r.addEventListener('change', () => {
      ship = r.value;
      try { localStorage.setItem(SHIP_KEY, ship); } catch {}
      renderCart();
    });
  });

  function renderCart() {
    const lines = Object.entries(order);
    const count = lines.reduce((a, [, q]) => a + q, 0);
    const sub = lines.reduce((a, [id, q]) => a + q * byId[id].price, 0);

    countEl.textContent = count;
    countEl.hidden = count === 0;
    cartBtn.setAttribute('aria-label', count ? `Ver tu pedido, ${count} productos` : 'Ver tu pedido');
    bar.hidden = count === 0;
    document.body.classList.toggle('has-bar', count > 0);
    bar.querySelector('[data-bar-count]').textContent = count;

    drawer.querySelector('[data-lines]').innerHTML = lines.map(([id, q]) => {
      const p = byId[id];
      return `<li>${p.noImg ? '<span class="thumb"></span>' : `<img src="${IMG + (p.img || id)}.webp" alt="" width="58" height="58">`}
        <div><b>${esc(p.name)}</b><small>${money(p.price)} c/u · ${money(p.price * q)}</small></div>
        <div data-ctl="${id}">${control(id)}</div></li>`;
    }).join('');
    drawer.querySelector('[data-empty]').hidden = count > 0;
    drawer.querySelector('[data-lines]').hidden = count === 0;
    drawer.querySelector('[data-foot]').hidden = count === 0;
    const cost = SHIPPING[ship].cost;
    const gross = sub + cost;
    const pct = promo ? PROMOS[promo] : 0;
    const disc = Math.round(gross * pct) / 100;          // redondeado a centavos
    const total = Math.round((gross - disc) * 100) / 100;
    drawer.querySelector('[data-subtotal]').textContent = money(sub);
    drawer.querySelector('[data-shipcost]').textContent = cost ? money(cost) : 'Gratis';
    drawer.querySelector('[data-disc-row]').hidden = !promo;
    drawer.querySelector('[data-disc-label]').textContent = promo ? `Descuento ${promo} (${pct}%)` : 'Descuento';
    drawer.querySelector('[data-disc]').textContent = '−' + money(disc);
    drawer.querySelector('[data-promo-applied]').hidden = !promo;
    promoForm.hidden = !!promo;
    if (promo) {
      drawer.querySelector('[data-promo-name]').textContent = promo;
      drawer.querySelector('[data-promo-pct]').textContent = pct;
    }
    drawer.querySelector('[data-total]').textContent = money(total);
    bar.querySelector('[data-bar-total]').textContent = money(total);

    const body = [
      'Hola Dulce Arte, quiero hacer este pedido:', '',
      ...lines.map(([id, q]) => `${q} × ${byId[id].name} — ${money(q * byId[id].price)}`), '',
      `Subtotal: ${money(sub)}`,
      `Entrega: ${SHIPPING[ship].label} — ${cost ? money(cost) : 'Gratis'}`,
      ...(promo ? [`Código de descuento aplicado: ${promo} (${pct}%) — −${money(disc)}`] : []),
      `Total: ${money(total)}`, '',
      'Nombre completo:', 'Teléfono:',
      ...(ship === 'domicilio' ? ['Dirección exacta (colonia, calle, número, municipio, departamento):', 'Punto de referencia:'] : [])
    ].join('\n');
    drawer.querySelector('[data-send]').href = wa(body);
    orderText = body;
  }

  function bump() {
    cartBtn.classList.remove('bump'); void cartBtn.offsetWidth; cartBtn.classList.add('bump');
  }

  let lastFocus = null;
  function openCart() {
    lastFocus = document.activeElement;
    drawer.hidden = false;
    document.body.style.overflow = 'hidden';
    drawer.querySelector('.drawer__x').focus();
  }
  function closeCart() {
    drawer.hidden = true;
    document.body.style.overflow = '';
    lastFocus?.focus();
  }
  document.querySelectorAll('[data-cart-open]').forEach(b => b.addEventListener('click', openCart));
  drawer.querySelectorAll('[data-cart-close]').forEach(b => b.addEventListener('click', closeCart));
  addEventListener('keydown', e => { if (e.key === 'Escape' && !drawer.hidden) closeCart(); });
  drawer.querySelector('[data-clear]').addEventListener('click', () => {
    order = {}; save(); renderCart(); syncCards();
    drawer.querySelector('[data-keep-shopping]').focus();
  });
  drawer.querySelector('[data-keep-shopping]').addEventListener('click', () => {
    lastFocus = null;
    closeCart();
    document.getElementById('dulces').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  });

  /* ---------- menú móvil ---------- */
  const burger = document.querySelector('[data-burger]');
  const nav = document.querySelector('[data-nav]');
  burger.addEventListener('click', () => {
    const open = burger.getAttribute('aria-expanded') !== 'true';
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    nav.classList.toggle('is-open', open);
  });
  const closeNav = () => { burger.setAttribute('aria-expanded', 'false'); burger.setAttribute('aria-label', 'Abrir menú'); nav.classList.remove('is-open'); };
  nav.addEventListener('click', e => { if (e.target.closest('a')) closeNav(); });
  document.addEventListener('click', e => { if (nav.classList.contains('is-open') && !e.target.closest('.top')) closeNav(); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('is-open')) { closeNav(); burger.focus(); } });
  matchMedia('(min-width: 901px)').addEventListener('change', closeNav);

  /* ---------- sombra de la cabecera al bajar ---------- */
  const top = document.querySelector('.top');
  addEventListener('scroll', () => top.classList.toggle('is-stuck', scrollY > 10), { passive: true });

  /* ---------- mayoreo: abre WhatsApp ---------- */
  document.querySelector('[data-whole]').addEventListener('submit', e => {
    e.preventDefault();
    const f = new FormData(e.target);
    const body = `Hola Dulce Arte, quiero cotizar al mayoreo.\n\nNombre: ${f.get('nombre')}\nTeléfono: ${f.get('contacto')}\n\nDulces y cantidades:\n${f.get('idea') || ''}`;
    sendWhatsApp(body);
  });

  /* ---------- portada: vitrina de dulces que cambia de color ---------- */
  const FEATURED = [
    { id: 'maranon',         word: 'Marañon',     bg: '#f2dfbd', accent: '#8f5a1a' },
    { id: 'huevitos-mani',   word: 'Huevitos',    bg: '#fbcfe0', accent: '#c93c78' },
    { id: 'platanito-chile', word: 'Platanito',   bg: '#ffe08a', accent: '#b35c00' },
    { id: 'menta',           word: 'Menta',       bg: '#c6ebd1', accent: '#1d7f45' },
    { id: 'mostacilla-fina', word: 'Mostacillas', bg: '#d7dcff', accent: '#4650c2' },
    { id: 'miel',            word: 'Miel',        bg: '#ffcfa6', accent: '#c4500d' },
  ].filter(f => byId[f.id]);
  const show = document.querySelector('[data-show]');
  if (show && FEATURED.length) {
    const hero = document.querySelector('.hero');
    const stage = show.querySelector('[data-show-stage]');
    const dots = show.querySelector('[data-show-dots]');
    const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
    let cur = 0, timer = 0, paused = false;

    stage.innerHTML = FEATURED.map((f, i) => {
      const p = byId[f.id];
      return `<figure class="show__slide" data-i="${i}" aria-hidden="true">
        <img src="${IMG + (p.img || p.id)}.webp" width="700" height="700" alt="${esc(p.name)}" ${i ? 'loading="lazy"' : ''}>
      </figure>`;
    }).join('');
    dots.innerHTML = FEATURED.map((f, i) =>
      `<button type="button" data-dot="${i}" aria-label="Ver ${esc(byId[f.id].name)}"></button>`).join('');
    const slides = [...stage.children], dotBtns = [...dots.children];

    function go(i) {
      cur = (i + FEATURED.length) % FEATURED.length;
      const f = FEATURED[cur], p = byId[f.id];
      hero.style.setProperty('--hero-bg', f.bg);
      hero.style.setProperty('--hero-accent', f.accent);
      slides.forEach((s, j) => {
        s.classList.toggle('is-on', j === cur);
        s.classList.toggle('is-prev', j === (cur - 1 + FEATURED.length) % FEATURED.length);
        s.setAttribute('aria-hidden', j !== cur);
      });
      dotBtns.forEach((d, j) => d.setAttribute('aria-current', j === cur ? 'true' : 'false'));
      const word = show.querySelector('[data-show-word]');
      word.textContent = (f.word || p.name.split(' ')[0]).toUpperCase();
      word.classList.remove('is-in');
      fitWord();
      void word.offsetWidth; word.classList.add('is-in');
      show.querySelector('[data-show-name]').textContent = (f.word || p.name).toUpperCase();
    }
    /* el nombre grande: si no cabe a lo ancho se achica lo justo; la imagen se coloca debajo de él */
    function fitWord() {
      const word = show.querySelector('[data-show-word]');
      word.style.fontSize = '';
      const room = show.clientWidth;                    // ancho visible de la vitrina
      const r = document.createRange(); r.selectNodeContents(word);
      const textW = r.getBoundingClientRect().width;    // ancho real del texto
      if (textW > room && room > 0) {
        const size = parseFloat(getComputedStyle(word).fontSize);
        word.style.fontSize = Math.floor(size * room / textW) + 'px';
      }
      show.style.setProperty('--word-h', word.offsetHeight + 'px');
    }
    addEventListener('resize', fitWord);
    document.fonts?.ready.then(fitWord);
    function next() { go(cur + 1); }
    function prev() { go(cur - 1); }
    function play() {
      clearInterval(timer);
      if (!paused && !reduceMotion.matches && !document.hidden) timer = setInterval(next, 3800);
    }
    const restart = () => { clearInterval(timer); play(); };

    show.querySelector('[data-show-next]').addEventListener('click', () => { next(); restart(); });
    show.querySelector('[data-show-prev]').addEventListener('click', () => { prev(); restart(); });
    dots.addEventListener('click', e => { const d = e.target.closest('[data-dot]'); if (d) { go(+d.dataset.dot); restart(); } });

    /* pausa al pasar el cursor o al usar el teclado dentro de la vitrina */
    show.addEventListener('mouseenter', () => { paused = true; clearInterval(timer); });
    show.addEventListener('mouseleave', () => { paused = false; play(); });
    show.addEventListener('focusin', () => { paused = true; clearInterval(timer); });
    show.addEventListener('focusout', e => { if (!show.contains(e.relatedTarget)) { paused = false; play(); } });
    document.addEventListener('visibilitychange', play);
    reduceMotion.addEventListener('change', play);

    /* deslizar con el dedo (o arrastrar con el mouse) */
    let x0 = null;
    stage.addEventListener('pointerdown', e => { x0 = e.clientX; });
    stage.addEventListener('pointercancel', () => { x0 = null; });
    stage.addEventListener('pointerup', e => {
      if (x0 === null) return;
      const dx = e.clientX - x0; x0 = null;
      if (Math.abs(dx) > 40) { dx < 0 ? next() : prev(); restart(); }
    });

    go(0);
    play();
  }

  renderGrid();
  renderCart();

  /* enlace directo a un producto: .../#producto-mani */
  if (location.hash.startsWith('#producto-')) {
    const id = location.hash.slice('#producto-'.length);
    if (byId[id]) { history.replaceState(null, '', location.pathname + location.search); openProduct(id); }
  }
})();

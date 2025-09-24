const LS_KEY = 'othniel_cart_v1';

let products = [];

async function fetchProducts() {
  try {
    const res = await fetch('http://127.0.0.1:8000/api/product');
    if (!res.ok) throw new Error('Error al cargar productos');
    products = await res.json();
    renderCatalog();
  } catch (err) {
    console.error(err);
    const grid = document.getElementById('product-grid');
    if (grid) {
      grid.innerHTML = `<p style="color:red">No se pudieron cargar los productos.</p>`;
    }
  }
}

// --- Carrito en LocalStorage ---
function getCart() {
  try { return JSON.parse(localStorage.getItem(LS_KEY)) || [] } catch { return [] }
}
function setCart(cart) {
  localStorage.setItem(LS_KEY, JSON.stringify(cart));
  updateBadge();
}

function updateBadge() {
  const count = getCart().reduce((a, i) => a + i.qty, 0);
  const badge = document.getElementById('cart-count');
  if (badge) badge.textContent = count;
}

function renderCatalog() {
  const grid = document.getElementById('product-grid');
  if (!grid) { updateBadge(); renderCartIfAny(); return; }

  grid.innerHTML = products.map(p => `
    <article class="card">
      <img src="${p.url_imagen}" alt="${p.nombre}" class="thumb" />
      <div class="body">
        <div class="title">${p.nombre}</div>
        <div class="muted">${p.color || ''}</div>
        <div class="talla">${p.talla}</div>
        <div class="row">
          <span class="price">S/ ${Number(p.precioVenta).toFixed(2)}</span>
          <div class="qty" data-stock="${p.stock}">
            <button type="button" aria-label="menos">−</button>
            <input type="number" min="1" max="${p.stock}" value="1" />
            <button type="button" aria-label="más">+</button>
          </div>
        </div>
        <div class="row">
          <button class="btn-primary bg-othniel text-white px-4 py-2 rounded-lg hover:bg-[#b38c6d] transition" data-id="${p.id}">Añadir</button>
        </div>
      </div>
    </article>
  `).join('');

  document.querySelectorAll('.qty').forEach(qty => {
    const input = qty.querySelector('input');
    const stock = parseInt(qty.dataset.stock, 10);

    qty.querySelector('[aria-label="menos"]').addEventListener('click', () => {
      let val = parseInt(input.value, 10) || 1;
      if (val > 1) input.value = val - 1;
    });

    qty.querySelector('[aria-label="más"]').addEventListener('click', () => {
      let val = parseInt(input.value, 10) || 1;
      if (val < stock) input.value = val + 1;
    });

    input.addEventListener('input', () => {
      let val = parseInt(input.value, 10) || 1;
      if (val < 1) val = 1;
      if (val > stock) val = stock;
      input.value = val;
    });
  });

  grid.querySelectorAll('.btn-primary').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const card = e.target.closest('.card');
      const id = e.target.dataset.id;
      const prod = products.find(p => p.id == id);
      const qty = +card.querySelector('input').value || 1;
      const talla = prod.talla;

      addToCart({
        id: prod.id,
        name: prod.nombre,
        price: Number(prod.precioVenta),
        img: prod.url_imagen,
        talla,
        qty
      });
    });
  });

  updateBadge();
}

function addToCart(item) {
  const cart = getCart();
  const idx = cart.findIndex(x => x.id === item.id && x.talla === item.talla);

  if (idx > -1) {
    const stock = products.find(p => p.id === item.id)?.stock || item.qty;
    cart[idx].qty = Math.min(cart[idx].qty + item.qty, stock);
  } else {
    cart.push(item);
  }
  setCart(cart);
  renderCartIfAny();
}

function renderCartIfAny() {
  const tbody = document.getElementById('cart-body');
  if (!tbody) return;

  const cart = getCart();
  if (cart.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;color:#777">Tu carrito está vacío.</td></tr>`;
    calcTotals(); return;
  }

tbody.innerHTML = cart.map((it, i) => `
  <tr class="text-gray-800 dark:text-gray-200">
    <!-- Columna producto -->
    <td class="px-4 py-3 flex items-center gap-3">
      <img src="${it.img}" class="w-16 h-16 object-cover rounded" alt="">
      <div>
        <div class="font-semibold">${it.name}</div>
        <div class="text-sm text-gray-500 dark:text-gray-400">#${it.id}</div>
      </div>
    </td>

    <!-- Talla -->
    <td class="px-4 py-3 text-center">${it.talla}</td>

    <!-- Precio -->
    <td class="px-4 py-3 text-center">S/ ${it.price.toFixed(2)}</td>

    <!-- Cantidad -->
    <td class="px-4 py-3 text-center">
      <div class="inline-flex items-center border rounded">
        <button data-action="dec" data-i="${i}" class="px-2">−</button>
        <input type="number" min="1" value="${it.qty}" data-i="${i}"
          class="w-12 text-center border-l border-r outline-none bg-transparent" />
        <button data-action="inc" data-i="${i}" class="px-2">+</button>
      </div>
    </td>

    <!-- Subtotal -->
    <td class="px-4 py-3 text-center font-semibold">S/ ${(it.price * it.qty).toFixed(2)}</td>

    <!-- Acción -->
    <td class="px-4 py-3 text-center">
      <button data-action="rm" data-i="${i}"
        class="text-red-500 hover:text-red-700 font-bold">✕</button>
    </td>
  </tr>
`).join('');


  // Eventos carrito
  tbody.querySelectorAll('button[data-action]').forEach(btn => {
    const i = +btn.dataset.i;
    const action = btn.dataset.action;
    btn.addEventListener('click', () => {
      const cart = getCart();
      const stock = products.find(p => p.id === cart[i].id)?.stock || cart[i].qty;
      if (action === 'dec') cart[i].qty = Math.max(1, cart[i].qty - 1);
      if (action === 'inc') cart[i].qty = Math.min(stock, cart[i].qty + 1);
      if (action === 'rm') cart.splice(i, 1);
      setCart(cart);
      renderCartIfAny();
    });
  });

  tbody.querySelectorAll('input[type="number"]').forEach(inp => {
    inp.addEventListener('change', () => {
      const i = +inp.dataset.i;
      const cart = getCart();
      const stock = products.find(p => p.id === cart[i].id)?.stock || cart[i].qty;
      cart[i].qty = Math.min(stock, Math.max(1, +inp.value || 1));
      setCart(cart);
      renderCartIfAny();
    });
  });

  calcTotals();
}

function calcTotals() {
  const cart = getCart();
  const sub = cart.reduce((a, i) => a + i.price * i.qty, 0);
  const igv = sub * 0.18;
  const tot = sub + igv;
  const fmt = n => 'S/ ' + n.toFixed(2);
  const $ = id => document.getElementById(id);
  if ($('subtotal')) $('subtotal').textContent = fmt(sub);
  if ($('igv')) $('igv').textContent = fmt(igv);
  if ($('total')) $('total').textContent = fmt(tot);
  updateBadge();
}

renderCartIfAny();
fetchProducts();

const productos = [
  { id: 1, nombre: "Zapatilla Asics Pro", precio: 300.000, categoria: "Asics", imagen: "img/zapatos/ZAPATOS_1.jpeg" },
  { id: 2, nombre: "Zapatilla Asics Gel", precio: 340, categoria: "Asics", imagen: "img/zapatos/ZAPATOS_2.jpeg" },
  { id: 3, nombre: "Rodillera Voley Pro", precio: 35, categoria: "Rodilleras", imagen: "img/rodilleras/RODILLERAS_1.webp" },
  { id: 4, nombre: "Rodillera Training", precio: 25, categoria: "Rodilleras", imagen: "img/rodilleras/RODILLERAS_3.jpeg" },
  { id: 5, nombre: "Balón Oficial Mikasa", precio: 150, categoria: "Balones", imagen: "img/balones/BALONES_2.jpeg" },
  { id: 6, nombre: "Balón Entrenamiento", precio: 120, categoria: "Balones", imagen: "img/balones/BALONES_3.jpeg" }
];

const CART_KEY = 'ecomm_final_cart_v1';

function loadCart() {
  try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; }
  catch { return []; }
}

function saveCart(c) { localStorage.setItem(CART_KEY, JSON.stringify(c)); }
function countCart() { return loadCart().reduce((a, i) => a + i.cantidad, 0); }
function updateBadge() {
  const el = document.getElementById('cart-count');
  if (el) el.textContent = countCart();
}

function addToCart(id) {
  let cart = loadCart();
  const p = productos.find(x => x.id === id);
  if (!p) return;
  const exist = cart.find(x => x.id === id);
  if (exist) exist.cantidad++;
  else cart.push({ id: p.id, nombre: p.nombre, precio: p.precio, cantidad: 1, imagen: p.imagen });
  saveCart(cart);
  updateBadge();
}

function showProducts(filter = 'todos') {
  const container = document.getElementById('products');
  if (!container) return;
  container.innerHTML = '';
  const list = filter === 'todos' ? productos : productos.filter(p => p.categoria === filter);
  list.forEach(p => {
    const div = document.createElement('div');
    div.className = 'card';
    div.innerHTML = `
      <img src="${p.imagen}" alt="${p.nombre}">
      <h3>${p.nombre}</h3>
      <p>${p.categoria}</p>
      <div class="footer">
        <strong>$${p.precio.toFixed(2)}</strong>
        <button class="btn" data-id="${p.id}">Agregar</button>
      </div>`;
    container.appendChild(div);
  });
  document.querySelectorAll('.card .btn').forEach(b => b.onclick = e => addToCart(Number(e.currentTarget.dataset.id)));
}

document.addEventListener('DOMContentLoaded', () => {
  updateBadge();

  if (document.getElementById('products')) {
    showProducts();
    document.querySelectorAll('.cat').forEach(b => b.addEventListener('click', () => {
      document.querySelectorAll('.cat').forEach(x => x.classList.remove('active'));
      b.classList.add('active');
      showProducts(b.dataset.cat);
    }));
  }

  if (document.getElementById('cart')) {
    const cont = document.getElementById('cart');
    function renderCart() {
      cont.innerHTML = '';
      const cart = loadCart();
      if (cart.length === 0) {
        cont.innerHTML = '<div class="cart-empty">Carrito vacío</div>';
        document.getElementById('total').textContent = '0.00';
        return;
      }
      let total = 0;
      cart.forEach(item => {
        total += item.precio * item.cantidad;
        const d = document.createElement('div');
        d.className = 'cart-item';
        d.innerHTML = `
          <img src="${item.imagen}">
          <div>
            <h4>${item.nombre}</h4>
            <p>Cant: ${item.cantidad}</p>
            <p>Precio: $${item.precio.toFixed(2)}</p>
          </div>`;
        cont.appendChild(d);
      });
      document.getElementById('total').textContent = total.toFixed(2);
    }

    renderCart();
    document.getElementById('clear').addEventListener('click', () => {
      localStorage.removeItem(CART_KEY);
      renderCart();
      updateBadge();
    });
  }
});

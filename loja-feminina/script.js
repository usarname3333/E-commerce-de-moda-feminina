// dados dos produtos — usados no carrinho e nos toasts
const PRODUCTS = {
  1: { name: 'Blusa Linho Natural',    price: 289.00, img: 'product-blouse.png' },
  2: { name: 'Calça Wide Leg',         price: 349.00, img: 'product-pants.png'  },
  3: { name: 'Vestido Slip Acetinado', price: 399.00, img: 'product-dress.png'  },
  4: { name: 'Casaco Camel Oversized', price: 689.00, img: 'product-coat.png'   },
};

// carrinho persistido no localStorage
let cart = JSON.parse(localStorage.getItem('amure-cart') || '[]');

// nav fica com borda ao rolar
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

// menu mobile
const menuBtn     = document.getElementById('menuBtn');
const mobileMenu  = document.getElementById('mobileMenu');
const menuOverlay = document.getElementById('menuOverlay');

function openMenu() {
  mobileMenu.classList.add('open');
  menuOverlay.classList.add('visible');
  document.body.style.overflow = 'hidden';
}

function closeMenu() {
  mobileMenu.classList.remove('open');
  menuOverlay.classList.remove('visible');
  document.body.style.overflow = '';
}

menuBtn.addEventListener('click', () => {
  mobileMenu.classList.contains('open') ? closeMenu() : openMenu();
});
menuOverlay.addEventListener('click', closeMenu);
document.querySelectorAll('.mobile-menu__link').forEach(link => {
  link.addEventListener('click', closeMenu);
});

// busca
const searchBtn     = document.getElementById('searchBtn');
const searchOverlay = document.getElementById('searchOverlay');
const searchClose   = document.getElementById('searchClose');
const searchInput   = document.getElementById('searchInput');

searchBtn.addEventListener('click', () => {
  searchOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
  setTimeout(() => searchInput.focus(), 300);
});

searchClose.addEventListener('click', closeSearch);

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeSearch();
    closeCart();
  }
});

function closeSearch() {
  searchOverlay.classList.remove('open');
  document.body.style.overflow = '';
}

// hero — sutil zoom de entrada quando a imagem carrega
const heroImg = document.getElementById('heroImg');
if (heroImg.complete) {
  heroImg.classList.add('loaded');
} else {
  heroImg.addEventListener('load', () => heroImg.classList.add('loaded'));
}

// filtros de categoria
const filterBtns  = document.querySelectorAll('.filter-btn');
const productCards = document.querySelectorAll('.product-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const filter = btn.dataset.filter;

    filterBtns.forEach(b => b.classList.remove('filter-btn--active'));
    btn.classList.add('filter-btn--active');

    productCards.forEach(card => {
      const matches = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('hidden', !matches);
    });
  });
});

// seleção de tamanho dentro do card
document.querySelectorAll('.product-card').forEach(card => {
  card.querySelectorAll('.size-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      card.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });
});

// carrinho
const cartBtn       = document.getElementById('cartBtn');
const cartClose     = document.getElementById('cartClose');
const cartDrawer    = document.getElementById('cartDrawer');
const cartOverlay   = document.getElementById('cartOverlay');
const cartCount     = document.getElementById('cartCount');
const cartEmpty     = document.getElementById('cartEmpty');
const cartItemsList = document.getElementById('cartItems');
const cartFooter    = document.getElementById('cartFooter');
const cartTotalEl   = document.getElementById('cartTotal');

function openCart() {
  cartDrawer.classList.add('open');
  cartOverlay.classList.add('visible');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  cartDrawer.classList.remove('open');
  cartOverlay.classList.remove('visible');
  document.body.style.overflow = '';
}

cartBtn.addEventListener('click', openCart);
cartClose.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

function addToCart(productId) {
  const id = parseInt(productId);
  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id, qty: 1, ...PRODUCTS[id] });
  }

  saveCart();
  renderCart();
  openCart();
  showToast(`${PRODUCTS[id].name} adicionado ao carrinho`);
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCart();
  renderCart();
}

function saveCart() {
  localStorage.setItem('amure-cart', JSON.stringify(cart));
}

function renderCart() {
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const count = cart.reduce((sum, item) => sum + item.qty, 0);

  cartCount.textContent = count;
  cartCount.classList.toggle('visible', count > 0);

  cartEmpty.style.display     = cart.length === 0 ? 'flex'  : 'none';
  cartItemsList.style.display = cart.length === 0 ? 'none'  : 'flex';
  cartFooter.style.display    = cart.length === 0 ? 'none'  : 'block';

  cartItemsList.innerHTML = cart.map(item => `
    <li class="cart-item">
      <img class="cart-item__img" src="${item.img}" alt="${item.name}" />
      <div class="cart-item__info">
        <p class="cart-item__name">${item.name}</p>
        <p class="cart-item__price">${item.qty}x — R$ ${item.price.toFixed(2).replace('.', ',')}</p>
        <button class="cart-item__remove" data-remove="${item.id}">Remover</button>
      </div>
    </li>
  `).join('');

  cartTotalEl.textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;

  cartItemsList.querySelectorAll('[data-remove]').forEach(btn => {
    btn.addEventListener('click', () => removeFromCart(parseInt(btn.dataset.remove)));
  });
}

// botões rápidos de adicionar ao carrinho
document.querySelectorAll('.product-card__quick').forEach(btn => {
  btn.addEventListener('click', () => addToCart(btn.dataset.id));
});

// favoritos
document.querySelectorAll('.product-card__wish').forEach(btn => {
  btn.addEventListener('click', () => {
    const svg = btn.querySelector('svg path');
    const isFilled = btn.classList.toggle('wished');
    if (svg) svg.setAttribute('fill', isFilled ? 'currentColor' : 'none');
    showToast(isFilled ? 'Adicionado aos favoritos' : 'Removido dos favoritos');
  });
});

// toast
const toast = document.getElementById('toast');
let toastTimer;

function showToast(msg) {
  clearTimeout(toastTimer);
  toast.textContent = msg;
  toast.classList.add('show');
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3000);
}

// newsletter
const newsletterForm = document.getElementById('newsletterForm');
newsletterForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const input = document.getElementById('emailInput');
  if (!input.value || !input.validity.valid) {
    showToast('Por favor, insira um e-mail válido.');
    return;
  }
  input.value = '';
  showToast('Obrigada! Você está na nossa lista.');
});

// scroll reveal com IntersectionObserver
const revealEls = document.querySelectorAll(
  '.section-header, .product-card, .collection-card, .manifesto__inner > *, .stat, .newsletter__inner > *'
);

revealEls.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

revealEls.forEach(el => observer.observe(el));

// inicializa o carrinho com o que estava salvo
renderCart();

// Cart state
let cartCount = 0;
const quantities = {
  VANILLA: 1,
  CHOCOLATE: 1,
  STRAWBERRY: 1,
  PASSION: 1,
  COSINESS: 1,
  INTENSITY: 1
};

// Product data
const products = [
  {
    id: 'VANILLA',
    name: 'VANILLA',
    price: 18,
    image: 'img/1.png',
    description: 'Madagascar vanilla bean infused with fresh cream and a hint of caramel.',
    isTopPick: false
  },
  {
    id: 'CHOCOLATE',
    name: 'CHOCOLATE',
    price: 14,
    image: 'img/2.png',
    description: '70% dark chocolate with cocoa nibs and sea salt flakes.',
    isTopPick: false
  },
  {
    id: 'STRAWBERRY',
    name: 'STRAWBERRY',
    price: 15,
    image: 'img/3.png',
    description: 'Sun-ripened strawberries with a whisper of fresh basil.',
    isTopPick: true
  },
  {
    id: 'PASSION',
    name: 'PASSION',
    price: 16,
    image: 'img/4.png',
    description: 'Tropical passionfruit, mango, and coconut milk swirl.',
    isTopPick: false
  },
  {
    id: 'COSINESS',
    name: 'COSINESS',
    price: 18,
    image: 'img/5.png',
    description: 'Velvety salted caramel with buttery cookie crumbles.',
    isTopPick: false
  },
  {
    id: 'INTENSITY',
    name: 'INTENSITY',
    price: 17,
    image: 'img/6.png',
    description: 'Cold-brew espresso with dark chocolate chunks.',
    isTopPick: false
  }
];

// DOM elements
const productsContainer = document.getElementById('products');
const cartCountEl = document.getElementById('cartCount');

// Render products
function renderProducts() {
  productsContainer.innerHTML = products.map(product => `
    <div class="product-card">
      ${product.isTopPick ? `<div class="top-pick">★ TOP PICK</div>` : ''}
      <img src="${product.image}" alt="${product.name}" class="product-img">
      <div class="product-info">
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <div class="price">$${product.price}</div>
        <div class="quantity-controls">
          <button class="quantity-btn" onclick="updateQuantity('${product.id}', -1)">−</button>
          <span class="quantity-display" id="qty-${product.id}">${quantities[product.id]}</span>
          <button class="quantity-btn" onclick="updateQuantity('${product.id}', 1)">+</button>
        </div>
        <button class="add-to-cart" onclick="addToCart('${product.id}')">ADD TO CART</button>
      </div>
    </div>
  `).join('');
}

// Update quantity
function updateQuantity(id, change) {
  quantities[id] = Math.max(1, quantities[id] + change);
  document.getElementById(`qty-${id}`).textContent = quantities[id];
}

// Add to cart
function addToCart(id) {
  cartCount += quantities[id];
  cartCountEl.textContent = cartCount;
  cartCountEl.style.display = cartCount > 0 ? 'flex' : 'none';
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  cartCountEl.style.display = 'none';

  // Добавляем анимированные звёздочки в DOM (опционально)
  const star1 = document.createElement('div');
  star1.className = 'star-1';
  document.body.appendChild(star1);

  const star2 = document.createElement('div');
  star2.className = 'star-2';
  document.body.appendChild(star2);
});
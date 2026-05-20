const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 2999,
    category: "electronics",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e"
  },
  {
    id: 2,
    name: "Running Shoes",
    price: 1999,
    category: "shoes",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff"
  },
  {
    id: 3,
    name: "Men T-Shirt",
    price: 799,
    category: "fashion",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"
  },
  {
    id: 4,
    name: "Smart Watch",
    price: 4999,
    category: "electronics",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30"
  }
];

const productContainer = document.getElementById('productContainer');
const cartCount = document.getElementById('cartCount');
const searchInput = document.getElementById('searchInput');

let cart = JSON.parse(localStorage.getItem('cart')) || [];

cartCount.innerText = cart.length;

function displayProducts(productList) {

  productContainer.innerHTML = '';

  productList.forEach(product => {

    const card = document.createElement('div');

    card.classList.add('product-card');

    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}">

      <div class="product-info">
        <h3>${product.name}</h3>
        <p>₹${product.price}</p>
        <button onclick="addToCart(${product.id})">
          Add to Cart
        </button>
      </div>
    `;

    productContainer.appendChild(card);
  });
}

function addToCart(id) {

  const selectedProduct = products.find(product => product.id === id);

  cart.push(selectedProduct);

  localStorage.setItem('cart', JSON.stringify(cart));

  cartCount.innerText = cart.length;

  alert('Product Added To Cart');
}

searchInput.addEventListener('keyup', () => {

  const searchValue = searchInput.value.toLowerCase();

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchValue)
  );

  displayProducts(filteredProducts);
});

const filterButtons = document.querySelectorAll('.filter-btn');
filterButtons.forEach(button => {

  button.addEventListener('click', () => {

    const category = button.dataset.category;

    if(category === 'all') {
      displayProducts(products);
    }
    else {

      const filteredProducts = products.filter(product =>
        product.category === category
      );

      displayProducts(filteredProducts);
    }
  });
});

displayProducts(products);
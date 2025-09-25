let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Update cart display on Cart or Checkout pages
function updateCart() {
  const cartItemsContainer = document.querySelector(".cart-items");
  const totalElement = document.querySelector(".total");
  if (cartItemsContainer && totalElement) {
    cartItemsContainer.innerHTML = "";
    let total = 0;
    cart.forEach((item, index) => {
      total += item.price;
      const div = document.createElement("div");
      div.classList.add("cart-item");
      div.innerHTML = `
        <span>${item.name} - $${item.price.toFixed(2)}</span>
        <button class="remove-btn" data-index="${index}">Remove</button>
      `;
      cartItemsContainer.appendChild(div);
    });
    totalElement.textContent = "Total: $" + total.toFixed(2);

    document.querySelectorAll(".remove-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        const index = e.target.dataset.index;
        cart.splice(index, 1);
        localStorage.setItem("cart", JSON.stringify(cart));
        updateCart();
        updateCartCount();
      });
    });
  }
  updateCartCount();
}

// Update cart count badge
function updateCartCount() {
  const cartCount = document.getElementById("cart-count");
  if (cartCount) {
    cartCount.textContent = cart.length;
  }
}

// Add to cart on Products page
document.querySelectorAll(".add-cart").forEach(btn => {
  btn.addEventListener("click", (e) => {
    const product = e.target.closest(".product");
    const name = product.dataset.name;
    const price = parseFloat(product.dataset.price);
    cart.push({ name, price });
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    alert(`${name} added to cart!`);
  });
});

updateCart();

// Checkout form
const checkoutForm = document.getElementById("checkoutForm");
if (checkoutForm) {
  checkoutForm.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Order placed successfully! 🎉");
    cart = [];
    localStorage.removeItem("cart");
    updateCartCount();
    window.location.href = "index.html";
  });
}
// Get search bar and all products
const searchBar = document.getElementById('search-bar');
const products = document.querySelectorAll('.product');

// Listen to input events
searchBar.addEventListener('input', (e) => {
    const searchText = e.target.value.toLowerCase();

    products.forEach(product => {
        const productName = product.dataset.name.toLowerCase();
        // Show product if name includes search text
        if (productName.includes(searchText)) {
            product.style.display = 'block';
        } else {
            product.style.display = 'none';
        }
    });
});

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartBtn = document.getElementById("cart-btn");
const cartPanel = document.getElementById("cart-panel");
const closeCart = document.getElementById("close-cart");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const cartCount = document.getElementById("cart-count");
const clearCartBtn = document.getElementById("clear-cart");

const checkoutBtn = document.getElementById("checkout-btn");
const checkoutModal = document.getElementById("checkout-modal");
const checkoutSummary = document.getElementById("checkout-summary");
const checkoutTotal = document.getElementById("checkout-total");
const cancelCheckout = document.getElementById("cancel-checkout");



// Abrir carrito
cartBtn.addEventListener("click", () => cartPanel.classList.add("open"));
// Cerrar carrito
closeCart.addEventListener("click", () => cartPanel.classList.remove("open"));

// Agregar producto
document.querySelectorAll(".add-to-cart").forEach(btn => {
  btn.addEventListener("click", () => {
    const name = btn.dataset.name;
    const price = parseInt(btn.dataset.price);
    const existing = cart.find(item => item.name === name);
    if (existing) existing.quantity++;
    else cart.push({ name, price, quantity: 1 });
    updateCart();
  });
});

// Vaciar carrito
clearCartBtn.addEventListener("click", () => { cart = []; updateCart(); });

// Actualizar carrito y localStorage
function updateCart() {
  cartItems.innerHTML = "";
  let total = 0;
  let count = 0;

  cart.forEach((item, index) => {
    const li = document.createElement("li");

    const infoDiv = document.createElement("div");
    infoDiv.classList.add("cart-item-info");
    infoDiv.textContent = `${item.name} - $${item.price} x ${item.quantity} = $${item.price * item.quantity}`;

    const actionsDiv = document.createElement("div");
    actionsDiv.classList.add("cart-item-actions");

    const minusBtn = document.createElement("button");
    minusBtn.textContent = "➖";
    minusBtn.classList.add("qty-btn");
    minusBtn.addEventListener("click", () => {
      if (item.quantity > 1) item.quantity--;
      else cart.splice(index, 1);
      updateCart();
    });

    const plusBtn = document.createElement("button");
    plusBtn.textContent = "➕";
    plusBtn.classList.add("qty-btn");
    plusBtn.addEventListener("click", () => { item.quantity++; updateCart(); });

    const removeBtn = document.createElement("button");
    removeBtn.textContent = "❌";
    removeBtn.classList.add("remove-btn");
    removeBtn.addEventListener("click", () => { cart.splice(index, 1); updateCart(); });

    actionsDiv.append(minusBtn, plusBtn, removeBtn);
    li.append(infoDiv, actionsDiv);
    cartItems.appendChild(li);

    total += item.price * item.quantity;
    count += item.quantity;
  });

  cartTotal.textContent = total;
  cartCount.textContent = count;
  localStorage.setItem("cart", JSON.stringify(cart));
}

// Inicializar carrito al cargar
updateCart();

// Checkout modal
checkoutBtn.addEventListener("click", () => {
  checkoutSummary.innerHTML = "";
  let total = 0;
  cart.forEach(item => {
    const li = document.createElement("li");
    li.textContent = `${item.name} - $${item.price} x ${item.quantity} = $${item.price * item.quantity}`;
    checkoutSummary.appendChild(li);
    total += item.price * item.quantity;
  });
  checkoutTotal.textContent = total;
  checkoutModal.style.display = "flex";
});

cancelCheckout.addEventListener("click", () => { checkoutModal.style.display = "none"; });

const whatsappOrder = document.getElementById("whatsapp-order");

if (whatsappOrder) {
  whatsappOrder.addEventListener("click", () => {
    if (cart.length === 0) {
      alert("🛒 Tu carrito está vacío.");
      return;
    }

    let message = "🛒 *Pedido desde la tienda El Olam*:%0A%0A";
    cart.forEach(item => {
      message += `• ${item.name} - $${item.price} x ${item.quantity} = $${item.price * item.quantity}%0A`;
    });
    message += `%0A💰 *Total:* $${cart.reduce((sum, i) => sum + i.price * i.quantity, 0)}`;

    window.open(`https://wa.me/573243949160?text=${message}`, "_blank");

    // Vaciar carrito después de enviar
    cart = [];
    updateCart();
    checkoutModal.style.display = "none";
  });
}
// --- Menú Responsivo ---
const menuToggle = document.getElementById("menu-toggle");
const nav = document.querySelector(".nav");

if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    const opened = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", opened);
  });

  // Cerrar menú al hacer clic en un enlace
  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

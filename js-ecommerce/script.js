// Product list (array of objects)
let products = [
  { id: 1, name: "Wireless Headphones", price: 1499, category: "Electronics" },
  { id: 2, name: "Smart Watch", price: 2999, category: "Electronics" },
  { id: 3, name: "Bluetooth Speaker", price: 1299, category: "Electronics" },
  { id: 4, name: "Men's T-Shirt", price: 499, category: "Fashion" },
  { id: 5, name: "Running Shoes", price: 1899, category: "Fashion" },
  { id: 6, name: "Backpack", price: 899, category: "Fashion" },
  { id: 7, name: "Table Lamp", price: 699, category: "Home" },
  { id: 8, name: "Coffee Mug Set", price: 399, category: "Home" }
];

// Cart (array of objects: id and quantity)
let cart = [];

try {
  let saved = localStorage.getItem("shopCart");
  if (saved) cart = JSON.parse(saved);
} catch (e) {
  cart = [];
}

function saveCart() {
  try {
    localStorage.setItem("shopCart", JSON.stringify(cart));
  } catch (e) {}
}

function findProduct(id) {
  for (let i = 0; i < products.length; i++) {
    if (products[i].id === id) return products[i];
  }
}

// Show products (with search and category filter)
function showProducts() {
  let search = document.getElementById("searchBox").value.trim().toLowerCase();
  let category = document.getElementById("categoryBox").value;
  let list = document.getElementById("productList");
  list.innerHTML = "";
  let count = 0;

  for (let i = 0; i < products.length; i++) {
    let p = products[i];
    if (category !== "All" && p.category !== category) continue;
    if (!p.name.toLowerCase().includes(search)) continue;
    count++;
    let div = document.createElement("div");
    div.className = "product";
    div.innerHTML =
      '<img src="https://placehold.co/200x150?text=' + encodeURIComponent(p.name) + '" alt="' + p.name + '">' +
      "<h3>" + p.name + "</h3>" +
      '<div class="category">' + p.category + "</div>" +
      '<div class="price">Rs. ' + p.price + "</div>" +
      '<button class="btn" onclick="addToCart(' + p.id + ')">Add to Cart</button>';
    list.appendChild(div);
  }
  if (count === 0) list.innerHTML = '<p class="empty">No products found.</p>';
}

function addToCart(id) {
  for (let i = 0; i < cart.length; i++) {
    if (cart[i].id === id) {
      cart[i].qty++;
      showCart();
      return;
    }
  }
  cart.push({ id: id, qty: 1 });
  showCart();
}

function changeQty(id, change) {
  for (let i = 0; i < cart.length; i++) {
    if (cart[i].id === id) {
      cart[i].qty += change;
      if (cart[i].qty <= 0) cart.splice(i, 1);
      break;
    }
  }
  showCart();
}

function removeItem(id) {
  for (let i = 0; i < cart.length; i++) {
    if (cart[i].id === id) {
      cart.splice(i, 1);
      break;
    }
  }
  showCart();
}

function clearCart() {
  cart = [];
  document.getElementById("orderMessage").textContent = "";
  showCart();
}

function showCart() {
  let box = document.getElementById("cartItems");
  box.innerHTML = "";
  let total = 0;
  let items = 0;

  if (cart.length === 0) {
    box.innerHTML = '<p class="empty">Your cart is empty.</p>';
  }

  for (let i = 0; i < cart.length; i++) {
    let p = findProduct(cart[i].id);
    let lineTotal = p.price * cart[i].qty;
    total += lineTotal;
    items += cart[i].qty;
    let row = document.createElement("div");
    row.className = "cart-item";
    row.innerHTML =
      "<div>" + p.name + "<br><small>Rs. " + p.price + " x " + cart[i].qty + " = Rs. " + lineTotal + "</small></div>" +
      '<div class="qty">' +
      '<button onclick="changeQty(' + p.id + ', -1)">-</button> ' + cart[i].qty +
      ' <button onclick="changeQty(' + p.id + ', 1)">+</button> ' +
      '<button class="remove" onclick="removeItem(' + p.id + ')">&times;</button></div>';
    box.appendChild(row);
  }

  document.getElementById("cartTotal").textContent = total;
  document.getElementById("cartCount").textContent = items;
  saveCart();
}

function checkout() {
  let message = document.getElementById("orderMessage");
  if (cart.length === 0) {
    message.textContent = "Your cart is empty. Add some products first.";
    return;
  }
  let total = document.getElementById("cartTotal").textContent;
  cart = [];
  showCart();
  message.textContent = "Order placed successfully! Amount paid: Rs. " + total;
}

showProducts();
showCart();

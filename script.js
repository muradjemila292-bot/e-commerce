const container = document.querySelector(".container");
const category = document.getElementById("category");
const inputValue = document.getElementById("input-value");
const searchBtn = document.getElementById("search");
const cart = document.getElementById("cart");
const badge = document.getElementById("badge");
const addBtn = document.getElementById("add-btn");
let count = Number(localStorage.getItem("cartCount")) || 0;
// let cartItems = [];
badge.textContent = count;

const renderProducts = function (arr) {
  container.innerHTML = "";
  arr.map((item) => {
    const card = document.createElement("div");
    const img = document.createElement("img");
    const name = document.createElement("h3");
    const category = document.createElement("small");
    const price = document.createElement("p");
    const btn = document.createElement("button");

    card.append(img, category, name, price, btn);
    container.append(card);

    img.setAttribute("src", item.image);
    name.textContent = item.name;
    category.textContent = item.category;
    price.textContent = "$" + item.price;
    btn.textContent = "Add to Cart";
    btn.addEventListener("click", () => {
      count++;
      badge.textContent = count;
      localStorage.setItem("cartCount", count);
      addToCart(item);
      updateBadge();
      createCounter(btn);
    });

    img.addEventListener("click", () => {
      window.location.href = `product.html?id=${item.id}`;
    });
  });
};

category.addEventListener("change", () => {
  if (category.value === "electronics") {
    renderProducts(products.filter((item) => item.category === "Electronics"));
  } else if (category.value === "shoes") {
    renderProducts(products.filter((item) => item.category === "Shoes"));
  } else if (category.value === "clothing") {
    renderProducts(products.filter((item) => item.category === "Clothing"));
  } else if (category.value === "beauty") {
    renderProducts(products.filter((item) => item.category === "Beauty"));
  } else if (category.value === "food") {
    renderProducts(products.filter((item) => item.category === "Food"));
  } else if (category.value === "home") {
    renderProducts(products.filter((item) => item.category === "Home"));
  } else {
    renderProducts(products);
  }
});

searchBtn.addEventListener("click", () => {
  const searchInput = inputValue.value.toLowerCase().trim();
  const result = products.filter((item) =>
    item.name.toLowerCase().includes(searchInput)
  );
  renderProducts(result);
});
// function createCounter(btn) {
//   const counter = document.createElement("div");
//   counter.className = "count-div";
//   let qty = 1;
//   const minus = document.createElement("button");
//   minus.textContent = "-";
//   const num = document.createElement("span");
//   num.textContent = qty;
//   const plus = document.createElement("button");
//   plus.textContent = "+";
//   counter.append(minus, num, plus);
//   btn.replaceWith(counter);
//   plus.addEventListener("click", () => {
//     qty++;
//     num.textContent = qty;
//     count++;
//     badge.textContent = count;
//     localStorage.setItem("cartCount", count);
//   });
//   minus.addEventListener("click", () => {
//     if (qty > 1) {
//       qty--;
//       num.textContent = qty;
//       count--;
//       badge.textContent = count;
//       localStorage.setItem("cartCount", count);
//     } else {
//       counter.replaceWith(btn);
//       count--;
//       badge.textContent = count;
//       localStorage.setItem("cartCount", count);
//     }
//   });
// }

renderProducts(products);

const cartPopup = document.getElementById("cart-popup");
const closeCart = document.getElementById("close-cart");
const cartItemsBox = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const confirmBtn = document.getElementById("confirm-btn");

let cartItems = JSON.parse(localStorage.getItem("cart")) || [];
updateBadge();
badge.textContent = cartItems.reduce((sum, item) => sum + item.qty, 0);

cart.addEventListener("click", () => {
  cartPopup.classList.add("show");
  renderCartPopup();
});

closeCart.addEventListener("click", () => {
  cartPopup.classList.remove("show");
});

function addToCart(product) {
  const exist = cartItems.find((p) => p.id === product.id);

  if (exist) {
    exist.qty++;
  } else {
    cartItems.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      qty: 1,
    });
  }

  saveCart();
}
function renderCartPopup() {
  cartItemsBox.innerHTML = "";
  let total = 0;

  cartItems.forEach((item) => {
    total += item.price * item.qty;

    const div = document.createElement("div");
    div.classList.add("cart-item");

    div.innerHTML = `
        <img src="${item.image}">
      <div>
        <h4>${item.name}</h4>
        <p>$${item.price}</p>
        <div class="qty-controls">
          <button class="minus">-</button>
          <span>${item.qty}</span>
          <button class="plus">+</button>
        </div>
      </div>
    `;
    cartItemsBox.append(div);

    const minus = div.querySelector(".minus");
    const plus = div.querySelector(".plus");
    confirmBtn.addEventListener("click", () => {
      cartItemsBox.innerHTML = "";
      total = 0;
    });
    plus.addEventListener("click", () => {
      item.qty++;
      saveCart();
      updateBadge();
      renderCartPopup();
    });

    minus.addEventListener("click", () => {
      if (item.qty > 1) {
        item.qty--;
      } else {
        cartItems = cartItems.filter((i) => i.id !== item.id);
      }
      saveCart();
      updateBadge();
      renderCartPopup();
    });
  });

  cartTotal.textContent = total.toFixed(2);
}

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cartItems));
}

function updateBadge() {
  badge.textContent = cartItems.reduce((sum, i) => sum + i.qty, 0);
}

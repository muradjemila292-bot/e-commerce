const params = new URLSearchParams(window.location.search);
const productId = parseInt(params.get("id"));

const product = products.find((p) => p.id === productId);

const badge = document.getElementById("badge");
const proDetail = document.getElementById("product-detail");

let count = Number(localStorage.getItem("cartCount")) || 0;
badge.textContent = count;
if (product) {
  document.getElementById("product-img").src = product.image;
  document.getElementById("pro-category").textContent = product.category;
  document.getElementById("pro-name").textContent = product.name;
  document.getElementById("pro-price").textContent = "$" + product.price;
  document.getElementById("pro-desc").textContent = product.description;
} else {
  proDetail.innerHTML = "<h2>Product not found</h2>";
}
document.getElementById("add-to-cart").addEventListener("click", () => {
  count++;
  badge.textContent = count;
  localStorage.setItem("cartCount", count);
});

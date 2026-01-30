let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(product) {
  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Product added to cart");
}

function displayCart() {
  const cartDiv = document.getElementById("cart");
  const totalDiv = document.getElementById("total");
  if (!cartDiv) return;

  cartDiv.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;
    cartDiv.innerHTML += `
      <p>
        ${item.name} - Rs ${item.price}
        <button onclick="removeItem(${index})">❌</button>
      </p>
    `;
  });

  totalDiv.innerText = "Total: Rs " + total;
}

function removeItem(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
}

displayCart();

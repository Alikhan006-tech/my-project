// LOAD PRODUCTS ON SHOP PAGE
if (document.getElementById("product-list")) {
    fetch("data/products.json")
        .then(res => res.json())
        .then(products => {
            const container = document.getElementById("product-list");

            products.forEach(product => {
                container.innerHTML += `
                    <div class="product-card">
                        <img src="${product.image}">
                        <h3>${product.name}</h3>
                        <p>Rs. ${product.price}</p>
                        <button onclick="viewProduct(${product.id})">View</button>
                    </div>
                `;
            });
        });
}

// VIEW PRODUCT
function viewProduct(id) {
    localStorage.setItem("selectedProduct", id);
    window.location.href = "product.html";
}

// SINGLE PRODUCT PAGE
if (document.getElementById("product-details")) {
    fetch("data/products.json")
        .then(res => res.json())
        .then(products => {
            const id = localStorage.getItem("selectedProduct");
            const product = products.find(p => p.id == id);

            document.getElementById("product-details").innerHTML = `
                <img src="${product.image}">
                <div>
                    <h2>${product.name}</h2>
                    <p>${product.description}</p>
                    <h3>Rs. ${product.price}</h3>
                    <button onclick="addToCart(${product.id})">Add to Cart</button>
                </div>
            `;
        });
}

// ADD TO CART
function addToCart(id) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(id);
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Product added to cart!");
}

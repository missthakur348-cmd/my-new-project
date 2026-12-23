const products = [
    {
        id: 1,
        name: "Women's Stylish Dress",
        price: 899,
        image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=500"
    },
    {
        id: 2,
        name: "Men's Fashion Shirt",
        price: 699,
        image: "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=500"
    },
    {
        id: 3,
        name: "Stylish Handbag",
        price: 1199,
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500"
    },
    {
        id: 4,
        name: "Fashion Shoes",
        price: 1499,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    },
    {
        id: 5,
        name: "Women's Sunglasses",
        price: 499,
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500"
    },
    {
        id: 6,
        name: "Classic Watch",
        price: 999,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
    }
];

let cart = [];

function displayProducts(items) {
    const productList = document.getElementById("product-list");

    if (items.length === 0) {
        productList.innerHTML = "<p>No products found.</p>";
        return;
    }

    productList.innerHTML = items.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>₹${product.price}</p>
            <button onclick="addToCart(${product.id})">
                Add to Cart
            </button>
        </div>
    `).join("");
}

function addToCart(id) {
    const product = products.find(item => item.id === id);
    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({...product, quantity: 1});
    }

    updateCart();
    alert(product.name + " added to cart!");
}

function updateCart() {
    const cartItems = document.getElementById("cart-items");
    const cartCount = document.getElementById("cart-count");
    const totalElement = document.getElementById("total");

    let total = 0;
    let count = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = "Your cart is empty.";
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div>
                ${item.name} - ₹${item.price}
                <br>
                Quantity:
                <button onclick="changeQuantity(${item.id}, -1)">−</button>
                ${item.quantity}
                <button onclick="changeQuantity(${item.id}, 1)">+</button>
                <button onclick="removeItem(${item.id})">Remove</button>
            </div>
        `).join("");
    }

    cart.forEach(item => {
        total += item.price * item.quantity;
        count += item.quantity;
    });

    cartCount.innerText = count;
    totalElement.innerText = "Total: ₹" + total;
}

function changeQuantity(id, amount) {
    const item = cart.find(product => product.id === id);

    if (item) {
        item.quantity += amount;

        if (item.quantity <= 0) {
            removeItem(id);
        } else {
            updateCart();
        }
    }
}

function removeItem(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
}

function searchProducts() {
    const searchValue = document
        .getElementById("search")
        .value.toLowerCase();

    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchValue)
    );

    displayProducts(filteredProducts);
}

function showCart() {
    document.getElementById("cart").scrollIntoView({
        behavior: "smooth"
    });
}

function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert("Thank you for shopping at Fashion Hub! This is a demo store. Online orders are not connected yet.");
}

displayProducts(products);
updateCart();
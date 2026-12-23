const products = [
    {
        id: 1,
        name: "Floral Summer Dress",
        category: "Dresses",
        price: 1299,
        image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=500"
    },
    {
        id: 2,
        name: "Elegant Pink Kurti",
        category: "Kurtis",
        price: 899,
        image: "https://images.unsplash.com/photo-1583391733956-6c78276477e1?w=500"
    },
    {
        id: 3,
        name: "Designer Saree",
        category: "Sarees",
        price: 1999,
        image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=500"
    },
    {
        id: 4,
        name: "Stylish Handbag",
        category: "Bags",
        price: 1499,
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500"
    },
    {
        id: 5,
        name: "Elegant Heels",
        category: "Footwear",
        price: 1199,
        image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=500"
    },
    {
        id: 6,
        name: "Fashion Necklace",
        category: "Jewellery",
        price: 599,
        image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=500"
    },
    {
        id: 7,
        name: "Party Wear Dress",
        category: "Dresses",
        price: 1799,
        image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=500"
    },
    {
        id: 8,
        name: "Traditional Kurti",
        category: "Kurtis",
        price: 999,
        image: "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?w=500"
    }
];

// Load saved data
function loadData(key) {
    try {
        return JSON.parse(localStorage.getItem(key)) || [];
    } catch {
        return [];
    }
}

let cart = loadData("fashionHubCart");
let wishlist = loadData("fashionHubWishlist");

let currentProducts = [...products];

// Display products
function displayProducts(items) {
    const list = document.getElementById("product-list");

    if (items.length === 0) {
        list.innerHTML = "<p>No products found.</p>";
        return;
    }

    list.innerHTML = items.map(product => `
        <div class="product-card">
            <img
                src="${product.image}"
                alt="${product.name}"
                loading="lazy"
            >

            <h3>${product.name}</h3>
            <p class="category-name">${product.category}</p>
            <p class="price">₹${product.price}</p>

            <button onclick="addToCart(${product.id})">
                Add to Cart
            </button>

            <button
                class="wishlist-btn"
                onclick="toggleWishlist(${product.id})"
            >
                ${wishlist.includes(product.id) ? "❤️ Saved" : "♡ Wishlist"}
            </button>
        </div>
    `).join("");
}

// Save cart and wishlist
function saveData() {
    localStorage.setItem("fashionHubCart", JSON.stringify(cart));
    localStorage.setItem("fashionHubWishlist", JSON.stringify(wishlist));
}

// Add product to cart
function addToCart(id) {
    const product = products.find(p => p.id === id);
    const item = cart.find(p => p.id === id);

    if (item) {
        item.quantity++;
    } else {
        cart.push({...product, quantity: 1});
    }

    updateCart();
    alert(product.name + " added to your cart!");
}

// Update cart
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
            <div class="cart-item">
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

    saveData();
}

// Change quantity
function changeQuantity(id, amount) {
    const item = cart.find(p => p.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        removeItem(id);
    } else {
        updateCart();
    }
}

// Remove product
function removeItem(id) {
    cart = cart.filter(p => p.id !== id);
    updateCart();
}

// Wishlist
function toggleWishlist(id) {
    if (wishlist.includes(id)) {
        wishlist = wishlist.filter(item => item !== id);
    } else {
        wishlist.push(id);
    }

    saveData();
    displayProducts(currentProducts);
    displayWishlist();
}

// Display wishlist
function displayWishlist() {
    const area = document.getElementById("wishlist-items");

    if (!area) return;

    const saved = products.filter(p => wishlist.includes(p.id));

    area.innerHTML = saved.length
        ? saved.map(p => `
            <p>${p.name} — ₹${p.price}</p>
        `).join("")
        : "Your wishlist is empty.";
}

function showWishlist() {
    document.getElementById("wishlist").scrollIntoView({
        behavior: "smooth"
    });
}

// Search
function searchProducts() {
    applyFilters();
}

// Category filter
function filterProducts() {
    applyFilters();
}

// Search + category + sort
function applyFilters() {
    const search = document.getElementById("search").value.toLowerCase();
    const category = document.getElementById("category").value;
    const sort = document.getElementById("sort").value;

    currentProducts = products.filter(p => {
        const matchesSearch =
            p.name.toLowerCase().includes(search) ||
            p.category.toLowerCase().includes(search);

        const matchesCategory =
            category === "All" || p.category === category;

        return matchesSearch && matchesCategory;
    });

    if (sort === "low") {
        currentProducts.sort((a, b) => a.price - b.price);
    }

    if (sort === "high") {
        currentProducts.sort((a, b) => b.price - a.price);
    }

    displayProducts(currentProducts);
}

// Sort
function sortProducts() {
    applyFilters();
}

// Show cart
function showCart() {
    document.getElementById("cart").scrollIntoView({
        behavior: "smooth"
    });
}

// Demo checkout
function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert(
        "Thank you for shopping at Fashion Hub! " +
        "This is a demo website. Real orders and payments " +
        "are not connected yet."
    );
}

// Start website
displayProducts(products);
updateCart();
displayWishlist();
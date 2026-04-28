// Product Database with EMOJI images (works instantly!)
const products = [
    { id: 1, name: "Canon EOS R5", price: 3899, category: "camera", image: "", description: "45MP Full-frame Mirrorless Camera", emoji: "📷" },
    { id: 2, name: "Sony A7 III", price: 1999, category: "camera", image: "", description: "24MP Mirrorless Camera", emoji: "📸" },
    { id: 3, name: "Canon 24-70mm Lens", price: 2299, category: "lens", image: "", description: "Professional Zoom Lens", emoji: "🔍" },
    { id: 4, name: "Sony 50mm Lens", price: 498, category: "lens", image: "", description: "Portrait Prime Lens", emoji: "👁️" },
    { id: 5, name: "Professional Tripod", price: 149, category: "accessory", image: "", description: "Carbon Fiber Tripod", emoji: "🦶" },
    { id: 6, name: "Camera Bag", price: 89, category: "accessory", image: "", description: "Waterproof Camera Backpack", emoji: "🎒" }
];

// Cart array
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateAllCartCounts();
}

// Update cart count on all pages
function updateAllCartCounts() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.querySelectorAll('#cartCount, #cartCount2, #cartCount3, #cartCount4, #cartCount5').forEach(el => {
        if(el) el.innerText = totalItems;
    });
}

// Add to cart function
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if(existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    saveCart();
    alert(`${product.name} added to cart!`);
}

// Get colored background based on product
function getProductColor(productId) {
    const colors = [
        'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
        'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
        'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
        'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)'
    ];
    return colors[(productId - 1) % colors.length];
}

// Display featured products on homepage
function displayFeaturedProducts() {
    const container = document.getElementById('featuredProducts');
    if(container) {
        const featured = products.slice(0, 3);
        container.innerHTML = featured.map(product => `
            <div class="product-card">
                <div style="background: ${getProductColor(product.id)}; height: 200px; display: flex; align-items: center; justify-content: center; border-radius: 8px;">
                    <span style="font-size: 80px;">${product.emoji}</span>
                </div>
                <h3>${product.name}</h3>
                <p>$${product.price}</p>
                <button class="btn" onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
        `).join('');
    }
}

// Display all products
function displayAllProducts() {
    const container = document.getElementById('allProducts');
    if(container) {
        container.innerHTML = products.map(product => `
            <div class="product-card">
                <div style="background: ${getProductColor(product.id)}; height: 200px; display: flex; align-items: center; justify-content: center; border-radius: 8px;">
                    <span style="font-size: 80px;">${product.emoji}</span>
                </div>
                <h3>${product.name}</h3>
                <p>$${product.price}</p>
                <p><small>${product.description}</small></p>
                <button class="btn" onclick="addToCart(${product.id})">Add to Cart</button>
                <button class="btn" style="background:#666; margin-top:10px;" onclick="viewProduct(${product.id})">View Details</button>
            </div>
        `).join('');
    }
}

// View product details
function viewProduct(productId) {
    window.location.href = `product-detail.html?id=${productId}`;
}

// Display cart items
function displayCart() {
    const container = document.getElementById('cartItems');
    const totalContainer = document.getElementById('cartTotal');
    
    if(container && totalContainer) {
        if(cart.length === 0) {
            container.innerHTML = '<p style="text-align:center; padding:40px;">Your cart is empty. <a href="products.html">Shop now</a></p>';
            totalContainer.innerHTML = '';
            return;
        }
        
        container.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div>
                    <strong>${item.name}</strong><br>
                    $${item.price} x ${item.quantity}
                </div>
                <div>
                    <button class="btn" style="background:#ccc; margin-right:10px;" onclick="updateQuantity(${item.id}, ${item.quantity - 1})">-</button>
                    <span style="margin:0 10px;">${item.quantity}</span>
                    <button class="btn" style="background:#ccc; margin-left:10px;" onclick="updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
                    <button class="btn" style="background:#dc3545; margin-left:10px;" onclick="removeFromCart(${item.id})">Remove</button>
                </div>
            </div>
        `).join('');
        
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        totalContainer.innerHTML = `<h3>Total: $${total.toFixed(2)}</h3>`;
    }
}

// Update quantity
function updateQuantity(productId, newQuantity) {
    if(newQuantity <= 0) {
        removeFromCart(productId);
        return;
    }
    
    const item = cart.find(i => i.id === productId);
    if(item) {
        item.quantity = newQuantity;
        saveCart();
        displayCart();
    }
}

// Remove from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    displayCart();
}

// Checkout function
function checkout() {
    if(cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    alert('Thank you for your purchase! Your order has been placed.');
    cart = [];
    saveCart();
    displayCart();
}

// Send message function
function sendMessage() {
    const name = document.getElementById('nameInput')?.value;
    const email = document.getElementById('emailInput')?.value;
    const message = document.getElementById('msgInput')?.value;
    
    if(name && email && message) {
        alert(`Thank you ${name}! We'll get back to you soon.`);
        document.getElementById('nameInput').value = '';
        document.getElementById('emailInput').value = '';
        document.getElementById('msgInput').value = '';
    } else {
        alert('Please fill all fields.');
    }
}

// Get product detail from URL parameter and display
function displayProductDetail() {
    const container = document.getElementById('productDetail');
    if(container) {
        const urlParams = new URLSearchParams(window.location.search);
        const productId = parseInt(urlParams.get('id'));
        const product = products.find(p => p.id === productId);
        
        if(product) {
            container.innerHTML = `
                <div class="product-card" style="max-width:600px; margin:0 auto;">
                    <div style="background: ${getProductColor(product.id)}; height: 300px; display: flex; align-items: center; justify-content: center; border-radius: 12px;">
                        <span style="font-size: 120px;">${product.emoji}</span>
                    </div>
                    <h2>${product.name}</h2>
                    <p style="font-size:28px; color:#ff6b35; font-weight:bold;">$${product.price}</p>
                    <p style="font-size:18px; margin:20px 0;">${product.description}</p>
                    <button class="btn" onclick="addToCart(${product.id})">Add to Cart</button>
                    <a href="products.html" class="btn" style="background:#666; margin-left:10px; text-decoration:none;">Back to Products</a>
                </div>
            `;
        } else {
            container.innerHTML = '<p style="text-align:center;">Product not found. <a href="products.html">Browse Products</a></p>';
        }
    }
}

// Initialize based on current page
document.addEventListener('DOMContentLoaded', () => {
    updateAllCartCounts();
    displayFeaturedProducts();
    displayAllProducts();
    displayCart();
    displayProductDetail();
});
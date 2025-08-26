// Menu Data
const menuItems = [
    {
        id: 1,
        name: "Crispy Calamari",
        description: "Lightly battered and fried served with marinara sauce",
        price: 12.99,
        category: "starters",
        image: "https://images.unsplash.com/photo-1551504734-b464e32a163a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8Y2FsYW1hcmklMjBmb29kfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60"
    },
    {
        id: 2,
        name: "Garlic Bread",
        description: "Toasted bread with garlic butter and herbs",
        price: 6.99,
        category: "starters",
        image: "https://images.unsplash.com/photo-1573140247634-2d3c20213ac9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Z2FybGljJTIwYnJlYWR8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60"
    },
    {
        id: 3,
        name: "Grilled Salmon",
        description: "Atlantic salmon with lemon butter sauce and seasonal vegetables",
        price: 24.99,
        category: "mains",
        image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8c2FsbW9uJTIwZm9vZHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60"
    },
    {
        id: 4,
        name: "Beef Burger",
        description: "8oz beef patty with lettuce, tomato, and secret sauce",
        price: 16.99,
        category: "mains",
        image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGJ1cmdlcnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60"
    },
    {
        id: 5,
        name: "Vegetable Pasta",
        description: "Fresh pasta with seasonal vegetables in a light tomato sauce",
        price: 18.99,
        category: "mains",
        image: "https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8cGFzdGElMjB2ZWdldGFibGV8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60"
    },
    {
        id: 6,
        name: "Chocolate Lava Cake",
        description: "Warm chocolate cake with a molten center, served with vanilla ice cream",
        price: 8.99,
        category: "desserts",
        image: "https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2hvY29sYXRlJTIwbGF2YSUyMGNha2V8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60"
    },
    {
        id: 7,
        name: "Cheesecake",
        description: "New York style cheesecake with berry compote",
        price: 7.99,
        category: "desserts",
        image: "https://images.unsplash.com/photo-1535920527002-b35e967eebf1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGNoZWVzZWNha2V8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60"
    },
    {
        id: 8,
        name: "Fresh Lemonade",
        description: "Freshly squeezed lemons with a hint of mint",
        price: 4.99,
        category: "drinks",
        image: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGxlbW9uYWRlfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60"
    },
    {
        id: 9,
        name: "Craft Beer",
        description: "Local craft beer selection (ask your server for options)",
        price: 7.99,
        category: "drinks",
        image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y3JhZnQlMjBiZWVyfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60"
    }
];

// DOM Elements
const menuItemsContainer = document.querySelector('.menu-items');
const tabButtons = document.querySelectorAll('.tab-btn');
const cartItemsContainer = document.querySelector('.cart-items');
const cartCount = document.getElementById('cart-count');
const subtotalElement = document.getElementById('subtotal');
const taxElement = document.getElementById('tax');
const totalElement = document.getElementById('total');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navMenu = document.getElementById('navMenu');

// Cart State
let cart = [];

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    renderMenuItems('all');
    setupEventListeners();
    generateQRCode();
    updateCart();
});

// Render menu items based on category
function renderMenuItems(category) {
    menuItemsContainer.innerHTML = '';
    
    const filteredItems = category === 'all' 
        ? menuItems 
        : menuItems.filter(item => item.category === category);
    
    filteredItems.forEach(item => {
        const menuItemElement = document.createElement('div');
        menuItemElement.classList.add('menu-item');
        menuItemElement.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <div class="item-content">
                <h3>${item.name}</h3>
                <p>${item.description}</p>
                <span class="price">$${item.price.toFixed(2)}</span>
                <button class="add-to-cart" data-id="${item.id}">Add to Cart</button>
            </div>
        `;
        menuItemsContainer.appendChild(menuItemElement);
    });
}

// Set up event listeners
function setupEventListeners() {
    // Tab buttons
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            tabButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            renderMenuItems(this.dataset.category);
        });
    });

    // Add to cart buttons (delegation)
    menuItemsContainer.addEventListener('click', function(e) {
        if (e.target.classList.contains('add-to-cart')) {
            const itemId = parseInt(e.target.dataset.id);
            addToCart(itemId);
        }
    });

    // Cart item buttons (delegation)
    cartItemsContainer.addEventListener('click', function(e) {
        if (e.target.classList.contains('quantity-btn') || e.target.classList.contains('remove-item')) {
            const itemId = parseInt(e.target.closest('.cart-item').dataset.id);
            
            if (e.target.classList.contains('increase')) {
                updateQuantity(itemId, 1);
            } else if (e.target.classList.contains('decrease')) {
                updateQuantity(itemId, -1);
            } else if (e.target.classList.contains('remove-item')) {
                removeFromCart(itemId);
            }
        }
    });

    // Mobile menu button
    mobileMenuBtn.addEventListener('click', function() {
        navMenu.classList.toggle('show');
    });

    // Checkout button
    document.querySelector('.checkout-btn').addEventListener('click', function() {
        if (cart.length > 0) {
            alert('Order placed successfully! Your food will be prepared shortly.');
            cart = [];
            updateCart();
        } else {
            alert('Your cart is empty. Please add some items before checking out.');
        }
    });
}

// Generate QR Code
function generateQRCode() {
    // In a real application, this would be the URL of your restaurant's ordering page
    const qrUrl = window.location.href;
    
    new QRCode(document.getElementById("qrcode"), {
        text: qrUrl,
        width: 200,
        height: 200,
        colorDark : "#000000",
        colorLight : "#ffffff",
        correctLevel : QRCode.CorrectLevel.H
    });
}

// Add item to cart
function addToCart(itemId) {
    const item = menuItems.find(menuItem => menuItem.id === itemId);
    const existingItem = cart.find(cartItem => cartItem.id === itemId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...item,
            quantity: 1
        });
    }
    
    updateCart();
    
    // Show confirmation
    const confirmation = document.createElement('div');
    confirmation.textContent = `${item.name} added to cart!`;
    confirmation.style.position = 'fixed';
    confirmation.style.bottom = '20px';
    confirmation.style.right = '20px';
    confirmation.style.backgroundColor = 'var(--primary)';
    confirmation.style.color = 'white';
    confirmation.style.padding = '10px 20px';
    confirmation.style.borderRadius = '5px';
    confirmation.style.zIndex = '1000';
    confirmation.style.boxShadow = '0 3px 10px rgba(0, 0, 0, 0.2)';
    
    document.body.appendChild(confirmation);
    
    setTimeout(() => {
        confirmation.style.opacity = '0';
        confirmation.style.transition = 'opacity 0.5s';
        setTimeout(() => document.body.removeChild(confirmation), 500);
    }, 2000);
}

// Update item quantity
function updateQuantity(itemId, change) {
    const item = cart.find(item => item.id === itemId);
    
    if (item) {
        item.quantity += change;
        
        if (item.quantity <= 0) {
            removeFromCart(itemId);
        } else {
            updateCart();
        }
    }
}

// Remove item from cart
function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    updateCart();
}

// Update cart UI
function updateCart() {
    cartItemsContainer.innerHTML = '';
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-cart-message">Your cart is empty. Start adding some delicious items!</p>';
        cartCount.textContent = '0 items';
        subtotalElement.textContent = '$0.00';
        taxElement.textContent = '$0.00';
        totalElement.textContent = '$0.00';
        return;
    }
    
    let totalCount = 0;
    let subtotal = 0;
    
    cart.forEach(item => {
        totalCount += item.quantity;
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;
        
        const cartItemElement = document.createElement('div');
        cartItemElement.classList.add('cart-item');
        cartItemElement.dataset.id = item.id;
        cartItemElement.innerHTML = `
            <div class="item-info">
                <img src="${item.image}" alt="${item.name}">
                <div class="item-details">
                    <h3>${item.name}</h3>
                    <p>$${item.price.toFixed(2)} each</p>
                </div>
            </div>
            <div class="item-quantity">
                <button class="quantity-btn decrease">-</button>
                <span class="quantity">${item.quantity}</span>
                <button class="quantity-btn increase">+</button>
            </div>
            <div class="item-price">$${itemTotal.toFixed(2)}</div>
            <button class="remove-item"><i class="fas fa-trash"></i></button>
        `;
        
        cartItemsContainer.appendChild(cartItemElement);
    });
    
    const tax = subtotal * 0.08;
    const total = subtotal + tax;
    
    cartCount.textContent = `${totalCount} ${totalCount === 1 ? 'item' : 'items'}`;
    subtotalElement.textContent = `$${subtotal.toFixed(2)}`;
    taxElement.textContent = `$${tax.toFixed(2)}`;
    totalElement.textContent = `$${total.toFixed(2)}`;
}
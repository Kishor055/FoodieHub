// Global variables
let currentUser = null; // Stores the logged-in user object
let cart = []; // Array to store items in the cart [{ name, price, quantity }]

// DOM elements
const authModal = document.getElementById('authModal');
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const loginBtn = document.getElementById('loginBtn');
const registerBtn = document.getElementById('registerBtn');
const logoutBtn = document.getElementById('logoutBtn');
const welcomeMessage = document.getElementById('welcomeMessage');
const cartCountSpan = document.getElementById('cartCount');

// New DOM elements for Cart Modal
const cartModal = document.getElementById('cartModal');
const cartItemsList = document.getElementById('cartItemsList');
const cartTotalSpan = document.getElementById('cartTotal');

// --- Initialization on page load ---
document.addEventListener('DOMContentLoaded', () => {
    loadCurrentUser();
    updateCartDisplay(); // Initialize cart count display
});

// --- User Authentication Functions ---
function loadCurrentUser() {
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
        currentUser = JSON.parse(storedUser);
        updateAuthUI();
    }
}

function saveCurrentUser() {
    if (currentUser) {
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
    } else {
        localStorage.removeItem('currentUser');
    }
}

function updateAuthUI() {
    if (currentUser) {
        loginBtn.classList.add('hidden');
        registerBtn.classList.add('hidden');
        logoutBtn.classList.remove('hidden');
        welcomeMessage.textContent = `Welcome, ${currentUser.username}!`;
        welcomeMessage.classList.remove('hidden');
    } else {
        loginBtn.classList.remove('hidden');
        registerBtn.classList.remove('hidden');
        logoutBtn.classList.add('hidden');
        welcomeMessage.classList.add('hidden');
    }
}

function showAuthModal() {
    authModal.classList.remove('hidden');
}

function hideAuth() {
    authModal.classList.add('hidden');
    document.getElementById('loginUsername').value = '';
    document.getElementById('loginPassword').value = '';
    document.getElementById('registerUsername').value = '';
    document.getElementById('registerEmail').value = '';
    document.getElementById('registerPassword').value = '';
}

function showLogin() {
    loginForm.classList.remove('hidden');
    registerForm.classList.add('hidden');
    showAuthModal();
}

function showRegister() {
    loginForm.classList.add('hidden');
    registerForm.classList.remove('hidden');
    showAuthModal();
}

function loginUser() {
    const username = document.getElementById('loginUsername').value.trim();
    const password = document.getElementById('loginPassword').value.trim();

    if (!username || !password) {
        alert('Please enter both username and password.');
        return;
    }

    const users = JSON.parse(localStorage.getItem('users')) || [];
    const foundUser = users.find(u => u.username === username && u.password === password);

    if (foundUser) {
        currentUser = foundUser;
        saveCurrentUser();
        updateAuthUI();
        hideAuth();
        alert('Login successful!');
    } else {
        alert('Invalid username or password. Please try again.');
    }
}

function registerUser() {
    const username = document.getElementById('registerUsername').value.trim();
    const email = document.getElementById('registerEmail').value.trim();
    const password = document.getElementById('registerPassword').value.trim();

    if (!username || !email || !password) {
        alert('All fields are required for registration.');
        return;
    }

    let users = JSON.parse(localStorage.getItem('users')) || [];

    if (users.some(u => u.username === username)) {
        alert('Username already exists. Please choose a different one.');
        return;
    }

    if (users.some(u => u.email === email)) {
        alert('Email already registered. Please use a different email or login.');
        return;
    }

    const newUser = { username, email, password };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));

    currentUser = newUser;
    saveCurrentUser();
    updateAuthUI();
    hideAuth();
    alert('Registration successful! You are now logged in.');
}

function logoutUser() {
    currentUser = null;
    saveCurrentUser();
    updateAuthUI();
    alert('You have been logged out.');
    cart = [];
    updateCartDisplay();
    renderCartItems();
}

// --- Cart Functions ---
function addToCart(itemName, itemPrice) {
    const existingItem = cart.find(item => item.name === itemName);
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ name: itemName, price: itemPrice, quantity: 1 });
    }
    updateCartDisplay();
    alert(`${itemName} added to cart!`);
    renderCartItems();
}

function updateCartDisplay() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountSpan.textContent = totalItems;
}

function showCart() {
    cartModal.classList.remove('hidden');
    renderCartItems();
}

function hideCart() {
    cartModal.classList.add('hidden');
}

function renderCartItems() {
    cartItemsList.innerHTML = '';

    if (cart.length === 0) {
        cartItemsList.innerHTML = '<p class="empty-cart-message">Your cart is empty.</p>';
        cartTotalSpan.textContent = '₹0';
        return;
    }

    let total = 0;
    cart.forEach((item, index) => {
        const itemElement = document.createElement('div');
        itemElement.classList.add('cart-item');
        itemElement.innerHTML = `
            <div class="cart-item-details">
                <span class="item-name">${item.name}</span>
                <span class="item-quantity">x${item.quantity}</span>
                <span class="item-price">₹${item.price * item.quantity}</span>
            </div>
            <button class="remove-item-btn" onclick="removeItem(${index})">Remove</button>
        `;
        cartItemsList.appendChild(itemElement);
        total += item.price * item.quantity;
    });

    cartTotalSpan.textContent = `₹${total}`;
}

function removeItem(index) {
    if (index > -1 && index < cart.length) {
        cart.splice(index, 1);
        updateCartDisplay();
        renderCartItems();
        alert('Item removed from cart!');
    }
}

function clearCart() {
    if (cart.length === 0) {
        alert('Cart is already empty!');
        return;
    }
    if (confirm('Are you sure you want to clear your cart?')) {
        cart = [];
        updateCartDisplay();
        renderCartItems();
        alert('Cart cleared!');
    }
}

// ✅ Updated Checkout with Print
function checkout() {
    if (cart.length === 0) {
        alert('Your cart is empty. Please add items before checking out.');
        return;
    }

    let receiptWindow = window.open('', '_blank');
    receiptWindow.document.write(`
        <html>
        <head>
            <title>FoodieHub - Receipt</title>
            <style>
                body {
                    font-family: 'Segoe UI', sans-serif;
                    padding: 20px;
                    line-height: 1.6;
                    color: #333;
                }
                h2 {
                    text-align: center;
                    color: #ff5722;
                }
                table {
                    width: 100%;
                    border-collapse: collapse;
                    margin-top: 20px;
                }
                th, td {
                    border: 1px solid #ccc;
                    padding: 8px;
                    text-align: left;
                }
                th {
                    background-color: #f8f8f8;
                }
                .total {
                    font-weight: bold;
                    text-align: right;
                    margin-top: 20px;
                }
            </style>
        </head>
        <body>
            <h2>FoodieHub - Order Receipt</h2>
            <p><strong>Customer:</strong> ${currentUser ? currentUser.username : 'Guest'}</p>
            <p><strong>Date:</strong> ${new Date().toLocaleString()}</p>
            <table>
                <thead>
                    <tr>
                        <th>Item</th>
                        <th>Quantity</th>
                        <th>Unit Price</th>
                        <th>Subtotal</th>
                    </tr>
                </thead>
                <tbody>
                    ${cart.map(item => `
                        <tr>
                            <td>${item.name}</td>
                            <td>${item.quantity}</td>
                            <td>₹${item.price}</td>
                            <td>₹${item.price * item.quantity}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
            <p class="total">Total: ₹${cart.reduce((sum, item) => sum + item.price * item.quantity, 0)}</p>
            <p style="text-align:center;">Thank you for ordering from FoodieHub!</p>
            <script>
                window.print();
                setTimeout(() => window.close(), 1000);
            </script>
        </body>
        </html>
    `);
    receiptWindow.document.close();

    cart = [];
    updateCartDisplay();
    renderCartItems();
    hideCart();
}

// State Management
let cart = [];

// 1. Initialize Cart on Load
document.addEventListener('DOMContentLoaded', () => {
    // Check LocalStorage
    const savedCart = localStorage.getItem('snackzilla_cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }
    
    updateCartUI(); // This sets the badge immediately on load
    
    // Attach Event Listeners to Close Button & Overlay
    const closeBtn = document.getElementById('close-cart');
    const overlay = document.getElementById('cart-overlay');

    if (closeBtn) closeBtn.addEventListener('click', toggleCart);
    if (overlay) overlay.addEventListener('click', toggleCart);
});

// 2. Toggle Cart Drawer
function toggleCart() {
    const drawer = document.getElementById('cart-drawer');
    const overlay = document.getElementById('cart-overlay');
    
    drawer.classList.toggle('open');
    
    if (drawer.classList.contains('open')) {
        overlay.classList.remove('hidden');
    } else {
        overlay.classList.add('hidden');
    }
}

// 3. Add to Cart (With Animation & Pre-Order Logic)
function addToCart(id, btnElement, isPreOrder = false) {
    
    // --- TIME GUARD CLAUSE (Updated for Pre-Orders) ---
    const now = new Date();
    const hour = now.getHours();
    const isShopOpen = (hour >= 8 && hour < 17); // 8am to 5pm

    // If shop is closed AND it's NOT a pre-order, show the alert
    if (!isShopOpen && !isPreOrder) {
        alert("The Kitchen is currently closed! Check the status bar.");
        return;
    }

    // Find the item
    const item = menuData.find(product => product.id === id);
    if (!item) return;

    // --- EXECUTE ANIMATION (The WOW Part) ---
    if (btnElement) {
        runFlyingAnimation(btnElement, item.image);
        
        // Button Feedback
        const originalText = btnElement.innerText;
        btnElement.innerText = "ADDED 🦖";
        btnElement.classList.add('btn-success');
        setTimeout(() => {
            btnElement.innerText = originalText;
            btnElement.classList.remove('btn-success');
        }, 1000);
    }

    // Check if already in cart
    const existingItem = cart.find(cartItem => cartItem.id === id);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: item.id,
            name: item.name,
            price: item.price,
            image: item.image,
            quantity: 1,
            type: isPreOrder ? 'PRE-ORDER' : 'Standard' // Track order type
        });
    }

    // Save & Update
    saveCart();
    updateCartUI();
}

// 4. Remove / Update Quantity
function updateItemQuantity(id, change) {
    const itemIndex = cart.findIndex(item => item.id === id);
    
    if (itemIndex > -1) {
        cart[itemIndex].quantity += change;

        // If quantity drops to 0, remove it
        if (cart[itemIndex].quantity <= 0) {
            cart.splice(itemIndex, 1);
        }
    }
    
    saveCart();
    updateCartUI();
}

// 5. Save to LocalStorage
function saveCart() {
    localStorage.setItem('snackzilla_cart', JSON.stringify(cart));
}

// 6. Render the Cart HTML & Update Badge
function updateCartUI() {
    const container = document.getElementById('cart-items-container');
    const totalEl = document.getElementById('cart-total-price');
    const checkoutBtn = document.getElementById('checkout-btn');

    // Calculate Totals
    let total = 0;
    let totalCount = 0;

    // Loop through cart to calculate stats
    cart.forEach(item => {
        total += item.price * item.quantity;
        totalCount += item.quantity;
    });

    // Handle Empty Cart State
    if (cart.length === 0) {
        if (container) {
            container.innerHTML = `
                <div class="empty-cart-msg">
                    <p>Your belly is empty.</p>
                    <p style="font-size: 3rem; margin: 10px 0;">🦕</p>
                    <p>Feed the Beast!</p>
                </div>
            `;
        }
        if (checkoutBtn) {
            checkoutBtn.disabled = true;
            checkoutBtn.style.opacity = "0.5";
            checkoutBtn.innerText = "CART EMPTY";
        }
    } else {
        // Handle Active Cart State
        if (checkoutBtn) {
            checkoutBtn.disabled = false;
            checkoutBtn.style.opacity = "1";
            checkoutBtn.innerText = "PROCEED TO CHECKOUT";
        }

        // Build List HTML
        if (container) {
            container.innerHTML = cart.map(item => {
                // Add a small label if it's a pre-order
                const nameDisplay = item.type === 'PRE-ORDER' 
                    ? `${item.name} <span style="font-size:0.75rem; color:var(--zilla-orange);">(Pre-Order)</span>` 
                    : item.name;

                return `
                <div class="cart-item">
                    <img src="${item.image}" class="cart-item-img" alt="Food">
                    <div class="cart-item-info">
                        <div class="cart-item-title">${nameDisplay}</div>
                        <div class="text-green">GH₵ ${item.price}</div>
                    </div>
                    <div class="cart-controls">
                        <button class="qty-btn" onclick="updateItemQuantity('${item.id}', -1)">-</button>
                        <span style="font-weight:bold; width:20px; text-align:center;">${item.quantity}</span>
                        <button class="qty-btn" onclick="updateItemQuantity('${item.id}', 1)">+</button>
                    </div>
                </div>
                `;
            }).join('');
        }
    }

    // Update Price Text
    if (totalEl) totalEl.innerText = `GH₵ ${total.toFixed(2)}`;

    // --- BADGE FIX ---
    const badge = document.getElementById('cart-count-badge');
    if (badge) {
        badge.innerText = totalCount;
        
        // Only show/animate if items exist
        if (totalCount > 0) {
            badge.style.display = "inline-block";
            
            // Trigger Animation (Remove class -> Trigger Reflow -> Add Class)
            badge.classList.remove('bump');
            void badge.offsetWidth; 
            badge.classList.add('bump');
        } else {
            badge.innerText = "0";
            // badge.style.display = "none"; 
        }
    }
}

// 7. Flying Animation Helper
function runFlyingAnimation(sourceBtn, imageSrc) {
    // 1. Get Coordinates
    const rect = sourceBtn.getBoundingClientRect();
    const startX = rect.left + (rect.width / 2);
    const startY = rect.top + (rect.height / 2);

    // 2. Get Target (The Cart Icon in Header)
    const cartBtn = document.getElementById('open-cart-btn') || document.body; 
    const cartRect = cartBtn.getBoundingClientRect();
    const endX = cartRect.left + (cartRect.width / 2);
    const endY = cartRect.top + (cartRect.height / 2);

    // 3. Create Flying Image
    const flyer = document.createElement('img');
    flyer.src = imageSrc;
    flyer.classList.add('flying-img'); // Needs css/animations.css
    flyer.style.left = `${startX}px`;
    flyer.style.top = `${startY}px`;
    document.body.appendChild(flyer);

    // 4. Animate it
    setTimeout(() => {
        flyer.style.left = `${endX}px`;
        flyer.style.top = `${endY}px`;
        flyer.style.width = '20px';  
        flyer.style.height = '20px';
        flyer.style.opacity = '0.5';
    }, 10);

    // 5. Cleanup
    setTimeout(() => {
        flyer.remove();
    }, 800);
}

// 8. NOTICE MODAL LOGIC (Global Function)
function toggleNoticeModal() {
    const modal = document.getElementById('notice-modal');
    if(modal) {
        modal.classList.toggle('show');
    }
}
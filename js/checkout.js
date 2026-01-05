import { db, collection, addDoc } from './firebase-config.js';

// Global variable access (since config.js is a standard script)
const appConfig = window.CONFIG || { whatsappNumber: "233202525239" }; 

// 1. Triggered by "Proceed to Checkout"
window.goToCheckout = function() {
    // Close drawer
    toggleCart();

    // Open Modal
    const modalContainer = document.getElementById('modal-container');
    modalContainer.innerHTML = `
        <div class="modal-overlay" id="checkout-modal">
            <div class="modal-content">
                <h2 class="modal-title zilla-font">SECURE THE BAG</h2>
                
                <form id="checkout-form">
                    <div class="form-group">
                        <label class="form-label">Your Name</label>
                        <input type="text" id="customer-name" class="form-input" placeholder="Alonso" required>
                    </div>

                    <div class="form-group">
                        <label class="form-label">How do you want it?</label>
                        <select id="delivery-method" class="form-select" onchange="toggleLocationField()">
                            <option value="Delivery">Delivery (Dispatch Rider)</option>
                            <option value="Pickup">Pickup (Come to Base)</option>
                        </select>
                    </div>

                    <div class="form-group" id="location-group">
                        <label class="form-label">Delivery Location (Be specific)</label>
                        <textarea id="customer-location" class="form-textarea" rows="2" placeholder="Legon Campus, Pentagon Hall, Room C4..."></textarea>
                    </div>

                    <div class="form-group">
                        <label class="form-label">Phone Number</label>
                        <input type="tel" id="customer-phone" class="form-input" placeholder="055..." required>
                    </div>

                    <div class="modal-actions">
                        <button type="button" class="btn-cancel" onclick="closeModal()">CANCEL</button>
                        <button type="submit" id="confirm-btn" class="btn-confirm">CONFIRM & WHATSAPP</button>
                    </div>
                </form>
            </div>
        </div>
    `;

    // Attach Listener
    document.getElementById('checkout-form').addEventListener('submit', handleOrderSubmit);
};

// 2. Close Modal Helper
window.closeModal = function() {
    document.getElementById('modal-container').innerHTML = '';
};

// 3. Toggle Location Field
window.toggleLocationField = function() {
    const method = document.getElementById('delivery-method').value;
    const locGroup = document.getElementById('location-group');
    if (method === 'Pickup') {
        locGroup.classList.add('hidden');
    } else {
        locGroup.classList.remove('hidden');
    }
};

// 4. THE MAIN EVENT: Handle Submit
async function handleOrderSubmit(e) {
    e.preventDefault();

    const btn = document.getElementById('confirm-btn');
    const originalText = btn.innerText;
    btn.innerText = "PROCESSING...";
    btn.disabled = true;

    // A. Gather Data
    const name = document.getElementById('customer-name').value;
    const method = document.getElementById('delivery-method').value;
    const phone = document.getElementById('customer-phone').value;
    let location = document.getElementById('customer-location').value;
    
    if(method === 'Pickup') location = "Pickup at Base";

    // Calculate Total
    const totalAmount = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    // B. Prepare Data for Firebase
    const orderData = {
        customer: name,
        phone: phone,
        method: method,
        location: location,
        items: cart, // Saves the whole array of food
        total: totalAmount,
        status: 'new', // Initial status for Admin Board
        timestamp: new Date().toISOString() // Better for sorting
    };

    // C. Try sending to Cloud (with Fail-Safe)
    try {
        await addDoc(collection(db, "orders"), orderData);
        console.log("✅ Order sent to Firebase!");
    } catch (error) {
        console.error("❌ Firebase failed, falling back to WhatsApp only:", error);
        // We continue anyway so the user can still order via WhatsApp
    }

    // D. Construct WhatsApp Message
    let orderText = `*NEW ORDER ALERT 🦖*%0A`;
    orderText += `------------------%0A`;
    orderText += `👤 *Name:* ${name}%0A`;
    orderText += `📞 *Phone:* ${phone}%0A`;
    orderText += `🚚 *Method:* ${method}%0A`;
    if (method === 'Delivery') orderText += `📍 *Loc:* ${location}%0A`;
    
    orderText += `------------------%0A`;
    orderText += `*THE ORDER:*%0A`;

    cart.forEach(item => {
        orderText += `▫️ ${item.quantity}x ${item.name} (GH₵${item.price * item.quantity})%0A`;
    });

    orderText += `------------------%0A`;
    orderText += `💰 *TOTAL: GH₵ ${totalAmount.toFixed(2)}*%0A`;

    // E. Cleanup & Redirect
    localStorage.removeItem('snackzilla_cart');
    cart = [];
    if(typeof updateCartUI === 'function') updateCartUI();
    closeModal();
    
    // Open WhatsApp
    const waUrl = `https://wa.me/${appConfig.whatsappNumber}?text=${orderText}`;
    window.location.href = waUrl;
}
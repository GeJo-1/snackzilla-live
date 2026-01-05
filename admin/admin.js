import { db, collection, addDoc, onSnapshot, query, orderBy, doc, updateDoc, deleteDoc } from '../js/firebase-config.js';

let activeOrders = [];

document.addEventListener('DOMContentLoaded', () => {
    // 1. LISTEN TO FIREBASE (Real-time Connection)
    // This replaces 'loadOrders' from localStorage
    const q = query(collection(db, "orders"), orderBy("timestamp", "desc"));
    
    onSnapshot(q, (snapshot) => {
        activeOrders = snapshot.docs.map(doc => ({
            id: doc.id, 
            ...doc.data()
        }));
        renderBoard();
    });

    setInterval(updateClock, 1000);
    updateClock();
    
    // Populate manual select
    populateMenuSelect();
});

function updateClock() {
    const now = new Date();
    document.getElementById('clock').innerText = now.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
}

// --- RENDERING ---
function renderBoard() {
    const list = document.getElementById('orders-list');
    const cookingList = document.getElementById('cooking-list');
    const doneList = document.getElementById('done-list');
    
    list.innerHTML = ''; cookingList.innerHTML = ''; doneList.innerHTML = '';

    let totalMeals = 0; 
    let totalRevenue = 0;

    activeOrders.forEach((order) => {
        // Calculate Revenue
        let orderTotal = order.total || 0;
        // Fallback for older data structure
        if (!orderTotal && order.price) orderTotal = order.price * order.qty;
        totalRevenue += orderTotal;

        // --- PRE-ORDER DETECTION ---
        let isPreOrder = false;
        let itemsHtml = '';

        // Check if the order has an array of items (New System)
        if (order.items && Array.isArray(order.items)) {
            // Check if ANY item in the cart is a Pre-Order
            isPreOrder = order.items.some(i => i.type === 'PRE-ORDER');
            
            // Build the item list HTML
            itemsHtml = order.items.map(item => {
                if (isMealItem(item.name)) totalMeals += item.quantity;
                return `<div>${item.quantity}x ${item.name}</div>`;
            }).join('');

        } else {
            // Fallback for Manual/Old Orders
            if (isMealItem(order.name)) totalMeals += order.qty;
            itemsHtml = `<div>${order.qty}x ${order.name}</div>`;
        }

        // --- VISUAL STYLING ---
        // If Pre-Order: Darker background, Orange Border
        const preOrderStyle = isPreOrder ? 'border-left: 4px solid var(--zilla-orange); background: #2a1a1a;' : '';
        const badge = isPreOrder ? '<div style="background:var(--zilla-orange); color:white; font-size:0.7rem; display:inline-block; padding:2px 6px; border-radius:4px; margin-bottom:5px;">🌙 FOR TOMORROW</div>' : '';

        const card = document.createElement('div');
        card.className = 'admin-order-card';
        if(isPreOrder) card.setAttribute('style', preOrderStyle);

        card.innerHTML = `
            ${badge}
            <div class="order-customer" style="font-size:0.8rem; color:#888; margin-bottom:5px;">
                👤 ${order.customer || 'Walk-in'}
            </div>
            <div class="order-items" style="font-weight:bold; font-size:1.1rem;">
                ${itemsHtml}
            </div>
            <div class="order-time" style="margin-top:5px; font-size:0.8rem; color:#666;">
                🕒 ${new Date(order.timestamp).toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'})}
            </div>
            
            <div class="card-actions">
                ${order.status === 'new' ? 
                    `<button class="action-btn btn-del" onclick="tryDeleteOrder('${order.id}')">🗑</button>
                     <button class="action-btn btn-cook" onclick="updateStatus('${order.id}', 'cooking')">START COOKING 🔥</button>` : ''}
                
                ${order.status === 'cooking' ? 
                    `<button class="action-btn btn-del" onclick="tryDeleteOrder('${order.id}')">🗑</button>
                     <button class="action-btn btn-done" onclick="updateStatus('${order.id}', 'done')">READY ✅</button>` : ''}
                
                ${order.status === 'done' ? 
                    `<button class="action-btn btn-del" style="width:100%" onclick="tryDeleteOrder('${order.id}')">CLEAR ARCHIVE</button>` : ''}
            </div>
        `;

        if (order.status === 'new') list.appendChild(card);
        else if (order.status === 'cooking') cookingList.appendChild(card);
        else doneList.appendChild(card);
    });

    // Update Stats
    document.getElementById('total-count').innerText = activeOrders.length;
    const mealEl = document.getElementById('meals-count') || document.getElementById('jollof-count');
    if(mealEl) mealEl.innerText = totalMeals;
    document.getElementById('revenue-count').innerText = `GH₵ ${totalRevenue.toFixed(2)}`;
}

// Helper
function isMealItem(name) {
    if(!name) return false;
    const n = name.toLowerCase();
    return n.includes('jollof') || n.includes('rice') || n.includes('bowl') || n.includes('wrap') || n.includes('chicken') || n.includes('combo');
}

// --- ACTIONS (Using Firebase) ---
window.updateStatus = async function(id, status) {
    const orderRef = doc(db, "orders", id);
    await updateDoc(orderRef, { status: status });
    
    if(status === 'done') {
        const sound = document.getElementById('bell-sound');
        if(sound) sound.play().catch(e => console.log("Audio fail"));
        showToast("🔔 Order Updated!", 'success');
    }
};

// Replaces local splice with Firebase delete
window.tryDeleteOrder = function(id) {
    showConfirm(
        "DELETE ORDER?", 
        "Are you sure you want to remove this ticket permanently?", 
        async () => {
            await deleteDoc(doc(db, "orders", id));
            showToast("🗑 Order Deleted", 'error');
        },
        true 
    );
};

// --- MANUAL ADD LOGIC ---
window.openManualAdd = function() { document.getElementById('admin-modal').classList.remove('hidden'); }
window.closeModal = function() { document.getElementById('admin-modal').classList.add('hidden'); }

window.populateMenuSelect = function() {
    const select = document.getElementById('manual-item-select');
    if(typeof menuData === 'undefined' || !select) return;
    
    // Clear existing options first
    select.innerHTML = '';
    
    menuData.forEach(item => {
        const option = document.createElement('option');
        option.value = item.id;
        option.text = `${item.name} - GH₵ ${item.price}`;
        select.appendChild(option);
    });
}

window.addManualOrder = async function() {
    const id = document.getElementById('manual-item-select').value;
    const qtyInput = document.getElementById('manual-qty');
    const qty = parseInt(qtyInput.value);
    
    if(qty < 1) return;

    const item = menuData.find(i => i.id === id);
    
    // Create structure matching the new Checkout system
    const newOrder = {
        customer: "Manual Log", // Admin created
        items: [{
            name: item.name,
            quantity: qty,
            price: item.price,
            type: 'Standard'
        }],
        total: item.price * qty,
        status: 'new',
        timestamp: new Date().toISOString()
    };

    await addDoc(collection(db, "orders"), newOrder);
    closeModal();
    qtyInput.value = 1; 
    showToast(`✅ Added ${qty}x ${item.name}`, 'success');
}

// --- RESET DAY (Modified for Firebase) ---
window.resetDay = function() {
    showConfirm(
        "RESET KITCHEN?", 
        "Note: In the Live Database version, this button just refreshes your screen. To delete history, use the Firebase Console.", 
        () => {
            activeOrders = [];
            renderBoard(); // Just clear view locally
            location.reload();
            showToast("✨ Board Refreshed", 'success');
        },
        true
    );
}

// --- UI UTILITIES ---
function showToast(msg, type = 'success') {
    const existing = document.querySelector('.zilla-toast');
    if(existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = `zilla-toast ${type}`;
    toast.innerHTML = msg; 
    document.body.appendChild(toast);
    setTimeout(() => toast.classList.add('show'), 10);
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 400);
    }, 3000);
}

function showConfirm(title, message, onConfirm, isDanger = false) {
    const overlay = document.createElement('div');
    overlay.className = 'zilla-dialog-overlay';
    
    overlay.innerHTML = `
        <div class="zilla-dialog-box">
            <div class="zilla-dialog-title" style="${isDanger ? 'color:red' : 'color:var(--zilla-green)'}">
                ${title}
            </div>
            <div class="zilla-dialog-msg">${message}</div>
            <div class="zilla-dialog-actions">
                <button id="z-cancel" class="btn-dialog-cancel">CANCEL</button>
                <button id="z-confirm" class="btn-dialog-confirm ${isDanger ? 'danger' : ''}">
                    ${isDanger ? 'DELETE' : 'CONFIRM'}
                </button>
            </div>
        </div>
    `;

    document.body.appendChild(overlay);

    document.getElementById('z-cancel').onclick = () => overlay.remove();
    document.getElementById('z-confirm').onclick = () => {
        onConfirm(); 
        overlay.remove(); 
    };
}
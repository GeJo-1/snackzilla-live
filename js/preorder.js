document.addEventListener('DOMContentLoaded', () => {
    checkShopStatus();
    
    // Optional: Re-check every minute (in case they keep the tab open)
    setInterval(checkShopStatus, 60000);
});

let isShopOpen = false; // Global variable

function checkShopStatus() {
    const now = new Date();
    const currentHour = now.getHours();
    
    // Status Elements
    const statusText = document.getElementById('status-text');
    const indicator = document.querySelector('.status-indicator');
    const bar = document.getElementById('status-bar');

    // Logic: Are we within operating hours?
    const isOpen = (currentHour >= CONFIG.openHour && currentHour < CONFIG.closeHour);
    
    // Debug Override (from config)
    if (CONFIG.debugOpen) {
        setShopState(true, CONFIG.statusMessages.open, 'status-open');
        return;
    }

    if (isOpen) {
        setShopState(true, CONFIG.statusMessages.open, 'status-open');
    } else {
        setShopState(false, CONFIG.statusMessages.closed, 'status-closed');
    }
}

function setShopState(active, message, className) {
    isShopOpen = active;
    
    const statusText = document.getElementById('status-text');
    const indicator = document.querySelector('.status-indicator');
    const bar = document.getElementById('status-bar');

    // Update Text & Color
    statusText.innerText = message;
    bar.className = `status-bar ${className}`; // Update CSS class

    // Update Buttons
    const buttons = document.querySelectorAll('.add-btn');
    buttons.forEach(btn => {
        if (active) {
            // Restore buttons if not sold out
            if (!btn.classList.contains('sold-out-btn')) {
                btn.disabled = false;
                btn.innerText = "FEED ME";
                btn.style.opacity = "1";
                btn.style.cursor = "pointer";
            }
        } else {
            // Disable buttons if closed
            btn.disabled = true;
            btn.innerText = "CLOSED";
            btn.style.opacity = "0.5";
            btn.style.cursor = "not-allowed";
        }
    });
}
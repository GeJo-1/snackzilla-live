// Loads Header and shared components
document.addEventListener("DOMContentLoaded", function() {
    
    // 1. Load Header (This contains the Logo, Cart Button, AND the Notice Modal)
    fetch('components/header.html')
        .then(response => {
            if (!response.ok) throw new Error("Header not found");
            return response.text();
        })
        .then(data => {
            document.getElementById('header-container').innerHTML = data;
            
            // As soon as header loads, update the cart badge from 0 to actual count
            if (typeof updateCartUI === 'function') {
                updateCartUI();
            }
        })
        .catch(err => console.error('Error loading header:', err));

    // 2. STOP LOADING modal.html
    // We removed the fetch() block here because that file no longer exists.
    // The "Notice" modal is now built directly into header.html
});
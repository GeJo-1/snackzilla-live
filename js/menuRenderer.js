// Function to generate the HTML for a single card
function createCardHTML(item) {
    // 1. Check Time (Is it past 5 PM?)
    const now = new Date();
    const currentHour = now.getHours(); 
    const isPreOrderTime = currentHour >= 17; // 17:00 is 5 PM

    // 2. Determine Layout based on Availability and Time
    let buttonHTML = '';
    let soldOutClass = '';

    if (!item.available) {
        // CASE A: Sold Out (Overrides everything)
        soldOutClass = 'sold-out';
        buttonHTML = `
            <button class="add-btn" disabled>
                SOLD OUT
            </button>
        `;
    } else if (isPreOrderTime) {
        // CASE B: Pre-Order Time (After 5 PM) -> Split Buttons
        buttonHTML = `
            <div style="display: grid; grid-template-columns: 1fr 1.5fr; gap: 8px; margin-top: 10px;">
                <button disabled style="
                    background: #222; 
                    color: #555; 
                    border: 1px solid #333; 
                    cursor: not-allowed; 
                    border-radius: 4px; 
                    padding: 10px 0;
                    font-size: 0.75rem; 
                    font-weight: bold;">
                    CLOSED
                </button>
                
                <button onclick="addToCart('${item.id}', this, true)" style="
                    background: var(--zilla-orange); 
                    color: white; 
                    border: none; 
                    border-radius: 4px; 
                    cursor: pointer; 
                    font-weight: bold; 
                    font-size: 0.75rem;
                    transition: transform 0.2s;">
                    PRE-ORDER 
                </button>
            </div>
        `;
    } else {
        // CASE C: Standard Open Hours (Before 5 PM)
        buttonHTML = `
            <button class="add-btn" onclick="addToCart('${item.id}', this, false)">
                FEED ME
            </button>
        `;
    }

    // 3. Return the Full Card HTML
    return `
    <div class="food-card ${soldOutClass}">
        <div class="card-image-container">
            <img src="${item.image}" alt="${item.name}" loading="lazy" class="card-img">
            <div class="card-badge">${item.tags[0] || 'Yummy'}</div>
        </div>
        
        <div class="card-details">
            <div class="card-header">
                <h3 class="card-title zilla-font">${item.name}</h3>
                <span class="card-price">GH₵ ${item.price}</span>
            </div>
            
            <p class="card-desc">${item.description}</p>
            
            ${buttonHTML}
        </div>
    </div>
    `;
}

// Function to Render Section
function renderCategory(categoryName, elementId) {
    const container = document.getElementById(elementId);
    if(!container) return; // Guard clause if element missing
    
    // 1. Filter data to get only items in this category
    // Note: Ensure menuData is loaded before this runs
    if(typeof menuData === 'undefined') {
        console.error("Menu Data not found!");
        return;
    }

    const items = menuData.filter(item => item.category === categoryName);

    // 2. Generate HTML
    if (items.length === 0) {
        container.innerHTML = '<p style="color:#888;">No items currently available.</p>';
        return;
    }

    // 3. Join all HTML strings together and inject
    container.innerHTML = items.map(item => createCardHTML(item)).join('');
}

// Initialize Render
document.addEventListener('DOMContentLoaded', () => {
    renderCategory('meals', 'grid-meals');
    renderCategory('combos', 'grid-combos');
    renderCategory('drinks', 'grid-drinks');
    renderCategory('desserts', 'grid-desserts');
});
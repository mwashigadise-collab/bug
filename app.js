const itemsList = document.getElementById('items-list');
const totalDisplay = document.getElementById('total-display');

// 1. Generate 50 rows
for (let i = 1; i <= 50; i++) {
    const div = document.createElement('div');
    div.className = 'row';
    div.innerHTML = `
        <span>${i}.</span>
        <input type="text" class="item-name" placeholder="Item name...">
        <input type="number" class="item-cost" placeholder="0" min="0">
    `;
    itemsList.appendChild(div);
}

// 2. Function to calculate total
function calculateTotal() {
    let sum = 0;
    const costs = document.querySelectorAll('.item-cost');
    
    costs.forEach(input => {
        const val = parseFloat(input.value);
        if (!isNaN(val)) {
            sum += val;
        }
    });
    
    totalDisplay.value = sum.toLocaleString(); // Adds commas for readability
}

// 3. Listen for changes in the list
itemsList.addEventListener('input', (e) => {
    if (e.target.classList.contains('item-cost')) {
        calculateTotal();
    }
});
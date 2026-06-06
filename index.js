const totalItemsEl = document.getElementById('total-items');
const addedItemsEl = document.getElementById('added-items');
const totalPriceEl = document.getElementById('total-price');
const addButtons = document.querySelectorAll('.add-btn');
const cartList = document.getElementById('cart-list');

let totalItems = 5;
let addedItems = 2;

function calculateTotalPrice() {
    const items = document.querySelectorAll('#cart-list li');
    let total = 0;
    items.forEach(item => {
        const price = parseFloat(item.dataset.price);
        if (!isNaN(price)) {
            total += price;
        }
    });
    totalPriceEl.innerText = total.toFixed(2);
}

function updateCounters() {
    totalItemsEl.innerText = totalItems;
    addedItemsEl.innerText = addedItems;
}

addButtons.forEach(button => {
    button.addEventListener('click', () => {
        if (totalItems <= 0) return;

        const card = button.closest('.card');
        const price = card.dataset.price;
        const productName = card.querySelector('[class*="name"]').innerText;

        // Add to cart list
        const newItem = document.createElement('li');
        newItem.dataset.price = price;
        newItem.innerText = `${productName} — $${price}`;
        cartList.appendChild(newItem);

        totalItems -= 1;
        addedItems += 1;
        updateCounters();
        calculateTotalPrice();

        if (card) {
            card.remove();
        }
    });
});

updateCounters();
calculateTotalPrice();


const products = [
    { id: 1, name: "Wireless Headphones", category: "electronics", price: 49, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop" },
    { id: 2, name: "Laptop Stand", category: "electronics", price: 29, image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=300&fit=crop" },
    { id: 3, name: "Bluetooth Speaker", category: "electronics", price: 35, image: "https://images.unsplash.com/photo-1589003077984-894e133dabab?w=400&h=300&fit=crop" },
    { id: 4, name: "Denim Jacket", category: "clothing", price: 59, image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=300&fit=crop" },
    { id: 5, name: "White Linen Shirt", category: "clothing", price: 35, image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&h=300&fit=crop" },
    { id: 6, name: "Running Shoes", category: "sports", price: 79, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop" },
    { id: 7, name: "Yoga Mat", category: "sports", price: 25, image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400&h=300&fit=crop" },
    { id: 8, name: "Atomic Habits", category: "books", price: 16, image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&h=300&fit=crop" },
    { id: 9, name: "Deep Work", category: "books", price: 18, image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=300&fit=crop" },
    { id: 10, name: "Dumbbell Set", category: "sports", price: 99, image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop" },
];

let activeCategory = "all";

const searchInput = document.getElementById("search-input");
const productGrid = document.getElementById("product-grid");
const noResult = document.getElementById("no-result");
const resultCount = document.getElementById("result-count");
const catButtons = document.querySelectorAll(".cat-btn");

function getFiltered() {
    let list = products;

    if (activeCategory !== "all") {
        list = list.filter(p => p.category === activeCategory);
    }

    const query = searchInput.value.toLowerCase().trim();
    if (query) {
        list = list.filter(p => p.name.toLowerCase().includes(query.toLowerCase()));
    }

    return list;
}

function render() {
    const filtered = getFiltered();

    resultCount.textContent = filtered.length + " product(s) found";

    if (filtered.length === 0) {
        productGrid.innerHTML = "";
        noResult.classList.remove("hidden");
        return;
    }

    noResult.classList.add("hidden");

    productGrid.innerHTML = filtered.map(p => `
        <div class="product-card">
            <img src="${p.image}" alt="${p.name}">
            <div class="card-info">
                <span class="category-tag tag-${p.category}">${p.category}</span>
                <h3>${p.name}</h3>
                <div class="card-footer">
                    <span class="price">$${p.price}</span>
                    <button class="btn-cart">Add to Cart</button>
                </div>
            </div>
        </div>
    `).join("");
}

searchInput.addEventListener("input", render);

catButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        catButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        activeCategory = btn.dataset.category;
        render();
    });
});

render();

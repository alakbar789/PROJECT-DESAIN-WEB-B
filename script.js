let cart = [];
let toastTimer;

const cartButtons = document.querySelectorAll(".btn-cart-icon");
const cartCountEl = document.getElementById("cart-count");
const cartModal = document.getElementById("cart-modal");
const openCartBtn = document.getElementById("open-cart-btn");
const closeCartBtn = document.getElementById("close-cart-btn");
const cartItemsList = document.getElementById("cart-items-list");
const cartToast = document.getElementById("cart-toast");
const cartToastIcon = document.getElementById("cart-toast-icon");
const cartToastText = document.getElementById("cart-toast-text");

// Variabel untuk Hero Banner & Sidebar Games
const heroBanner = document.getElementById("hero-banner");
const heroTitle = document.getElementById("hero-title");
const heroDescription = document.getElementById("hero-description");
const heroPrice = document.getElementById("hero-price");
const heroBuyBtn = document.getElementById("hero-buy-btn");
const sideItems = document.querySelectorAll(".side-item");

function showCartPopup(message, icon = "✓") {
    if (!cartToast) return;
    clearTimeout(toastTimer);
    cartToast.classList.remove("show");
    void cartToast.offsetWidth;

    cartToastIcon.textContent = icon;
    cartToastText.textContent = message;
    cartToast.classList.add("show");

    toastTimer = setTimeout(() => {
        cartToast.classList.remove("show");
    }, 2600);
}

function updateCartUI() {
    if (cartCountEl) {
        cartCountEl.textContent = cart.length;
    }
    if (!cartItemsList) return;

    if (cart.length === 0) {
        cartItemsList.innerHTML = '<li class="empty-cart-msg">Keranjang masih kosong.</li>';
    } else {
        cartItemsList.innerHTML = cart
            .map((item, index) => `
                <li class="cart-item">
                    <span>${item}</span>
                    <button type="button" class="remove-cart-item" onclick="removeFromCart(${index})">Hapus</button>
                </li>
            `)
            .join("");
    }
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

cartButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        const gameName = btn.getAttribute("data-game") || btn.closest(".game-card").querySelector("h3").textContent.trim();

        if (cart.includes(gameName)) {
            showCartPopup(`"${gameName}" sudah ada di dalam keranjang!`, "!");
            return;
        }

        cart.push(gameName);
        updateCartUI();
        showCartPopup(`"${gameName}" berhasil ditambahkan ke keranjang!`, "✓");
    });
});

if (openCartBtn && cartModal) {
    openCartBtn.addEventListener("click", () => {
        cartModal.classList.add("show");
    });
}

if (closeCartBtn && cartModal) {
    closeCartBtn.addEventListener("click", () => {
        cartModal.classList.remove("show");
    });
}

if (cartModal) {
    cartModal.addEventListener("click", (e) => {
        if (e.target === cartModal) {
            cartModal.classList.remove("show");
        }
    });
}

// Ganti gambar, judul, deskripsi, dan harga Hero Banner saat item sidebar diklik
sideItems.forEach((item) => {
    item.addEventListener("click", () => {
        sideItems.forEach((el) => el.classList.remove("active"));
        item.classList.add("active");

        const title = item.getAttribute("data-title");
        const img = item.getAttribute("data-img");
        const desc = item.getAttribute("data-desc");
        const price = item.getAttribute("data-price");

        if (heroBanner && img) {
            heroBanner.style.backgroundImage = `url('${img}'), url('${img}')`;
            heroBanner.style.backgroundSize = "contain, cover";
            heroBanner.style.backgroundPosition = "right center, center center";
        }
        if (heroTitle && title) {
            heroTitle.textContent = title;
        }
        if (heroDescription && desc) {
            heroDescription.textContent = desc;
        }
        if (heroPrice && price) {
            heroPrice.textContent = price;
        }
    });
});

// Tambah game yang sedang tampil di Hero Banner ke keranjang
if (heroBuyBtn && heroTitle) {
    heroBuyBtn.addEventListener("click", () => {
        const currentHeroGame = heroTitle.textContent.trim();
        if (cart.includes(currentHeroGame)) {
            showCartPopup(`"${currentHeroGame}" sudah ada di dalam keranjang!`, "!");
            return;
        }
        cart.push(currentHeroGame);
        updateCartUI();
        showCartPopup(`"${currentHeroGame}" berhasil ditambahkan ke keranjang!`, "✓");
    });
}

// search.js - Fitur pencarian game GGAMES (terpisah dari script.js)
document.addEventListener('DOMContentLoaded', () => {
    const searchForm = document.querySelector('.search-form');
    const searchInput = document.querySelector('.search-form input');
    if (!searchForm || !searchInput) return;

    const gameCards = document.querySelectorAll('.game-card');
    const categorySections = document.querySelectorAll('.game-category-section');
    const featuredSection = document.querySelector('.featured-section');
    const newsSection = document.querySelector('.news-section');

    // Pesan "tidak ditemukan"
    const noResult = document.createElement('p');
    noResult.id = 'search-no-result';
    noResult.style.cssText = 'display:none;text-align:center;padding:40px 0;color:#aaa;font-size:1.1rem;';
    const firstCategory = categorySections[0];
    if (firstCategory) firstCategory.parentNode.insertBefore(noResult, firstCategory);

    function normalize(text) {
        return (text || '').toLowerCase().trim();
    }

    function runSearch() {
        const query = normalize(searchInput.value);
        const isSearching = query !== '';
        let totalFound = 0;

        // Filter kartu game berdasarkan judul dan tag
        gameCards.forEach(card => {
            const title = normalize(card.querySelector('h3')?.textContent);
            const tags = normalize(card.querySelector('.tags')?.textContent);
            const match = !isSearching || title.includes(query) || tags.includes(query);
            card.style.display = match ? '' : 'none';
            if (match) totalFound++;
        });

        // Sembunyikan kategori yang tidak punya hasil
        categorySections.forEach(section => {
            const visibleCards = [...section.querySelectorAll('.game-card')]
                .some(card => card.style.display !== 'none');
            section.style.display = visibleCards ? '' : 'none';
        });

        // Sembunyikan banner & berita saat sedang mencari
        if (featuredSection) featuredSection.style.display = isSearching ? 'none' : '';
        if (newsSection) newsSection.style.display = isSearching ? 'none' : '';

        // Pesan jika tidak ada hasil
        if (isSearching && totalFound === 0) {
            noResult.textContent = `Game "${searchInput.value.trim()}" tidak ditemukan.`;
            noResult.style.display = 'block';
        } else {
            noResult.style.display = 'none';
        }
    }

    // Cari langsung saat mengetik
    searchInput.addEventListener('input', runSearch);

    // Cegah reload halaman saat tekan Enter
    searchForm.addEventListener('submit', e => {
        e.preventDefault();
        runSearch();
    });
});
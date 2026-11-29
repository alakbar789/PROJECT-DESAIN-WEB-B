const allowedGames = ["Resident Evil 9", "Ark Survival Evolved"];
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

function showCartPopup(message, icon = "✓") {
    clearTimeout(toastTimer);
    cartToast.classList.remove("show");
    void cartToast.offsetWidth; // reset animasi pop-up jika diklik berulang

    cartToastIcon.textContent = icon;
    cartToastText.textContent = message;
    cartToast.classList.add("show");

    toastTimer = setTimeout(() => {
        cartToast.classList.remove("show");
    }, 2600);
}

function updateCartUI() {
    cartCountEl.textContent = cart.length;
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
        const gameName = btn.getAttribute("data-game");

        if (!allowedGames.includes(gameName)) {
            return;
        }

        if (cart.includes(gameName)) {
            showCartPopup(`"${gameName}" sudah ada di dalam keranjang!`, "!");
            return;
        }

        cart.push(gameName);
        updateCartUI();
        showCartPopup(`"${gameName}" berhasil ditambahkan ke keranjang!`, "✓");
    });
});

openCartBtn.addEventListener("click", () => {
    cartModal.classList.add("show");
});

closeCartBtn.addEventListener("click", () => {
    cartModal.classList.remove("show");
});

cartModal.addEventListener("click", (e) => {
    if (e.target === cartModal) {
        cartModal.classList.remove("show");
    }
});

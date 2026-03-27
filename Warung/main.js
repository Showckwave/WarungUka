// Untuk mengkustomisasi foto, simpan foto Anda di folder 'assets' lalu ubah path 'image' di bawah ini.
const menuData = [
    {
        id: 1,
        name: "Gado-Gado",
        price: 15000,
        image: "assets/gado-gado.jpg",
        description: "Sayuran segar dengan bumbu kacang gurih dan kerupuk."
    },
    {
        id: 2,
        name: "Nasi Pecel + Telur Dadar",
        price: 18000,
        image: "assets/nasi-pecel.jpg",
        description: "Nasi hangat dengan sayuran kangkung, tauge, dan telur dadar."
    },
    {
        id: 3,
        name: "Bubur Ayam",
        price: 10000,
        image: "assets/nasi-pecel.jpg",
        description: "Bubur lembut dengan suwiran ayam, cakwe, dan kuah kuning."
    },
    {
        id: 4,
        name: "Nasi Kuning",
        price: 10000,
        image: "https://images.unsplash.com/photo-1562607348-97bb324830a6?auto=format&fit=crop&w=500&q=80",
        description: "Nasi kuning wangi dengan serundeng, orek tempe, dan telur."
    },
    {
        id: 5,
        name: "Soto Ayam",
        price: 15000,
        image: "https://images.unsplash.com/photo-1511910849309-0dffb8785146?auto=format&fit=crop&w=500&q=80",
        description: "Sup ayam kuning khas dengan bihun, kol, dan koya gurih."
    },
    {
        id: 6,
        name: "Soto Ayam + Nasi/Lontong",
        price: 20000,
        image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=500&q=80",
        description: "Porsi lengkap dengan pilihan nasi atau lontong yang mengenyangkan."
    },
    {
        id: 7,
        name: "Sop Tulang Iga + Nasi",
        price: 45000,
        image: "https://images.unsplash.com/photo-1544124449-74d715cedb5b?auto=format&fit=crop&w=500&q=80",
        description: "Iga sapi pilihan yang empuk dengan kuah kaldu rempah asli."
    },
    {
        id: 8,
        name: "Lontong Tahu Kecap",
        price: 10000,
        image: "https://images.unsplash.com/photo-1632778149975-400450510521?auto=format&fit=crop&w=500&q=80",
        description: "Lontong dengan tahu goreng dan siraman kecap bumbu kacang."
    },
    {
        id: 9,
        name: "Soto Daging",
        price: 20000,
        image: "assets/gado-gado.jpg",
        description: "Sajian soto dengan potongan daging sapi yang empuk dan kuah bening."
    },
    {
        id: 10,
        name: "Soto Daging + Nasi/Lontong",
        price: 25000,
        image: "https://images.unsplash.com/photo-1599481238640-4c1288750d7a?auto=format&fit=crop&w=500&q=80",
        description: "Soto daging lengkap dengan karbohidrat pilihan Anda."
    },
    {
        id: 11,
        name: "Ayam Goreng Lengkap",
        price: 25000,
        image: "https://images.unsplash.com/photo-1623653387945-2fd25214f8fc?auto=format&fit=crop&w=500&q=80",
        description: "Ayam goreng bumbu kuning, nasi, sambal lalapan segar."
    },
    {
        id: 12,
        name: "Nila Goreng Lengkap",
        price: 30000,
        image: "https://images.unsplash.com/photo-1580476262798-bddd9f4b7369?auto=format&fit=crop&w=500&q=80",
        description: "Ikan nila goreng renyah dengan nasi dan sambal spesial."
    }
];

let cart = [];

const menuGrid = document.getElementById('menu-grid');
const cartCount = document.getElementById('cart-count');
const cartItems = document.getElementById('cart-items');
const cartTotalAmount = document.getElementById('cart-total-amount');
const cartSidebar = document.getElementById('cart-sidebar');
const cartBtn = document.getElementById('cart-btn');
const closeCart = document.getElementById('close-cart');
const overlay = document.getElementById('overlay');
const checkoutBtn = document.getElementById('checkout-btn');

// Render Menu
function renderMenu() {
    menuGrid.innerHTML = menuData.map(item => `
        <div class="menu-card">
            <div class="menu-image" style="background-image: url('${item.image}')"></div>
            <div class="menu-info">
                <h3>${item.name}</h3>
                <p class="menu-description">${item.description}</p>
                <div class="menu-footer">
                    <span class="price">Rp ${item.price.toLocaleString('id-ID')}</span>
                    <button class="add-btn" onclick="addToCart(${item.id})">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Cart Functions
window.addToCart = (id) => {
    const item = menuData.find(i => i.id === id);
    const inCart = cart.find(i => i.id === id);

    if (inCart) {
        inCart.qty += 1;
    } else {
        cart.push({ ...item, qty: 1 });
    }
    updateUI();
    toggleCart(true);
};

window.updateQty = (id, delta) => {
    const item = cart.find(i => i.id === id);
    if (item) {
        item.qty += delta;
        if (item.qty <= 0) {
            cart = cart.filter(i => i.id !== id);
        }
    }
    updateUI();
};

function updateUI() {
    // Update count
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    cartCount.textContent = totalQty;

    // Update cart sidebar
    if (cart.length === 0) {
        cartItems.innerHTML = '<div class="empty-cart">Keranjang masih kosong</div>';
        checkoutBtn.disabled = true;
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="item-details">
                    <h4>${item.name}</h4>
                    <p>Rp ${(item.price * item.qty).toLocaleString('id-ID')}</p>
                </div>
                <div class="item-qty-controls">
                    <button class="qty-btn" onclick="updateQty(${item.id}, -1)">-</button>
                    <span>${item.qty}</span>
                    <button class="qty-btn" onclick="updateQty(${item.id}, 1)">+</button>
                </div>
            </div>
        `).join('');
        checkoutBtn.disabled = false;
    }

    // Update total
    const totalAmount = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    cartTotalAmount.textContent = `Rp ${totalAmount.toLocaleString('id-ID')}`;
}

function toggleCart(open) {
    if (open) {
        cartSidebar.classList.add('open');
        overlay.classList.add('active');
    } else {
        cartSidebar.classList.remove('open');
        overlay.classList.remove('active');
    }
}

// WhatsApp Integration
checkoutBtn.addEventListener('click', () => {
    const customerName = document.getElementById('customer-name').value.trim();
    const orderType = document.getElementById('order-type').value;

    if (!customerName) {
        alert('Mohon masukkan nama pemesan terlebih dahulu.');
        document.getElementById('customer-name').focus();
        return;
    }

    const totalAmount = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

    let message = "*PESANAN BARU - RM. NASUKHA RIZKI*%0A%0A";
    message += `*Nama Pemesan:* ${customerName}%0A`;
    message += `*Pilihan:* ${orderType}%0A%0A`;
    message += "*Daftar Pesanan:*%0A";

    cart.forEach(item => {
        message += `- ${item.name} (x${item.qty}) : Rp ${(item.price * item.qty).toLocaleString('id-ID')}%0A`;
    });

    message += `%0A*TOTAL PEMBAYARAN: Rp ${totalAmount.toLocaleString('id-ID')}*%0A%0A`;
    message += "Mohon konfirmasi pesanan saya ya Admin. Terima kasih!";

    const waUrl = `https://wa.me/6281556418340?text=${message}`;
    window.open(waUrl, '_blank');
});

// Event Listeners
cartBtn.addEventListener('click', () => toggleCart(true));
closeCart.addEventListener('click', () => toggleCart(false));
overlay.addEventListener('click', () => toggleCart(false));

const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Init
renderMenu();
updateUI();

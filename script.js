// ===== THREE.JS 3D BACKGROUND =====
(function initThreeBackground() {
    const canvas = document.getElementById('bg-canvas');
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 30;

    const spheres = [];
    const colors = [0xFF6B35, 0x8B5CF6, 0x06D6A0, 0xF59E0B, 0xEF4444, 0x22C55E];
    const sphereGeo = new THREE.IcosahedronGeometry(1, 1);

    for (let i = 0; i < 40; i++) {
        const mat = new THREE.MeshPhongMaterial({
            color: colors[i % colors.length],
            transparent: true, opacity: 0.15, shininess: 100,
            wireframe: Math.random() > 0.5
        });
        const mesh = new THREE.Mesh(sphereGeo, mat);
        mesh.position.set(
            (Math.random() - 0.5) * 60,
            (Math.random() - 0.5) * 60,
            (Math.random() - 0.5) * 40
        );
        const s = Math.random() * 1.5 + 0.3;
        mesh.scale.set(s, s, s);
        mesh.userData = {
            speed: Math.random() * 0.005 + 0.002,
            rotSpeed: Math.random() * 0.01 + 0.003,
            floatOffset: Math.random() * Math.PI * 2
        };
        scene.add(mesh);
        spheres.push(mesh);
    }

    const particleCount = 200;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount * 3; i++) positions[i] = (Math.random() - 0.5) * 80;
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({ color: 0xFF6B35, size: 0.08, transparent: true, opacity: 0.4 });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    scene.add(new THREE.AmbientLight(0x404040, 0.5));
    const pointLight = new THREE.PointLight(0xFF6B35, 1, 100);
    pointLight.position.set(10, 10, 10);
    scene.add(pointLight);
    const pointLight2 = new THREE.PointLight(0x8B5CF6, 0.8, 100);
    pointLight2.position.set(-10, -10, 15);
    scene.add(pointLight2);

    let mouseX = 0, mouseY = 0;
    document.addEventListener('mousemove', (e) => {
        mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
        mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    });

    let scrollY = 0;
    window.addEventListener('scroll', () => { scrollY = window.scrollY; });

    function animate() {
        requestAnimationFrame(animate);
        const t = Date.now() * 0.001;
        spheres.forEach((s) => {
            s.rotation.x += s.userData.rotSpeed;
            s.rotation.y += s.userData.rotSpeed * 0.7;
            s.position.y += Math.sin(t + s.userData.floatOffset) * 0.01;
        });
        particles.rotation.y = t * 0.02;
        particles.rotation.x = t * 0.01;
        camera.position.x += (mouseX * 3 - camera.position.x) * 0.02;
        camera.position.y += (-mouseY * 3 - camera.position.y) * 0.02;
        camera.rotation.y = scrollY * 0.0001;
        camera.lookAt(0, 0, 0);
        pointLight.position.x = Math.sin(t * 0.5) * 15;
        pointLight.position.y = Math.cos(t * 0.3) * 15;
        pointLight2.position.x = Math.cos(t * 0.4) * 15;
        renderer.render(scene, camera);
    }
    animate();

    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
})();

// ===== PRODUCT DATA =====
const PRODUCTS = [
    { id: 'citrus', name: 'Citrus Sunrise', icon: '\u{1F34A}', badge: 'BESTSELLER', badgeClass: '',
      desc: 'A vibrant blend of Valencia oranges, blood orange, and a hint of turmeric for a golden morning boost.',
      calories: '120', nutrient: 'Vitamin C', nutrientVal: '200%', sugar: '18g', price: 8.99,
      color: '#FF6B35', tags: ['bestseller'] },
    { id: 'berry', name: 'Berry Fusion', icon: '\u{1FAD0}', badge: 'NEW', badgeClass: 'new',
      desc: 'Wild blueberries, a\u00e7a\u00ed, and pomegranate create an antioxidant-rich superfruit experience.',
      calories: '95', nutrient: 'Antioxidants', nutrientVal: 'High', sugar: '14g', price: 9.49,
      color: '#8B5CF6', tags: ['new'] },
    { id: 'tropical', name: 'Tropical Wave', icon: '\u{1F96D}', badge: 'POPULAR', badgeClass: '',
      desc: 'Mango, passion fruit, and coconut water merge into a tropical paradise in every sip.',
      calories: '110', nutrient: 'Vitamin A', nutrientVal: '150%', sugar: '20g', price: 8.99,
      color: '#06D6A0', tags: ['bestseller'] },
    { id: 'green', name: 'Green Vitality', icon: '\u{1F95D}', badge: 'DETOX', badgeClass: '',
      desc: 'Kale, green apple, cucumber, and ginger \u2014 a revitalizing cleanse that tastes incredible.',
      calories: '75', nutrient: 'Iron', nutrientVal: '30%', sugar: '10g', price: 9.99,
      color: '#22C55E', tags: ['detox'] },
    { id: 'watermelon', name: 'Watermelon Chill', icon: '\u{1F349}', badge: 'SUMMER', badgeClass: '',
      desc: 'Fresh watermelon, mint, and a squeeze of lime \u2014 the ultimate refresher on a hot day.',
      calories: '85', nutrient: 'Hydration', nutrientVal: '92%', sugar: '16g', price: 7.99,
      color: '#EF4444', tags: ['bestseller'] },
    { id: 'golden', name: 'Golden Glow', icon: '\u{1F34B}', badge: 'IMMUNITY', badgeClass: '',
      desc: 'Pineapple, lemon, turmeric, and black pepper \u2014 a potent immunity-boosting golden elixir.',
      calories: '100', nutrient: 'Vitamin D', nutrientVal: '80%', sugar: '15g', price: 9.49,
      color: '#F59E0B', tags: ['detox', 'new'] }
];

// ===== CART STATE =====
let cart = [];

function getCartCount() {
    return cart.reduce((sum, item) => sum + item.qty, 0);
}

function getCartTotal() {
    return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}

function addToCart(productId, qty) {
    qty = qty || 1;
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;
    const existing = cart.find(item => item.id === productId);
    if (existing) {
        existing.qty += qty;
    } else {
        cart.push({ id: product.id, name: product.name, icon: product.icon, price: product.price, qty: qty });
    }
    updateCartUI();
    showToast(product.name + ' added to cart!');
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
}

function updateQty(productId, delta) {
    const item = cart.find(i => i.id === productId);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
        removeFromCart(productId);
        return;
    }
    updateCartUI();
}

function clearCart() {
    cart = [];
    updateCartUI();
}

// ===== CART UI =====
function updateCartUI() {
    const count = getCartCount();
    const total = getCartTotal();
    const countEl = document.getElementById('cart-count');
    const itemsEl = document.getElementById('cart-items');
    const emptyEl = document.getElementById('cart-empty');
    const footerEl = document.getElementById('cart-footer');
    const subtotalEl = document.getElementById('cart-subtotal');
    const totalEl = document.getElementById('cart-total');

    // Badge
    countEl.textContent = count;
    if (count > 0) {
        countEl.classList.add('visible');
        countEl.classList.remove('bump');
        void countEl.offsetWidth; // force reflow
        countEl.classList.add('bump');
    } else {
        countEl.classList.remove('visible');
    }

    // Items
    if (cart.length === 0) {
        emptyEl.style.display = '';
        footerEl.classList.add('hidden');
        // Remove all cart-item elements
        itemsEl.querySelectorAll('.cart-item').forEach(el => el.remove());
        return;
    }

    emptyEl.style.display = 'none';
    footerEl.classList.remove('hidden');

    // Rebuild items
    const existingItems = itemsEl.querySelectorAll('.cart-item');
    existingItems.forEach(el => el.remove());

    cart.forEach(item => {
        const div = document.createElement('div');
        div.className = 'cart-item';
        div.dataset.id = item.id;
        div.innerHTML =
            '<span class="cart-item-icon">' + item.icon + '</span>' +
            '<div class="cart-item-info">' +
                '<div class="cart-item-name">' + item.name + '</div>' +
                '<div class="cart-item-price">$' + (item.price * item.qty).toFixed(2) + '</div>' +
            '</div>' +
            '<div class="cart-item-controls">' +
                '<button class="cart-qty-btn" data-action="minus" data-id="' + item.id + '">-</button>' +
                '<span class="cart-qty">' + item.qty + '</span>' +
                '<button class="cart-qty-btn" data-action="plus" data-id="' + item.id + '">+</button>' +
            '</div>' +
            '<button class="cart-item-remove" data-id="' + item.id + '">&times;</button>';
        itemsEl.appendChild(div);
    });

    subtotalEl.textContent = '$' + total.toFixed(2);
    totalEl.textContent = '$' + total.toFixed(2);
}

// Cart item event delegation
document.getElementById('cart-items').addEventListener('click', function(e) {
    const btn = e.target.closest('[data-action]');
    if (btn) {
        const id = btn.dataset.id;
        if (btn.dataset.action === 'plus') updateQty(id, 1);
        else if (btn.dataset.action === 'minus') updateQty(id, -1);
        return;
    }
    const removeBtn = e.target.closest('.cart-item-remove');
    if (removeBtn) {
        removeFromCart(removeBtn.dataset.id);
    }
});

// ===== CART SIDEBAR =====
const cartOverlay = document.getElementById('cart-overlay');
const cartSidebar = document.getElementById('cart-sidebar');

function openCart() {
    cartOverlay.classList.add('open');
    cartSidebar.classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeCart() {
    cartOverlay.classList.remove('open');
    cartSidebar.classList.remove('open');
    document.body.style.overflow = '';
}

document.getElementById('cart-btn').addEventListener('click', openCart);
document.getElementById('cart-close').addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);
document.getElementById('clear-cart-btn').addEventListener('click', function() {
    clearCart();
    showToast('Cart cleared');
});

// ===== CHECKOUT / ORDER PLACED =====
document.getElementById('checkout-btn').addEventListener('click', function() {
    if (cart.length === 0) return;
    closeCart();
    showOrderModal();
});

function showOrderModal() {
    const modal = document.getElementById('order-modal');
    const listEl = document.getElementById('order-summary-list');
    const totalEl = document.getElementById('order-total-display');

    listEl.innerHTML = '';
    cart.forEach(item => {
        const div = document.createElement('div');
        div.className = 'order-summary-item';
        div.innerHTML =
            '<span class="item-name">' + item.icon + ' ' + item.name + ' <span class="item-qty">x' + item.qty + '</span></span>' +
            '<span class="item-price">$' + (item.price * item.qty).toFixed(2) + '</span>';
        listEl.appendChild(div);
    });

    totalEl.innerHTML =
        '<span class="total-label">Total Paid</span>' +
        '<span class="total-value">$' + getCartTotal().toFixed(2) + '</span>';

    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
}

document.getElementById('order-modal-close').addEventListener('click', function() {
    document.getElementById('order-modal').classList.remove('open');
    document.body.style.overflow = '';
    clearCart();
    showToast('Thank you for your order!');
});

// Close order modal on backdrop click
document.getElementById('order-modal').addEventListener('click', function(e) {
    if (e.target === this) {
        document.getElementById('order-modal-close').click();
    }
});

// ===== PRODUCT DETAIL MODAL =====
let currentProduct = null;
let productModalQty = 1;

function openProductModal(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;
    currentProduct = product;
    productModalQty = 1;

    document.getElementById('product-modal-icon').textContent = product.icon;
    document.getElementById('product-modal-badge').textContent = product.badge;
    document.getElementById('product-modal-badge').className = 'product-modal-badge' + (product.badgeClass ? ' ' + product.badgeClass : '');
    document.getElementById('product-modal-name').textContent = product.name;
    document.getElementById('product-modal-desc').textContent = product.desc;
    document.getElementById('product-modal-price').textContent = '$' + product.price.toFixed(2);
    document.getElementById('pm-qty').textContent = '1';

    const detailsEl = document.getElementById('product-modal-details');
    detailsEl.innerHTML =
        '<div class="product-detail-item"><span class="product-detail-label">Calories</span><span class="product-detail-value">' + product.calories + '</span></div>' +
        '<div class="product-detail-item"><span class="product-detail-label">' + product.nutrient + '</span><span class="product-detail-value">' + product.nutrientVal + '</span></div>' +
        '<div class="product-detail-item"><span class="product-detail-label">Sugar</span><span class="product-detail-value">' + product.sugar + '</span></div>';

    // Set accent color for header glow
    const header = document.querySelector('.product-modal-header');
    header.style.background = 'radial-gradient(ellipse at center top, ' + product.color + '18, transparent 70%)';

    document.getElementById('product-modal').classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeProductModal() {
    document.getElementById('product-modal').classList.remove('open');
    document.body.style.overflow = '';
    currentProduct = null;
}

document.getElementById('product-modal-close').addEventListener('click', closeProductModal);
document.getElementById('product-modal').addEventListener('click', function(e) {
    if (e.target === this) closeProductModal();
});

// Qty controls in product modal
document.getElementById('pm-qty-minus').addEventListener('click', function() {
    if (productModalQty > 1) {
        productModalQty--;
        document.getElementById('pm-qty').textContent = productModalQty;
    }
});
document.getElementById('pm-qty-plus').addEventListener('click', function() {
    productModalQty++;
    document.getElementById('pm-qty').textContent = productModalQty;
});

// Add to cart from product modal
document.getElementById('pm-add-cart').addEventListener('click', function() {
    if (!currentProduct) return;
    addToCart(currentProduct.id, productModalQty);
    closeProductModal();
});

// Buy now from product modal
document.getElementById('pm-buy-now').addEventListener('click', function() {
    if (!currentProduct) return;
    // Clear cart, add this item, then immediately checkout
    cart = [];
    addToCart(currentProduct.id, productModalQty);
    closeProductModal();
    showOrderModal();
});

// ===== HOOK UP FLAVOUR CARD BUTTONS =====
document.querySelectorAll('.btn-card').forEach(function(btn) {
    btn.addEventListener('click', function(e) {
        e.stopPropagation();
        const card = btn.closest('.flavour-card');
        const productId = card.id.replace('flavour-', '');
        openProductModal(productId);
    });
});

// Also open product modal when clicking on a flavour card itself
document.querySelectorAll('.flavour-card').forEach(function(card) {
    card.addEventListener('click', function(e) {
        if (e.target.closest('.btn-card')) return; // already handled
        const productId = card.id.replace('flavour-', '');
        openProductModal(productId);
    });
    card.style.cursor = 'pointer';
});

// ===== MENU PAGE =====
const menuPage = document.getElementById('menu-page');
const menuCloseBtn = document.getElementById('menu-close-btn');
const menuGrid = document.getElementById('menu-grid');

function openMenuPage() {
    renderMenuItems('all');
    menuPage.classList.add('open');
    menuCloseBtn.classList.add('visible');
    document.body.style.overflow = 'hidden';
}

function closeMenuPage() {
    menuPage.classList.remove('open');
    menuCloseBtn.classList.remove('visible');
    document.body.style.overflow = '';
}

document.getElementById('menu-nav-link').addEventListener('click', function(e) {
    e.preventDefault();
    openMenuPage();
});
document.getElementById('menu-mobile-link').addEventListener('click', function(e) {
    e.preventDefault();
    document.getElementById('mobile-menu').classList.remove('open');
    document.body.style.overflow = '';
    openMenuPage();
});
menuCloseBtn.addEventListener('click', closeMenuPage);

// Menu filters
document.querySelectorAll('.menu-filter-btn').forEach(function(btn) {
    btn.addEventListener('click', function() {
        document.querySelectorAll('.menu-filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderMenuItems(btn.dataset.filter);
    });
});

function renderMenuItems(filter) {
    let items = PRODUCTS;
    if (filter && filter !== 'all') {
        items = PRODUCTS.filter(function(p) { return p.tags.indexOf(filter) !== -1; });
    }

    menuGrid.innerHTML = '';
    items.forEach(function(product, i) {
        const div = document.createElement('div');
        div.className = 'menu-item';
        div.style.animationDelay = (i * 0.06) + 's';
        div.dataset.id = product.id;
        div.innerHTML =
            '<span class="menu-item-icon">' + product.icon + '</span>' +
            '<div class="menu-item-info">' +
                '<div class="menu-item-name">' + product.name + '</div>' +
                '<div class="menu-item-desc">' + product.desc + '</div>' +
                '<div class="menu-item-bottom">' +
                    '<span class="menu-item-price">$' + product.price.toFixed(2) + '</span>' +
                    '<span class="menu-item-tag">' + product.badge + '</span>' +
                '</div>' +
            '</div>' +
            '<button class="menu-item-add" data-id="' + product.id + '">+</button>';
        menuGrid.appendChild(div);
    });

    // Animate items in
    requestAnimationFrame(function() {
        menuGrid.querySelectorAll('.menu-item').forEach(function(item, i) {
            item.style.opacity = '0';
            item.style.transform = 'translateY(20px)';
            setTimeout(function() {
                item.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
                item.style.opacity = '1';
                item.style.transform = 'translateY(0)';
            }, i * 60);
        });
    });
}

// Menu item clicks
menuGrid.addEventListener('click', function(e) {
    const addBtn = e.target.closest('.menu-item-add');
    if (addBtn) {
        e.stopPropagation();
        const id = addBtn.dataset.id;
        closeMenuPage();
        setTimeout(function() { openProductModal(id); }, 300);
        return;
    }
    const menuItem = e.target.closest('.menu-item');
    if (menuItem) {
        const id = menuItem.dataset.id;
        closeMenuPage();
        setTimeout(function() { openProductModal(id); }, 300);
    }
});

// ===== GSAP ANIMATIONS =====
gsap.registerPlugin(ScrollTrigger);

const heroTL = gsap.timeline({ delay: 0.3 });
heroTL
    .to('.hero-badge', { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' })
    .to('.hero-title', { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, '-=0.4')
    .to('.hero-subtitle', { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, '-=0.4')
    .to('.hero-actions', { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, '-=0.3');

function revealOnScroll(selector) {
    gsap.utils.toArray(selector).forEach(function(el, i) {
        ScrollTrigger.create({
            trigger: el,
            start: 'top 85%',
            onEnter: function() {
                el.classList.add('visible');
                gsap.fromTo(el,
                    { opacity: 0, y: 40, rotateX: 5 },
                    { opacity: 1, y: 0, rotateX: 0, duration: 0.8, delay: i * 0.05, ease: 'power3.out' }
                );
            },
            once: true
        });
    });
}

revealOnScroll('.flavour-card');
revealOnScroll('.team-card');

gsap.utils.toArray('.section-header').forEach(function(header) {
    gsap.fromTo(header, { opacity: 0, y: 30 }, {
        opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: header, start: 'top 85%', once: true }
    });
});

gsap.fromTo('.contact-info', { opacity: 0, x: -40 }, {
    opacity: 1, x: 0, duration: 0.8, ease: 'power3.out',
    scrollTrigger: { trigger: '.contact-wrapper', start: 'top 80%', once: true }
});
gsap.fromTo('.contact-form', { opacity: 0, x: 40 }, {
    opacity: 1, x: 0, duration: 0.8, ease: 'power3.out',
    scrollTrigger: { trigger: '.contact-wrapper', start: 'top 80%', once: true }
});

// ===== NAVBAR =====
const nav = document.getElementById('main-nav');
window.addEventListener('scroll', function() {
    nav.classList.toggle('scrolled', window.scrollY > 50);
});

const sections = document.querySelectorAll('.section');
const navLinks = document.querySelectorAll('.nav-link[data-section]');

window.addEventListener('scroll', function() {
    let current = '';
    sections.forEach(function(section) {
        const top = section.offsetTop - 200;
        if (window.scrollY >= top) current = section.getAttribute('id');
    });
    navLinks.forEach(function(link) {
        link.classList.toggle('active', link.dataset.section === current);
    });
});

// Mobile menu
const navToggle = document.getElementById('nav-toggle');
const mobileMenu = document.getElementById('mobile-menu');

navToggle.addEventListener('click', function() {
    mobileMenu.classList.toggle('open');
    document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
});

document.querySelectorAll('.mobile-link').forEach(function(link) {
    link.addEventListener('click', function() {
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
    });
});

// ===== 3D TILT ON CARDS =====
document.querySelectorAll('.flavour-card, .team-card').forEach(function(card) {
    card.addEventListener('mousemove', function(e) {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -6;
        const rotateY = ((x - centerX) / centerX) * 6;

        card.style.transform = 'perspective(800px) rotateX(' + rotateX + 'deg) rotateY(' + rotateY + 'deg) translateY(-8px) scale(1.02)';

        const glow = card.querySelector('.card-glow');
        if (glow) {
            glow.style.background = 'radial-gradient(circle at ' + x + 'px ' + y + 'px, rgba(255,107,53,0.12), transparent 60%)';
            glow.style.opacity = '1';
        }
    });

    card.addEventListener('mouseleave', function() {
        card.style.transform = '';
        const glow = card.querySelector('.card-glow');
        if (glow) glow.style.opacity = '0';
    });
});

// ===== TOAST =====
function showToast(message) {
    const toast = document.getElementById('toast');
    const msg = document.getElementById('toast-message');
    msg.textContent = message;
    toast.classList.add('show');
    setTimeout(function() { toast.classList.remove('show'); }, 3000);
}

// ===== CONTACT FORM =====
document.getElementById('contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const btn = document.getElementById('btn-submit');
    btn.querySelector('span').textContent = 'Sending...';
    btn.disabled = true;

    setTimeout(function() {
        showToast('Message sent successfully!');
        btn.querySelector('span').textContent = 'Send Message';
        btn.disabled = false;
        e.target.reset();
    }, 1500);
});

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
    anchor.addEventListener('click', function(e) {
        const href = anchor.getAttribute('href');
        if (href === '#') return; // skip menu links
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// ===== KEYBOARD SHORTCUTS =====
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        if (document.getElementById('product-modal').classList.contains('open')) {
            closeProductModal();
        } else if (document.getElementById('order-modal').classList.contains('open')) {
            document.getElementById('order-modal-close').click();
        } else if (cartSidebar.classList.contains('open')) {
            closeCart();
        } else if (menuPage.classList.contains('open')) {
            closeMenuPage();
        } else if (document.getElementById('chat-panel').classList.contains('open')) {
            document.getElementById('chat-close').click();
        }
    }
});

// ===== CHATBOT =====
(function initChatbot() {
    const chatToggle = document.getElementById('chat-toggle');
    const chatPanel = document.getElementById('chat-panel');
    const chatClose = document.getElementById('chat-close');
    const chatForm = document.getElementById('chat-form');
    const chatInput = document.getElementById('chat-input');
    const chatMessages = document.getElementById('chat-messages');
    const chatSuggestions = document.getElementById('chat-suggestions');

    function openChat() {
        chatPanel.classList.add('open');
        chatToggle.style.display = 'none';
        chatInput.focus();
    }
    function closeChat() {
        chatPanel.classList.remove('open');
        chatToggle.style.display = '';
    }

    chatToggle.addEventListener('click', openChat);
    chatClose.addEventListener('click', closeChat);

    function scrollToBottom() {
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function addMessage(text, sender) {
        const div = document.createElement('div');
        div.className = 'chat-message ' + sender;
        div.innerHTML = '<div class="chat-bubble">' + escapeHtml(text).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br>') + '</div>';
        chatMessages.appendChild(div);
        scrollToBottom();
    }

    function escapeHtml(str) {
        return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
    }

    function setChips(chips) {
        chatSuggestions.innerHTML = '';
        if (!chips || chips.length === 0) {
            chips = [
                { text: 'Suggest a flavour', msg: 'Suggest a flavour' },
                { text: 'Low sugar', msg: 'Low sugar options?' },
                { text: 'Bestsellers', msg: 'Bestsellers' },
                { text: 'Delivery', msg: 'Delivery info' }
            ];
        }
        chips.forEach(function(c) {
            const btn = document.createElement('button');
            btn.className = 'chat-chip';
            btn.textContent = c.text || c;
            btn.addEventListener('click', function() {
                handleUserMessage(c.msg || c);
            });
            chatSuggestions.appendChild(btn);
        });
    }

    function handleUserMessage(text) {
        addMessage(text, 'user');
        const reply = getBotReply(text.toLowerCase());
        setTimeout(function() {
            addMessage(reply.text, 'bot');
            if (reply.chips) {
                setChips(reply.chips);
            } else {
                setChips(null);
            }
        }, 500);
    }

    function getBotReply(msg) {
        if (/suggest|recommend|which|what should|help me choose/.test(msg)) {
            return {
                text: "I'd love to help! What vibe are you going for?",
                chips: [
                    { text: 'Energy boost', msg: 'Energy boost' },
                    { text: 'Detox & Wellness', msg: 'Detox & Wellness' },
                    { text: 'Something sweet', msg: 'Something sweet' },
                    { text: 'Summer refresh', msg: 'Summer refresh' }
                ]
            };
        }
        if (/energy|boost|morning|wake/.test(msg)) {
            return { text: "For an energy boost, I recommend **Citrus Sunrise** (Valencia orange + turmeric) or **Golden Glow** (pineapple + lemon + turmeric). Both are packed with Vitamin C!" };
        }
        if (/detox|wellness|cleanse|healthy|green/.test(msg)) {
            return { text: "For detox & wellness, go with **Green Vitality** (kale, apple, cucumber, ginger) or **Golden Glow** — they're low in sugar and loaded with nutrients." };
        }
        if (/sweet|sugar|dessert/.test(msg) && !/low|less/.test(msg)) {
            return { text: "Sweet tooth? Try **Tropical Wave** (mango + passion fruit) or **Berry Fusion** (wild blueberries + açaí). If you want low sugar, Green Vitality has only 10g!" };
        }
        if (/summer|refresh|watermelon|cool/.test(msg)) {
            return { text: "Beat the heat with **Watermelon Chill** (watermelon + mint + lime) or **Tropical Wave** — both are incredibly refreshing!" };
        }
        if (/low sugar|less sugar|diabetic|keto/.test(msg)) {
            return { text: "Our lowest sugar options are:\n\n**Green Vitality** — 10g sugar, 75 cal\n**Berry Fusion** — 14g sugar, 95 cal\n**Golden Glow** — 15g sugar, 100 cal" };
        }
        if (/best|popular|bestseller/.test(msg)) {
            return { text: "Our top sellers are:\n\n**Citrus Sunrise** — the crowd favourite\n**Tropical Wave** — fan favourite\n**Watermelon Chill** — perfect for summer" };
        }
        if (/price|cost|how much|expensive/.test(msg)) {
            return { text: "Our juices range from **$7.99** to **$9.99**. Delivery is FREE on all orders!" };
        }
        if (/deliver|shipping|order|buy/.test(msg)) {
            return { text: "We offer **FREE delivery** on all orders! You can place an order directly through the site by adding flavours to your cart and hitting checkout." };
        }
        if (/contact|phone|email|call/.test(msg)) {
            return { text: "Reach us at:\n\nEmail: hello@zestandflow.com\nPhone: +1 (800) 555-9876\nAddress: Pakistan" };
        }
        if (/menu|flavour|drink|juice|all/.test(msg)) {
            return { text: "We have 6 handcrafted cold-pressed juices:\n\nCitrus Sunrise\nBerry Fusion\nTropical Wave\nGreen Vitality\nWatermelon Chill\nGolden Glow\n\nCheck out the Menu or Flavours section!" };
        }
        if (/hello|hi|hey/.test(msg)) {
            return { text: "Hey there! I'm your Juice Assistant. Ask me about flavours, recommendations, or orders!" };
        }
        if (/thank/.test(msg)) {
            return { text: "You're welcome! Enjoy your Zest & Flow experience!" };
        }
        if (/bye|goodbye|see you/.test(msg)) {
            return { text: "See you soon! Stay zesty!" };
        }
        return { text: "Hmm, I'm not sure I understood that. Try asking about flavours, bestsellers, low sugar options, or delivery!" };
    }

    chatForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const text = chatInput.value.trim();
        if (!text) return;
        chatInput.value = '';
        handleUserMessage(text);
    });

    // Wire up initial HTML chips
    chatSuggestions.querySelectorAll('.chat-chip').forEach(function(btn) {
        btn.addEventListener('click', function() {
            handleUserMessage(btn.dataset.msg || btn.textContent);
        });
    });
})();

// ==========================================================================
// BASE DE DATOS REAL DE PRODUCTOS CON ARREGLOS DE MÚLTIPLES IMÁGENES 🧸📸
// ==========================================================================
const productsJSON = `[
    { 
        "id": 1, 
        "name": "Yoshi", 
        "category": "peluches", 
        "price": 48000, 
        "desc": "Demasiado Tierno Para dejarlo ir... Yoshi llegó para robar corazónes. ", 
        "images": ["imagenes/yoshi.jpg", "imagenes/yoshi1.jpg", "imagenes/yoshi2.jpg"] 
    },
    { 
        "id": 2, 
        "name": "Doraemon", 
        "category": "peluches", 
        "price": 55000, 
        "desc": "Si Doraemon pudiera sacar algo de su bolsillo mágico, seguro sería este peluche para ti. ", 
        "images": ["imagenes/Doraemon.png"] 
    },
    { 
        "id": 3, 
        "name": "Sullivan", 
        "category": "peluches", 
        "price": 45000, 
        "desc": "Sullivan bebé incluye una manta, y lo puedes usar como bolso o peluche decorativo.", 
        "images": ["imagenes/Sullivan.jpg", "imagenes/Sullivan1.jpg"] 
    },
    { 
        "id": 4, 
        "name": "Hello kitty", 
        "category": "peluches", 
        "price": 45000, 
        "desc": "Un regalo que derrite corazónes: Hello Kitty.", 
        "images": ["imagenes/Hellokitty.png", "imagenes/Hellokitty1.png"] 
    },
    { 
        "id": 5, 
        "name": "Pinguino", 
        "category": "peluches", 
        "price": 52000, 
        "desc": "Pequeño, suave y perfecto para regalar amor.", 
        "images": ["imagenes/pinguino.jpg", "imagenes/pinguino1.jpg", "imagenes/pinguino2.jpg", "imagenes/pinguino3.jpg", "imagenes/pinguino4.jpg"] 
    },
    { 
        "id": 6, 
        "name": "Elefante", 
        "category": "peluches", 
        "price": 48000, 
        "desc": "Suavidad que enamora a primera vista.", 
        "images": ["imagenes/elefante.jpg", "imagenes/elefante1.jpg", "imagenes/elefante2.jpg"] 
    },
    { 
        "id": 7, 
        "name": "Capibara", 
        "category": "peluches", 
        "price": 42000, 
        "desc": "Es un peluche que viene con su manta estampada de Capibara, lo puedes usar como bolso, para guardar tu pijama y para decorar tu habitación.", 
        "images": ["imagenes/capibara.jpg", "imagenes/capibara1.jpg"] 
    },
    { 
        "id": 8, 
        "name": "Stich", 
        "category": "peluches", 
        "price": 65000, 
        "desc": "Demasiada ternura en un solo peluche.", 
        "images": ["imagenes/stich.jpg", "imagenes/stich1.jpg"] 
    }
]`;

const products = JSON.parse(productsJSON);
let cart = JSON.parse(localStorage.getItem('cositeria_cart')) || [];

const WHATSAPP_PHONE = '573155096129'; 

const formatCOP = (amount) => {
    return new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 }).format(amount);
};

const showToast = (message) => {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<i class="fa-solid fa-heart" style="color:var(--primary)"></i> ${message}`;
    container.appendChild(toast);
    setTimeout(() => { toast.remove(); }, 2500);
};

// MULTI-PARTÍCULAS MÁGICAS AL PULSAR BOTÓN
const spawnMagicParticles = (event) => {
    if (!event) return;
    const btn = event.currentTarget;
    const rect = btn.getBoundingClientRect();
    const particleTypes = ['🎉', '💖', '✨', '🌸', '🧸'];

    for (let i = 0; i < 12; i++) {
        const particle = document.createElement('span');
        particle.className = 'magic-particle';
        particle.innerText = particleTypes[Math.floor(Math.random() * particleTypes.length)];
        
        const xInside = rect.left + rect.width / 2 + window.scrollX;
        const yInside = rect.top + rect.height / 2 + window.scrollY;
        
        particle.style.left = `${xInside}px`;
        particle.style.top = `${yInside}px`;

        const angle = Math.random() * Math.PI * 2;
        const velocity = 40 + Math.random() * 70;
        const xDest = Math.cos(angle) * velocity;
        const yDest = Math.sin(angle) * velocity;
        const rotation = Math.random() * 360;

        particle.style.setProperty('--x', `${xDest}px`);
        particle.style.setProperty('--y', `${yDest}px`);
        particle.style.setProperty('--r', `${rotation}deg`);

        document.body.appendChild(particle);
        setTimeout(() => particle.remove(), 800);
    }
};

// EFECTO LUPA EN LAS IMÁGENES DE LAS TARJETAS
const initZoomEffects = () => {
    const images = document.querySelectorAll('.product-image');
    images.forEach(container => {
        const img = container.querySelector('img');
        container.parentElement.classList.add('js-zoom-active');

        container.addEventListener('mousemove', (e) => {
            const rect = container.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const xPercent = (x / rect.width) * 100;
            const yPercent = (y / rect.height) * 100;

            img.style.transformOrigin = `${xPercent}% ${yPercent}%`;
            img.style.transform = 'scale(1.3)';
        });

        container.addEventListener('mouseleave', () => {
            img.style.transformOrigin = 'center center';
            img.style.transform = 'scale(1)';
        });
    });
};

// RENDERIZAR VITRINA DE PRODUCTOS
const renderProducts = (items) => {
    const grid = document.getElementById('product-grid');
    grid.innerHTML = '';
    
    if(items.length === 0) {
        grid.innerHTML = '<p style="grid-column: 1/-1; text-align:center; color:var(--text-muted); padding: 20px;">No encontramos cositas con ese nombre 🥺</p>';
        return;
    }

    items.forEach(prod => {
        const card = document.createElement('div');
        card.className = 'product-card';
        // Seleccionamos la primera foto del arreglo de imágenes como portada
        const coverImage = prod.images && prod.images.length > 0 ? prod.images[0] : 'imagenes/yoshi.png';
        
        card.innerHTML = `
            <div class="product-image" onclick="openGallery(${prod.id})" title="Haz clic para ver todas las fotos de ${prod.name}">
                <img src="${coverImage}" alt="${prod.name}" loading="lazy">
            </div>
            <div class="product-info">
                <div>
                    <h3 class="product-title">${prod.name}</h3>
                    <p style="font-size:0.85rem; color:var(--text-muted); margin-bottom:12px;">${prod.desc}</p>
                </div>
                <div>
                    <div class="price">${formatCOP(prod.price)}</div>
                    <button class="add-to-cart-btn" onclick="addToCart(${prod.id}, event)">Añadir al Carrito</button>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });

    initZoomEffects();
};

// FUNCIÓN PARA ABRIR LA GALERÍA FLOTANTE MULTI-FOTO
const openGallery = (id) => {
    const product = products.find(p => p.id === id);
    if (!product || !product.images || product.images.length === 0) return;

    const galleryModal = document.getElementById('gallery-modal');
    const overlay = document.getElementById('cart-overlay');
    const title = document.getElementById('gallery-title');
    const mainImg = document.getElementById('gallery-main-img');
    const thumbsContainer = document.getElementById('gallery-thumbnails');

    title.innerText = product.name;
    mainImg.src = product.images[0];
    thumbsContainer.innerHTML = '';

    // Pintamos cada una de las miniaturas abajo de la foto principal
    product.images.forEach((imgUrl, index) => {
        const thumb = document.createElement('img');
        thumb.src = imgUrl;
        thumb.alt = `${product.name} foto ${index + 1}`;
        thumb.className = `thumb-img ${index === 0 ? 'thumb-active' : ''}`;
        
        // Al hacer click sobre la miniatura cambiamos la visualización central
        thumb.addEventListener('click', () => {
            mainImg.src = imgUrl;
            document.querySelectorAll('.thumb-img').forEach(t => t.classList.remove('thumb-active'));
            thumb.classList.add('thumb-active');
        });

        thumbsContainer.appendChild(thumb);
    });

    galleryModal.classList.add('active');
    overlay.classList.add('active');
};

const addToCart = (id, event) => {
    const product = products.find(p => p.id === id);
    const existing = cart.find(item => item.id === id);
    
    if(existing) {
        existing.qty += 1;
    } else {
        cart.push({ ...product, qty: 1 });
    }
    
    saveCart();
    updateCartUI();
    
    spawnMagicParticles(event);
    triggerCartIconPop();
    
    showToast(`¡Añadido con éxito! ✨`);
};

// ANIMACIÓN POP EN EL ICONO DE LA NAVBAR
const triggerCartIconPop = () => {
    const cartIcon = document.getElementById('cart-icon-container');
    if (cartIcon) {
        cartIcon.classList.remove('cart-pop-active');
        void cartIcon.offsetWidth; 
        cartIcon.classList.add('cart-pop-active');
        setTimeout(() => cartIcon.classList.remove('cart-pop-active'), 450);
    }
};

const updateQty = (id, change) => {
    const item = cart.find(item => item.id === id);
    if(item) {
        item.qty += change;
        if(item.qty <= 0) {
            cart = cart.filter(i => i.id !== id);
        }
        saveCart();
        updateCartUI();
    }
};

const saveCart = () => localStorage.setItem('cositeria_cart', JSON.stringify(cart));

// ACTUALIZAR RENDER DEL CARRITO DE COMPRAS SIDEBAR
const updateCartUI = () => {
    const container = document.getElementById('cart-items');
    container.innerHTML = '';
    let total = 0, count = 0;

    cart.forEach(item => {
        const subtotalItem = item.price * item.qty;
        total += subtotalItem;
        count += item.qty;
        
        const cartProductImage = item.images && item.images.length > 0 ? item.images[0] : 'imagenes/yoshi.png';
        
        container.innerHTML += `
            <div class="cart-item">
                <img src="${cartProductImage}" alt="${item.name}">
                <div class="cart-item-info">
                    <h4 style="font-size:0.95rem; line-height:1.2;">${item.name}</h4>
                    <span style="color:var(--primary); font-weight:700; font-size:0.9rem;">${formatCOP(item.price)}</span>
                    <div class="qty-controls">
                        <button class="qty-btn" onclick="updateQty(${item.id}, -1)">-</button>
                        <span style="font-weight:bold;">${item.qty}</span>
                        <button class="qty-btn" onclick="updateQty(${item.id}, 1)">+</button>
                    </div>
                </div>
            </div>
        `;
    });

    if(cart.length === 0) {
        container.innerHTML = '<p style="text-align:center; color:var(--text-muted); padding-top:30px;">El carrito está vacío 🥺 <br>¡Agrega un peluche lindo!</p>';
    }
    
    document.getElementById('cart-count').innerText = count;
    document.getElementById('cart-subtotal').innerText = formatCOP(total);
    document.getElementById('cart-total').innerText = formatCOP(total);
    document.getElementById('checkout-final-total').innerText = formatCOP(total);
};

// GESTIÓN DE EVENTOS DOM
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        const loader = document.getElementById('loader');
        if(loader) loader.style.opacity = '0';
        setTimeout(() => { if(loader) loader.style.display = 'none'; }, 400);
    }, 600);

    renderProducts(products);
    updateCartUI();

    document.getElementById('category-filter').addEventListener('change', (e) => {
        const val = e.target.value;
        const filtered = val === 'all' ? products : products.filter(p => p.category === val);
        renderProducts(filtered);
    });

    document.getElementById('search-input').addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        const filtered = products.filter(p => p.name.toLowerCase().includes(query) || p.desc.toLowerCase().includes(query));
        renderProducts(filtered);
    });

    const sidebar = document.getElementById('cart-sidebar');
    const overlay = document.getElementById('cart-overlay');
    const checkoutModal = document.getElementById('checkout-modal');
    const galleryModal = document.getElementById('gallery-modal');
    
    document.querySelectorAll('.cart-toggle').forEach(btn => {
        btn.addEventListener('click', () => { sidebar.classList.add('active'); overlay.classList.add('active'); });
    });
    
    document.getElementById('close-cart').addEventListener('click', () => { sidebar.classList.remove('active'); overlay.classList.remove('active'); });
    document.getElementById('close-checkout').addEventListener('click', () => { checkoutModal.classList.remove('active'); overlay.classList.remove('active'); });
    document.getElementById('close-gallery').addEventListener('click', () => { galleryModal.classList.remove('active'); overlay.classList.remove('active'); });

    // Cierre general haciendo click por fuera en la capa oscura
    overlay.addEventListener('click', () => { 
        sidebar.classList.remove('active'); 
        checkoutModal.classList.remove('active'); 
        galleryModal.classList.remove('active'); 
        overlay.classList.remove('active'); 
    });

    document.getElementById('checkout-btn').addEventListener('click', () => {
        if(cart.length === 0) {
            alert('¡Tu carrito está vacío, agrega productos primero!');
            return;
        }
        sidebar.classList.remove('active');
        checkoutModal.classList.add('active');
        overlay.classList.add('active');
    });

    // PROCESAR PEDIDO Y ENVIAR FORMATEADO A WHATSAPP
    document.getElementById('checkout-form').addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('customer-name').value;
        const address = document.getElementById('customer-address').value;
        const phone = document.getElementById('customer-phone').value;
        const notes = document.getElementById('customer-notes').value;

        let mensaje = `✨ *NUEVO PEDIDO - LA COSITERÍA GIFT SHOP* ✨\n\n`;
        mensaje += `👤 *Cliente:* ${name}\n`;
        mensaje += `📍 *Dirección Pasto:* ${address}\n`;
        mensaje += `📞 *Celular:* ${phone}\n`;
        if(notes) mensaje += `📝 *Nota Especial:* ${notes}\n`;
        mensaje += `\n🛍️ *PRODUCTOS SOLICITADOS:*\n`;
        
        let granTotal = 0;
        cart.forEach(item => {
            const sub = item.price * item.qty;
            granTotal += sub;
            mensaje += `• ${item.qty}x ${item.name} (${formatCOP(item.price)} c/u) -> *Subtotal: ${formatCOP(sub)}*\n`;
        });

        mensaje += `\n💰 *TOTAL NETO A TRANSFERIR:* ${formatCOP(granTotal)}\n\n`;
        mensaje += `Por favor, envíame los datos de tu Nequi o Daviplata para realizar el pago de inmediato. ¡Muchas gracias! 💕`;

        const urlWhatsApp = `https://api.whatsapp.com/send?phone=${WHATSAPP_PHONE}&text=${encodeURIComponent(mensaje)}`;
        window.open(urlWhatsApp, '_blank');
        
        cart = [];
        saveCart();
        updateCartUI();
        checkoutModal.classList.remove('active');
        overlay.classList.remove('active');
        showToast("¡Pedido enviado! Revisa tu WhatsApp para coordinar 🎁");
    });

    document.getElementById('theme-toggle').addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const targetTheme = currentTheme === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', targetTheme);
        document.getElementById('theme-toggle').innerHTML = targetTheme === 'light' ? '<i class="fa-solid fa-moon"></i>' : '<i class="fa-solid fa-sun"></i>';
    });

    window.addEventListener('scroll', () => {
        const topBtn = document.getElementById('back-to-top');
        if(window.scrollY > 300) topBtn.classList.add('visible'); else topBtn.classList.remove('visible');
        
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        document.getElementById('scroll-progress').style.width = scrolled + '%';
        
        if (window.scrollY > 40) document.querySelector('.navbar').classList.add('scrolled'); 
        else document.querySelector('.navbar').classList.remove('scrolled');
    });
    
    document.getElementById('back-to-top').addEventListener('click', () => window.scrollTo({top: 0, behavior: 'smooth'}));
});
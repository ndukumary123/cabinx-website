/* =========================================
   PRODUCT DATA
========================================= */
const products = [
    {
        id: 1,
        name: "Baby Chest Drawer",
        category: "bedroom",
        price: 10000,
        image: "images/products/baby-chest-drawer.jpg/baby-chest-drawer.jpg",

        badge: "new",
        description: "Elegant 2-in-1 marble nesting coffee table, perfect for saving space while adding a touch of luxury to your living room."
    },
    {
        id: 2,
        name: "3 by 6 Kids Baby Coat Bed with Decorated Sidewheel",
        category: "bedroom",
        price: 10000,
        image: "images/products/kids baby coat bed with decorated sidewheel.jpg/kids baby coat bed with decorated sidewheel.jpg",
        badge: "best",
        description: "Spacious and safe 3 by 6 kids baby cot bed featuring beautifully decorated sidewheels and sturdy construction."
    },
    {
        id: 3,
        name: "3 by 6 Baby Coat Bed",
        category: "bedroom",
        price: 10000,
        image: "images/products/3 by 6 kids baby coat bed.jpg/3 by 6 kids baby coat bed.jpg",
        badge: null,
        description: "Comfortable and secure 3 by 6 baby cot bed designed for a peaceful night's sleep for your little one."
    },
    {
        id: 4,
        name: "Custom Baby Drawer",
        category: "bedroom",
        price: 10000,
        image: "images/products/custom-baby-chest-drawer.jpg/custom-baby-chest-drawer.jpg",
        badge: "sale",
        description: "High-capacity 200 litres Hanmac deep freezer, energy-efficient and perfect for long-term food storage."
    },
    {
        id: 5,
        name: "Custom Mickey and Sofia Changing Table/Dresser",
        category: "bedroom",
        price: 10000,
        image: "images/products/sofia baby chest drawer.jpg/sofia baby chest drawer.jpg",
        badge: null,
        description: "Compact and sturdy baby chest drawer providing ample storage for clothes, diapers, and baby essentials."
    },
    {
        id: 6,
        name: "Executive Bedside Table",
        category: "bedroom",
        price: 3000,
        image: "images/products/executive-bedside-table.jpg/executive-bedside-table.jpg",
        badge: null,
        description: "Premium executive bedside table with smooth drawers and a refined finish to complement your bedroom decor."
    },
    {
        id: 7,
        name: "Custom TV Stand",
        category: "living",
        price: 9500,
        image: "images/products/custom-tv-stand.jpg/custom-tv-stand.jpg",
        badge: "new",
        description: "Customizable TV stand with LED lighting options, multiple compartments, and a modern minimalist design."
    },
    {
        id: 8,
        name: "Executive tv stand with marble coating and light",
        category: "living",
        price: 13500,
        image: "images/products/marble-tv-stand.jpg/marble-tv-stand.jpg",
        badge: null,
        description: "Tailored baby chest drawer with customizable finishes, offering safe and organized storage for nursery items."
    },
    {
        id: 9,
        name: "Modern Executive TV stand with  a functional fire place",
        category: "living",
        price: 13500,
        image: "images/products/executive tv stand.jpg/executive tv stand.jpg",
        badge: null,
        description: "Stylish executive white wooden shoe rack with multiple tiers to keep your footwear organized and accessible."
    },
    {
        id: 10,
        name: "Executive Box Tv Stand With  Marble Top",
        category: "living",
        price: 9500,
        image: "images/products/executive box tv stand.jpg/executive box tv stand.jpg",
        badge: "best",
        description: "Sophisticated executive black marble coffee table with sturdy legs, adding a modern luxury vibe to any space."
    },
    {
        id: 11,
        name: "Modern TV Stand",
        category: "living",
        price: 7000,
        image: "images/products/modern-tv-stand.jpg/modern-tv-stand.jpg",
        badge: null,
        description: "A stylish TV stand with spacious storage shelves, premium wooden finish, and modern design suitable for contemporary living rooms."
    },
    {
        id: 12,
        name: "6 fts Modern Executive oval TV stand ",
        category: "living",
        price: 10000,
        image: "images/products/oval tv stand.jpg/oval tv stand.jpg",
        badge: null,
        description: "Specially designed chest drawer for newborns, featuring smooth edges, safe materials, and convenient storage compartments."
    },
    {
        id: 13,
        name: "White Executive Square Coffee Table",
        category: "living",
        price: 8000,
        image: "images/products/white-square-coffee-table.jpg/white-square-coffee-table.jpg",
        badge: null,
        description: "Chic white executive square coffee table with a glossy finish, perfect for modern and minimalist living room setups."
    },
     {
          id: 14,
        name: "Executive white Coffee  Table With marble topping",
        category: "living",
        price: 8000,
        image: "images/products/marble coffee table.jpg/marble coffee table.jpg",
        badge: null,
        description: "Chic white executive square coffee table with a glossy finish, perfect for modern and minimalist living room setups."
    },
      {
        id: 15,
        name: "Executive glass coffee  table",
        category: "living",
        price: 3500,
        image: "images/products/glass coffee table.jpg/glass coffee table.jpg",
        badge: null,
        description: "Chic white executive square coffee table with a glossy finish, perfect for modern and minimalist living room setups."
    }
   
];

/* =========================================
   DOMContentLoaded
========================================= */
document.addEventListener('DOMContentLoaded', () => {

    /* ---------- LOADER ---------- */
    const loader = document.getElementById('page-loader');
    let loaderHidden = false;
    function hideLoader() {
        if (loaderHidden || !loader) return;
        loaderHidden = true;
        loader.style.opacity = '0';
        setTimeout(() => { loader.style.display = 'none'; }, 500);
    }
    hideLoader();
    setTimeout(hideLoader, 2500);
    window.addEventListener('load', hideLoader);

    /* ---------- PROGRESS BAR & SCROLL TOP ---------- */
    const progressBar = document.getElementById('progress-bar');
    const scrollTopBtn = document.getElementById('scrollTopBtn');

    window.addEventListener('scroll', () => {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        if (progressBar) progressBar.style.width = (winScroll / height) * 100 + '%';
        if (scrollTopBtn) {
            winScroll > 300 ? scrollTopBtn.classList.add('show') : scrollTopBtn.classList.remove('show');
        }
    });
    if (scrollTopBtn) scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    /* ---------- MOBILE MENU ---------- */
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => navLinks.classList.toggle('active'));
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => navLinks.classList.remove('active'));
        });
    }

    /* ---------- SEARCH OVERLAY ---------- */
    const searchToggle = document.getElementById('searchToggle');
    const searchOverlay = document.getElementById('searchOverlay');
    const searchClose = document.getElementById('searchClose');
    if (searchToggle && searchOverlay) {
        searchToggle.addEventListener('click', () => searchOverlay.classList.add('active'));
        searchClose.addEventListener('click', () => searchOverlay.classList.remove('active'));
    }

    /* ---------- DARK MODE ---------- */
    const themeToggle = document.getElementById('themeToggle');
    const html = document.documentElement;
    const savedTheme = localStorage.getItem('cabinx-theme') || 'light';
    html.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const currentTheme = html.getAttribute('data-theme');
            const newTheme = currentTheme === 'light' ? 'dark' : 'light';
            html.setAttribute('data-theme', newTheme);
            localStorage.setItem('cabinx-theme', newTheme);
            updateThemeIcon(newTheme);
        });
    }

    function updateThemeIcon(theme) {
        const icon = themeToggle?.querySelector('i');
        if (icon) {
            icon.className = theme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
        }
    }

    /* ---------- RENDER PRODUCTS ---------- */
    const productsGrid = document.getElementById('productsGrid');
    const noResults = document.getElementById('noResults');

    function renderProducts(items) {
        if (!productsGrid) return;
        productsGrid.innerHTML = '';
        if (items.length === 0) {
            noResults?.classList.add('show');
            return;
        }
        noResults?.classList.remove('show');
        items.forEach(product => {
            const card = document.createElement('div');
            card.className = 'product-card fade-in visible';
            card.setAttribute('data-category', product.category);
            card.setAttribute('data-name', product.name);
            card.innerHTML = `
                ${product.badge ? `<span class="badge ${product.badge}">${product.badge === 'best' ? 'Best Seller' : product.badge === 'new' ? 'New' : 'Sale'}</span>` : ''}
                <div class="product-actions">
                    <button class="product-action-btn wishlist-toggle" data-id="${product.id}" aria-label="Add to wishlist">
                        <i class="fas fa-heart"></i>
                    </button>
                    <button class="product-action-btn cart-add-btn" data-id="${product.id}" aria-label="Add to cart">
                        <i class="fas fa-shopping-cart"></i>
                    </button>
                </div>
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                <div class="product-info">
                    <div class="rating">★★★★★</div>
                    <h3>${product.name}</h3>
                    <p class="category">${product.category.charAt(0).toUpperCase() + product.category.slice(1)}</p>
                    <div class="price">KSh ${product.price.toLocaleString()}</div>
                    <p class="stock">✔ In Stock</p>
                    <div class="product-buttons">
                        <button class="details-btn" data-id="${product.id}">View Details</button>
                        <a href="https://wa.me/254111216841?text=I'm%20interested%20in%20the%20${encodeURIComponent(product.name)}" class="whatsapp-btn" target="_blank" rel="noopener">WhatsApp</a>
                    </div>
                </div>
            `;
            productsGrid.appendChild(card);
        });
        attachProductEvents();
    }

    renderProducts(products);

    /* ---------- PRODUCT EVENTS ---------- */
    function attachProductEvents() {
        // Filter buttons
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const filter = btn.getAttribute('data-filter');
                const filtered = filter === 'all' ? products : products.filter(p => p.category === filter);
                renderProducts(filtered);
            });
        });

        // Search
        const productSearch = document.getElementById('productSearch');
        if (productSearch) {
            productSearch.addEventListener('input', (e) => {
                const term = e.target.value.toLowerCase();
                const filtered = products.filter(p => p.name.toLowerCase().includes(term));
                renderProducts(filtered);
            });
        }

        // Category cards filter
        document.querySelectorAll('.category-card').forEach(card => {
            card.addEventListener('click', () => {
                const filter = card.getAttribute('data-filter');
                document.querySelectorAll('.filter-btn').forEach(b => {
                    b.classList.remove('active');
                    if (b.getAttribute('data-filter') === filter) b.classList.add('active');
                });
                const filtered = filter === 'all' ? products : products.filter(p => p.category === filter);
                renderProducts(filtered);
                document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
            });
        });

        // Wishlist toggle
        document.querySelectorAll('.wishlist-toggle').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const id = parseInt(btn.getAttribute('data-id'));
                toggleWishlist(id);
                btn.classList.toggle('wishlisted');
            });
        });

        // Cart add
        document.querySelectorAll('.cart-add-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const id = parseInt(btn.getAttribute('data-id'));
                addToCart(id);
            });
        });

        // Details button
        document.querySelectorAll('.details-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = parseInt(btn.getAttribute('data-id'));
                openProductModal(id);
            });
        });
    }

    /* ---------- WISHLIST ---------- */
    let wishlist = JSON.parse(localStorage.getItem('cabinx-wishlist') || '[]');
    const wishlistCount = document.getElementById('wishlistCount');
    const wishlistSidebar = document.getElementById('wishlistSidebar');
    const wishlistOverlay = document.getElementById('wishlistOverlay');
    const wishlistToggle = document.getElementById('wishlistToggle');
    const closeWishlist = document.getElementById('closeWishlist');
    const wishlistItems = document.getElementById('wishlistItems');

    function updateWishlistCount() {
        if (wishlistCount) wishlistCount.textContent = wishlist.length;
    }

    function renderWishlist() {
        if (!wishlistItems) return;
        if (wishlist.length === 0) {
            wishlistItems.innerHTML = '<p class="empty-wishlist">Your wishlist is empty.</p>';
            return;
        }
        wishlistItems.innerHTML = wishlist.map(id => {
            const product = products.find(p => p.id === id);
            if (!product) return '';
            return `
                <div class="cart-item">
                    <img src="${product.image}" alt="${product.name}">
                    <div class="cart-item-details">
                        <h4>${product.name}</h4>
                        <p>KSh ${product.price.toLocaleString()}</p>
                    </div>
                    <button class="remove-item" data-id="${product.id}">&times;</button>
                </div>
            `;
        }).join('');

        wishlistItems.querySelectorAll('.remove-item').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = parseInt(btn.getAttribute('data-id'));
                wishlist = wishlist.filter(wId => wId !== id);
                localStorage.setItem('cabinx-wishlist', JSON.stringify(wishlist));
                renderWishlist();
                updateWishlistCount();
                document.querySelectorAll(`.wishlist-toggle[data-id="${id}"]`).forEach(b => b.classList.remove('wishlisted'));
            });
        });
    }

    function toggleWishlist(id) {
        const index = wishlist.indexOf(id);
        if (index > -1) {
            wishlist.splice(index, 1);
        } else {
            wishlist.push(id);
        }
        localStorage.setItem('cabinx-wishlist', JSON.stringify(wishlist));
        updateWishlistCount();
        renderWishlist();
    }

    if (wishlistToggle) wishlistToggle.addEventListener('click', () => {
        renderWishlist();
        wishlistSidebar?.classList.add('active');
        wishlistOverlay?.classList.add('active');
    });
    if (closeWishlist) closeWishlist.addEventListener('click', () => {
        wishlistSidebar?.classList.remove('active');
        wishlistOverlay?.classList.remove('active');
    });
    if (wishlistOverlay) wishlistOverlay.addEventListener('click', () => {
        wishlistSidebar?.classList.remove('active');
        wishlistOverlay?.classList.remove('active');
    });

    updateWishlistCount();

    /* ---------- SHOPPING CART ---------- */
    let cart = JSON.parse(localStorage.getItem('cabinx-cart') || '[]');
    const cartToggle = document.getElementById('cartToggle');
    const cartSidebar = document.getElementById('cartSidebar');
    const cartOverlay = document.getElementById('cartOverlay');
    const closeCart = document.getElementById('closeCart');
    const cartItemsContainer = document.getElementById('cartItems');
    const cartTotalEl = document.getElementById('cartTotal');
    const cartCountEl = document.getElementById('cartCount');

    function updateCartCount() {
        const count = cart.reduce((sum, item) => sum + item.quantity, 0);
        if (cartCountEl) cartCountEl.textContent = count;
    }

    function renderCart() {
        if (!cartItemsContainer || !cartTotalEl) return;
        cartItemsContainer.innerHTML = '';
        let total = 0;
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p class="empty-cart">Your cart is empty.</p>';
        } else {
            cart.forEach((item, index) => {
                total += item.price * item.quantity;
                const el = document.createElement('div');
                el.className = 'cart-item';
                el.innerHTML = `
                    <img src="${item.image}" alt="${item.name}">
                    <div class="cart-item-details">
                        <h4>${item.name}</h4>
                        <p>KSh ${item.price.toLocaleString()} x ${item.quantity}</p>
                    </div>
                    <button class="remove-item" data-index="${index}">&times;</button>
                `;
                cartItemsContainer.appendChild(el);
            });
        }
        cartTotalEl.textContent = `KSh ${total.toLocaleString()}`;
        updateCartCount();
        localStorage.setItem('cabinx-cart', JSON.stringify(cart));

        cartItemsContainer.querySelectorAll('.remove-item').forEach(btn => {
            btn.addEventListener('click', () => {
                const index = parseInt(btn.getAttribute('data-index'));
                cart.splice(index, 1);
                renderCart();
            });
        });
    }

    function addToCart(id) {
        const product = products.find(p => p.id === id);
        if (!product) return;
        const existing = cart.find(item => item.id === id);
        if (existing) {
            existing.quantity += 1;
        } else {
            cart.push({ id: product.id, name: product.name, price: product.price, image: product.image, quantity: 1 });
        }
        renderCart();
        cartSidebar?.classList.add('active');
        cartOverlay?.classList.add('active');
    }

    if (cartToggle) cartToggle.addEventListener('click', () => {
        cartSidebar?.classList.add('active');
        cartOverlay?.classList.add('active');
    });
    if (closeCart) closeCart.addEventListener('click', () => {
        cartSidebar?.classList.remove('active');
        cartOverlay?.classList.remove('active');
    });
    if (cartOverlay) cartOverlay.addEventListener('click', () => {
        cartSidebar?.classList.remove('active');
        cartOverlay?.classList.remove('active');
    });

    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (cart.length === 0) return alert('Your cart is empty!');
            let msg = 'Hello Cabinx, I would like to order:%0A';
            let total = 0;
            cart.forEach(item => {
                msg += `- ${item.name} (x${item.quantity}) - KSh ${(item.price * item.quantity).toLocaleString()}%0A`;
                total += item.price * item.quantity;
            });
            msg += `%0ATotal: KSh ${total.toLocaleString()}`;
            window.open(`https://wa.me/254111216841?text=${msg}`, '_blank');
        });
    }

    renderCart();

    /* ---------- PRODUCT MODAL ---------- */
    const productModal = document.getElementById('productModal');
    const modalImage = document.getElementById('modalImage');
    const modalTitle = document.getElementById('modalTitle');
    const modalPrice = document.getElementById('modalPrice');
    const modalDescription = document.getElementById('modalDescription');
    const modalCartBtn = document.getElementById('modalCartBtn');
    const modalWhatsappBtn = document.getElementById('modalWhatsappBtn');
    const closeModal = document.getElementById('closeModal');

    function openProductModal(id) {
        const product = products.find(p => p.id === id);
        if (!product || !productModal) return;
        modalImage.src = product.image;
        modalTitle.textContent = product.name;
        modalPrice.textContent = `KSh ${product.price.toLocaleString()}`;
        modalDescription.textContent = product.description;
        modalCartBtn.setAttribute('data-id', product.id);
        modalWhatsappBtn.href = `https://wa.me/254111216841?text=${encodeURIComponent('I\'m interested in the ' + product.name)}`;
        productModal.classList.add('active');
    }

    if (modalCartBtn) {
        modalCartBtn.addEventListener('click', () => {
            const id = parseInt(modalCartBtn.getAttribute('data-id'));
            addToCart(id);
            productModal?.classList.remove('active');
        });
    }
    if (closeModal) closeModal.addEventListener('click', () => productModal?.classList.remove('active'));
    if (productModal) {
        productModal.addEventListener('click', (e) => {
            if (e.target === productModal) productModal.classList.remove('active');
        });
    }

    /* ---------- GALLERY LIGHTBOX ---------- */
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const closeLightbox = document.getElementById('closeLightbox');

    document.querySelectorAll('.gallery-item').forEach(img => {
        img.addEventListener('click', () => {
            if (!lightbox || !lightboxImg) return;
            lightboxImg.src = img.src;
            lightbox.classList.add('active');
        });
    });
    if (closeLightbox) closeLightbox.addEventListener('click', () => lightbox?.classList.remove('active'));
    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) lightbox.classList.remove('active');
        });
    }

    /* ---------- FAQ ACCORDION ---------- */
    document.querySelectorAll('.faq-question').forEach(btn => {
        btn.addEventListener('click', () => {
            const item = btn.parentElement;
            const isActive = item.classList.contains('active');
            document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));
            if (!isActive) item.classList.add('active');
        });
    });

    /* ---------- ANIMATED COUNTERS ---------- */
    const counters = document.querySelectorAll('.counter');
    const animateCounters = () => {
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            let count = 0;
            const duration = 2000;
            const increment = target / (duration / 20);
            const updateCount = () => {
                count += increment;
                if (count < target) {
                    counter.innerText = Math.ceil(count);
                    setTimeout(updateCount, 20);
                } else {
                    counter.innerText = target + '+';
                }
            };
            updateCount();
        });
    };

    const statsSection = document.querySelector('.stats-section');
    let counted = false;
    if (statsSection) {
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting && !counted) {
                animateCounters();
                counted = true;
            }
        }, { threshold: 0.5 });
        observer.observe(statsSection);
    }

    /* ---------- FADE-IN ANIMATIONS ---------- */
    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.classList.add('visible');
        });
    }, { threshold: 0.1 });
    document.querySelectorAll('.fade-in').forEach(el => fadeObserver.observe(el));

    /* ---------- FORMS ---------- */
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Thank you for your message! We will get back to you soon.');
            contactForm.reset();
        });
    }

    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Thank you for subscribing to our newsletter!');
            newsletterForm.reset();
        });
    }

    /* ---------- ACTIVE NAV LINK ON SCROLL ---------- */
    const sections = document.querySelectorAll('section[id]');
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY + 100;
        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');
            const link = document.querySelector(`.nav-links a[href="#${id}"]`);
            if (link) {
                if (scrollY >= top && scrollY < top + height) {
                    document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
                    link.classList.add('active');
                }
            }
        });
    });

});
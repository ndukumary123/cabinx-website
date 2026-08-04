/* =========================================
   PRODUCT DATA
========================================= */
const products = [
    {
        id: 1,
        name: "Modern Geometric Zigzag Bookshelf",
        category: "Bookshelves",
        price: 4999,
        image: "images/products/bookshelf1.jpg/bookshelf1.jpeg",

        badge: "new",
        description: "Elegant 2-in-1 marble nesting coffee table, perfect for saving space while adding a touch of luxury to your living room."
    },
    {
        id: 2,
        name: "Tree-Shaped Open Bookshelf",
        category: "Book shelves",
        price: 5800,
        image: "images/products/bookshelf2.jpg/bookshelf2.jpeg",
        badge: "best",
        description: "Spacious and safe 3 by 6 kids baby cot bed featuring beautifully decorated sidewheels and sturdy construction."
    },
    {
        id: 3,
        name: "Rotating wooden bookshelf 3 tier",
        category: "Book shelves",
        price: 4500,
        image: "images/products/bookshelf3.jpg/bookshelf3.jpeg",
        badge: null,
        description: "Comfortable and secure 3 by 6 baby cot bed designed for a peaceful night's sleep for your little one."
    },
    {
        id: 4,
        name: "Set of 3 rotating wooden bookshelf",
        category: "Book shelves",
        price: 12000,
        image: "images/products/bookshelf4.jpg/bookshelf4.jpeg",
        badge: "sale",
        description: "High-capacity 200 litres Hanmac deep freezer, energy-efficient and perfect for long-term food storage."
    },
    {
        id: 5,
        name: "Modern 360 Degree Spinning Bookcase Tower – Perfect for Small Spaces",
        category: "Book  shelves",
        price: 9999,
        image: "images/products/bookshelf5.jpg/bookshelf5.jpeg",
        badge: null,
        description: "Compact and sturdy baby chest drawer providing ample storage for clothes, diapers, and baby essentials."
    },
    {
        id: 6,
        name: "Stylish Corner Bookcase Cabinet – Open Shelves + Hidden Storage",
        category: "Book shelves",
        price: 3999,
        image: "images/products/bookshelf6.jpg/bookshelf6.jpeg",
        badge: null,
        description: "Premium executive bedside table with smooth drawers and a refined finish to complement your bedroom decor."
    },
    {
        id: 7,
        name: "Modern Tree Bookshelf with Drawers",
        category: "Book shelves",
        price: 5999,
        image: "images/products/bookshelf7.jpg/bookshelf7.jpeg",
        badge: "new",
        description: "Customizable TV stand with LED lighting options, multiple compartments, and a modern minimalist design."
    },
    {
        id: 8,
        name: "Simple Corner Bookshelf",
        category: "Book shelves",
        price: 3800,
        image: "images/products/bookshelf8.jpg/bookshelf8.jpeg",
        badge: null,
        description: "Tailored baby chest drawer with customizable finishes, offering safe and organized storage for nursery items."
    },
    {
        id: 9,
        name: "Contemporary Geometric Bookcase with Open Compartments ",
        category: "Book shelves",
        price: 6500,
        image: "images/products/bookshelf9.jpg/bookshelf9.jpeg",
        badge: null,
        description: "Stylish executive white wooden shoe rack with multiple tiers to keep your footwear organized and accessible."
    },
    {
        id: 10,
        name: "Contemporary Geometric Bookcase with Open Compartments",
        category: "Book shelves",
        price:6499,
        image: "images/products/bookshelf10.jpg/bookshelf10.jpeg",
        badge: "best",
        description: "Sophisticated executive black marble coffee table with sturdy legs, adding a modern luxury vibe to any space."
    },
    {
        id: 11,
        name: "Wooden ironing board",
        category: "Iron boards",
        price: 2200,
        image: "images/products/iron board1.jpg/iron board1.jpeg",
        badge: null,
        description: "A stylish TV stand with spacious storage shelves, premium wooden finish, and modern design suitable for contemporary living rooms."
    },
    {
        id: 12,
        name: "Metallic ironing board",
        category: "Iron boards",
        price: 3500,
        image: "images/products/iron board2.jpg/iron board2.jpeg",
        badge: null,
        description: "Specially designed chest drawer for newborns, featuring smooth edges, safe materials, and convenient storage compartments."
    },
    {
        id: 13,
        name: "Metallic ironing board",
        category: "Iron boards",
        price: 3300,
        image: "images/products/iron board3.jpg/iron board3.jpeg",
        badge: null,
        description: "Specially designed chest drawer for newborns, featuring smooth edges, safe materials, and convenient storage compartments."
    },
     {
          id: 14,
        name: "Foldable wooden ironing board",
        category: "Iron boards",
        price: 2500,
        image: "images/products/iron board4.jpg/iron board4.jpeg",
        badge: null,
        description: "Specially designed chest drawer for newborns, featuring smooth edges, safe materials, and convenient storage compartments."
    },
     
     {
        id: 15,
        name: "Nordic Multi-Tier bedroom/Living Room Storage Cabinet",
        category: "Storage Cabinets",
        price: 3999,
        image: "images/products/living1.jpg/LIVING10.JPEG",
        badge: null,
        description: "Chic white executive square coffee table with a glossy finish, perfect for modern and minimalist living room setups."
    },
     {
        id: 16,
        name: "Entryway console table",
        category: "Console Tables",
        price:  5999,
        image: "images/products/living1.jpg/living1.jpeg",
        badge: null,
        description: "Chic white executive square coffee table with a glossy finish, perfect for modern and minimalist living room setups."
    },
     {
        id: 17,
        name: "Geometric console table",
        category: "Console Tables",
        price: 7500,
        image: "images/products/living1.jpg/living2.jpeg",
        badge: null,
        description: "Chic white executive square coffee table with a glossy finish, perfect for modern and minimalist living room setups."
    },

    {
        id: 18,
        name: "White Finish 3 tier console entry table with 2 shelves and drawers",
        category: "Console Tables",
        price: 7500,
        image: "images/products/living1.jpg/living3.jpeg",
        badge: null,
        description: "Chic white executive square coffee table with a glossy finish, perfect for modern and minimalist living room setups."
    },
     {
        id: 19,
        name: "2 tier console table",
        category: "Console Tables",
        price: 4999,
        image: "images/products/living1.jpg/living4.jpeg",
        badge: null,
        description: "Chic white executive square coffee table with a glossy finish, perfect for modern and minimalist living room setups."
    },
     {
        id: 20,
        name: "3-tier console table",
        category: "Console Tables",
        price: 5999,
        image: "images/products/living1.jpg/living5.jpeg",
        badge: null,
        description: "Chic white executive square coffee table with a glossy finish, perfect for modern and minimalist living room setups."
    },
     {
        id: 21,
        name: "Modern 2-Drawer Console Table",
        category: "Console Tables",
        price: 7000,
        image: "images/products/living1.jpg/living6.jpeg",
        badge: null,
        description: "Chic white executive square coffee table with a glossy finish, perfect for modern and minimalist living room setups."
    },
     {
        id: 22,
        name: "Modern Staggered Console Table",
        category: "Console Tables",
        price: 7500,
        image: "images/products/living1.jpg/living7.jpeg",
        badge: null,
        description: "Chic white executive square coffee table with a glossy finish, perfect for modern and minimalist living room setups."
    },
     {
        id: 23,
        name: "Staggered / Geometric Multi-level/gold",
        category: "Console Tables",
        price: 8000,
        image: "images/products/living1.jpg/living8.jpeg",
        badge: null,
        description: "Chic white executive square coffee table with a glossy finish, perfect for modern and minimalist living room setups."
    },
     {
        id: 24,
        name: "Minimalist Open Shelf Console Table",
        category: "Console Tables",
        price: 5999,
        image: "images/products/living1.jpg/living9.jpeg",
        badge: null,
        description: "Chic white executive square coffee table with a glossy finish, perfect for modern and minimalist living room setups."
    },
    {
        id: 25,
        name: "Bedside Table", 
        category: "Bedside Tables",
        price: 3500,
        image: "images/products/bedside tables.jpg/BED1.jpeg",
        badge: null,
        description: "Chic white executive square coffee table with a glossy finish, perfect for modern and minimalist living room setups."
    },
    {
        id: 26,
        name: "White and brown bedside cabinet",
        category: "Bedside Tables",
        price: 4500,
        image: "images/products/bedside tables.jpg/BED2.jpeg",
        badge: null,
        description: "Chic white executive square coffee table with a glossy finish, perfect for modern and minimalist living room setups."
    },
    {
        id: 27,
        name: "Gray and black bedside cabinet",
        category: "Bedside Tables",
        price: 4800,
        image: "images/products/bedside tables.jpg/BED3.jpeg",
        badge: null,
        description: "Chic white executive square coffee table with a glossy finish, perfect for modern and minimalist living room setups."
    },
    {
        id: 28,
        name: "CabinX Nordic 4-piece bedroom set",
        category: "Bedside Tables",
        price: 16999,
        image: "images/products/bedside tables.jpg/BED4.jpeg",
        badge: null,
        description: "Chic white executive square coffee table with a glossy finish, perfect for modern and minimalist living room setups."
    },
    {
        id: 29,
        name: "C-Shaped Mobile Side Table",
        category: "Bedside Tables",
        price: 2800,
        image: "images/products/bedside tables.jpg/BED5.jpeg",
        badge: null,
        description: "Chic white executive square coffee table with a glossy finish, perfect for modern and minimalist living room setups."
    },
    {
        id: 30,
        name: "contemporary wooden nightstand with 2 drawers",
        category: "Bedside Tables",
        price: 5500,
        image: "images/products/bedside tables.jpg/BED6.jpeg",
        badge: null,
        description: "Chic white executive square coffee table with a glossy finish, perfect for modern and minimalist living room setups."
    },
    {
        id: 31,
        name: "Modern Nordic Bedside Table with Drawer | Oak & white",
        category: "Bedside Tables",
        price: 4500,
        image: "images/products/bedside tables.jpg/BED7.jpeg",
        badge: null,
        description: "Chic white executive square coffee table with a glossy finish, perfect for modern and minimalist living room setups."
    },
    {
        id: 32,
        name: "NovaSleek Modern 2-Drawer Bedside Table",
        category: "Bedside Tables",
        price: 6999,
        image: "images/products/bedside tables.jpg/BED8.jpeg",
        badge: null,
        description: "Chic white executive square coffee table with a glossy finish, perfect for modern and minimalist living room setups."
    },
    
      {
        id: 33,
        name: "Modern 2-Drawer Bedside Table",
        category: "Bedside Tables",
        price: 3999,
        image: "images/products/bedside tables.jpg/BED9.jpeg",
        badge: null,
        description: "Chic white executive square coffee table with a glossy finish, perfect for modern and minimalist living room setups."
    },
      {
        id: 34,
        name: "Bucket Flip Shoe Cabinet",
        category: "Shoe Racks",
        price: 3999,
        image: "images/products/shoe racks.jpg/rack1.jpeg",
        badge: null,
        description: "Chic white executive square coffee table with a glossy finish, perfect for modern and minimalist living room setups."
    },
      {
        id: 35,
        name: "Modern shoe rack",
        category: "Shoe Racks",
        price: 3999,
        image: "images/products/shoe racks.jpg/rack2.jpeg",
        badge: null,
        description: "Chic white executive square coffee table with a glossy finish, perfect for modern and minimalist living room setups."
    },
      {
        id: 36,
        name: "Custom shoe rack",
        category: "Shoe Racks",
        price: 3999,
        image: "images/products/shoe racks.jpg/rack3.jpeg",
        badge: null,
        description: "Chic white executive square coffee table with a glossy finish, perfect for modern and minimalist living room setups."
    },
      {
        id: 37,
        name: "Modern 8-Tier X-Frame Shoe Rack",
        category: "Shoe Racks",
        price: 2999,
        image: "images/products/shoe racks.jpg/rack4.jpeg",
        badge: null,
        description: "Chic white executive square coffee table with a glossy finish, perfect for modern and minimalist living room setups."
    },
      {
        id: 38,
        name: "Modern 3-Tier Shoe Rack – Stylish Wooden Shoe Organizer",
        category: "Shoe Racks",
        price: 2999,
        image: "images/products/shoe racks.jpg/rack5.jpeg",
        badge: null,
        description: "Chic white executive square coffee table with a glossy finish, perfect for modern and minimalist living room setups."
    },
      {
        id: 39,
        name: "Executive shoe rack",
        category: "Shoe Racks",
        price: 3999,
        image: "images/products/shoe racks.jpg/rack6.jpeg",
        badge: null,
        description: "Chic white executive square coffee table with a glossy finish, perfect for modern and minimalist living room setups."
    },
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
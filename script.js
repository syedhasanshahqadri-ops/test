const WHATSAPP_NUMBER = "923001234567";

const PRODUCTS = [
    { id: 1, name: "Ruh Al Amber", category: "Attars", price: 4500, rating: 5, top: "Bergamot, Saffron", heart: "Ambergris, Damask Rose", base: "Oud, Musk, Vanilla", desc: "A magnificent regal blend of aged ambergris and wild Taif rose.", badge: "Best seller" },
    { id: 2, name: "Royal Oud Al Maliki", category: "Oud", price: 18500, rating: 5, top: "Smoke, Leather", heart: "Cambodian Oud, Incense", base: "Dark Woods, Amber", desc: "Pure wild Cambodian oud aged for over a decade in seasoned casks.", badge: "New" },
    { id: 3, name: "Jannat Ul Firdaus Royal", category: "Attars", price: 2200, rating: 4, top: "Green Grass, Lotus", heart: "Jasmine, Herbal Notes", base: "Moss, Vetiver", desc: "The legendary fresh oriental garden fragrance of the East.", badge: "" },
    { id: 4, name: "Musk Al Tahara", category: "Attars", price: 3000, rating: 5, top: "White Lotus, White Musk", heart: "Vanilla, Lily", base: "Powdery Musk", desc: "Thick, creamy, velvet white musk cherished for pure cleanliness.", badge: "Best seller" },
    { id: 5, name: "Lahore Velvet Parfum", category: "Perfumes", price: 8500, rating: 4, top: "Mandarin, Cardamom", heart: "Orris, Patchouli", base: "Cedarwood, Leather", desc: "Modern elegance bottled with rich Pakistani heritage spices.", badge: "New" },
    { id: 6, name: "Black Taif Rose", category: "Attars", price: 5500, rating: 5, top: "Geranium, Rose Petals", heart: "Taif Rose, Honey", base: "Sandalwood, Amber", desc: "Harvested from the high mountain slopes of Taif, deeply intoxicating.", badge: "" },
    { id: 7, name: "Imperial Gift Chest", category: "Gift Sets", price: 24000, rating: 5, top: "Assorted Spices", heart: "Oud & Rose Oils", base: "Precious Woods", desc: "An opulent velvet box containing 4 signature crystal bottles of pure attar.", badge: "Limited" },
    { id: 8, name: "Sandalwood Royal Reserve", category: "Oud", price: 12000, rating: 4, top: "Green Accord", heart: "Mysore Sandalwood", base: "Creamy Woods", desc: "Smooth, buttery pure Mysore sandalwood oil with divine serenity.", badge: "" },
    { id: 9, name: "Shalimar Nights", category: "Perfumes", price: 9500, rating: 5, top: "Citrus Blossom", heart: "Jasmine Grandiflorum", base: "Opoponax, Tonka", desc: "A mesmerizing tribute to Mughal gardens under moonlit skies.", badge: "Best seller" },
    { id: 10, name: "Amber Rose Deluxe", category: "Attars", price: 6000, rating: 4, top: "Saffron, Pink Pepper", heart: "Bulgarian Rose, Amber", base: "Musk, Oud", desc: "Harmonious balance of spicy warmth and sweet floral nectar.", badge: "" },
    { id: 11, name: "Oud Wood Intense", category: "Oud", price: 15000, rating: 5, top: "Rosewood, Cardamom", heart: "Sandalwood, Vetiver", base: "Tonka Bean, Amber", desc: "Rich, smoky, and deeply magnetic composition of rare woods.", badge: "" },
    { id: 12, name: "Kashmir Saffron Attar", category: "Attars", price: 7500, rating: 5, top: "Red Saffron, Honey", heart: "Floral Notes", base: "Dry Wood, Musk", desc: "Infused with genuine golden saffron threads from Kashmir.", badge: "New" },
    { id: 13, name: "Islamabad Pine Parfum", category: "Perfumes", price: 7800, rating: 4, top: "Pine Needle, Bergamot", heart: "Cedar, Mint", base: "Moss, Earthy Musk", desc: "Crisp mountain air and pine forests captured in a glass bottle.", badge: "" },
    { id: 14, name: "Musk Maliki", category: "Attars", price: 4000, rating: 4, top: "Citrus, White Flowers", heart: "Musk, Amber", base: "Animalic Musk, Woods", desc: "Deep traditional Arabian musk with modern refinement.", badge: "" },
    { id: 15, name: "Royal Oud & Rose Set", category: "Gift Sets", price: 16000, rating: 5, top: "Saffron, Rose", heart: "Oud, Spices", base: "Amber, Musk", desc: "Twin pack of our finest aged oud and pure Taif rose attar.", badge: "" },
    { id: 16, name: "Peshawar Spiced Amber", category: "Perfumes", price: 8900, rating: 5, top: "Clove, Cinnamon", heart: "Amber, Labdanum", base: "Vanilla, Smoke", desc: "Warm exotic spice market notes blended into rich golden amber.", badge: "Best seller" }
];

const TESTIMONIALS = [
    { text: "The Ruh Al Amber attar reminds me of authentic heritage oils. The longevity is incredible on skin throughout the day.", author: "Dr. Tariq Mahmood, Lahore" },
    { text: "Ordered the Royal Oud Al Maliki. Exceptional quality and delivered securely to Islamabad within two days. Truly majestic.", author: "Begum Ayesha Khan, Islamabad" },
    { text: "Noor Attar House provides unmatched purity. Alcohol-free formulations that never irritate sensitive skin. Highly recommended.", author: "Farhan Siddiqui, Karachi" }
];

const FAQS = [
    { q: "Are your attars 100% alcohol-free?", a: "Yes, all our attars and traditional oils are 100% pure, natural, and alcohol-free, compounded in a skin-safe carrier oil base." },
    { q: "What is the delivery time across Pakistan?", a: "We ship via reliable courier services across Pakistan. Delivery typically takes 2 to 4 working days." },
    { q: "How do I make payment?", a: "We offer Cash on Delivery (COD) nationwide, as well as direct order placement via WhatsApp for personalized service." },
    { q: "How should I store my attars?", a: "Keep them in a cool, dark place away from direct sunlight and extreme temperature variations to preserve their complex notes." },
    { q: "Can I return items if damaged?", a: "If your parcel arrives damaged or leaking, contact us within 48 hours with photographic proof for an immediate replacement." }
];

let state = {
    cart: JSON.parse(localStorage.getItem("noor_cart")) || [],
    wishlist: JSON.parse(localStorage.getItem("noor_wishlist")) || [],
    theme: localStorage.getItem("noor_theme") || (window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark"),
    category: "All",
    search: "",
    maxPrice: 25000,
    sort: "featured",
    activeModalProduct: null,
    modalSizeMultiplier: 1,
    modalSizeName: "6ml",
    modalQty: 1
};

document.documentElement.setAttribute("data-theme", state.theme);

const formatPKR = (num) => "PKR " + num.toLocaleString();

const generateSvgBottle = (category, id) => {
    const colors = ["#d4af37", "#22c55e", "#3b82f6", "#ec4899", "#8b5cf6", "#f59e0b", "#14b8a6", "#e11d48"];
    const accentColor = colors[id % colors.length];
    return `<svg width="80" height="120" viewBox="0 0 100 150" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="35" y="10" width="30" height="20" rx="3" fill="${accentColor}" opacity="0.8"/>
        <rect x="42" y="30" width="16" height="15" fill="#9ca3af" opacity="0.5"/>
        <path d="M30 45C20 50 15 70 15 90C15 125 30 140 50 140C70 140 85 125 85 90C85 70 80 50 70 45H30Z" fill="${accentColor}" fill-opacity="0.2" stroke="${accentColor}" stroke-width="3"/>
        <circle cx="50" cy="95" r="18" fill="${accentColor}" opacity="0.4"/>
    </svg>`;
};

const showToast = (msg) => {
    const container = document.getElementById("toastContainer");
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = msg;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
};

const initApp = () => {
    setupThemeToggle();
    setupNavigation();
    setupShopControls();
    setupTestimonials();
    setupFaq();
    setupNewsletter();
    setupModals();
    renderProducts();
    updateCartCount();
    updateWishlistCount();
};

const setupThemeToggle = () => {
    const btn = document.getElementById("themeToggle");
    btn.addEventListener("click", () => {
        state.theme = state.theme === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", state.theme);
        try { localStorage.setItem("noor_theme", state.theme); } catch (e) {}
    });
};

const setupNavigation = () => {
    const toggle = document.getElementById("menuToggle");
    const nav = document.getElementById("mainNav");
    toggle.addEventListener("click", () => nav.classList.toggle("active"));
    nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => nav.classList.remove("active")));
};

const setupShopControls = () => {
    const search = document.getElementById("searchInput");
    const range = document.getElementById("priceRange");
    const output = document.getElementById("priceOutput");
    const sort = document.getElementById("sortSelect");
    const chips = document.getElementById("categoryChips");

    search.addEventListener("input", (e) => {
        state.search = e.target.value.toLowerCase();
        renderProducts();
    });

    range.addEventListener("input", (e) => {
        state.maxPrice = Number(e.target.value);
        output.textContent = formatPKR(state.maxPrice);
        renderProducts();
    });

    sort.addEventListener("change", (e) => {
        state.sort = e.target.value;
        renderProducts();
    });

    chips.addEventListener("click", (e) => {
        if (!e.target.classList.contains("chip")) return;
        chips.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
        e.target.classList.add("active");
        state.category = e.target.getAttribute("data-category");
        renderProducts();
    });
};

const renderProducts = () => {
    const grid = document.getElementById("productGrid");
    const empty = document.getElementById("emptyState");
    grid.innerHTML = "";

    let filtered = PRODUCTS.filter(p => {
        const matchesCategory = state.category === "All" || (state.category === "Wishlist" ? state.wishlist.includes(p.id) : p.category === state.category);
        const matchesSearch = p.name.toLowerCase().includes(state.search) || p.desc.toLowerCase().includes(state.search);
        const matchesPrice = p.price <= state.maxPrice;
        return matchesCategory && matchesSearch && matchesPrice;
    });

    if (state.sort === "low-high") filtered.sort((a, b) => a.price - b.price);
    if (state.sort === "high-low") filtered.sort((a, b) => b.price - a.price);
    if (state.sort === "rating") filtered.sort((a, b) => b.rating - a.rating);

    if (filtered.length === 0) {
        empty.classList.remove("hidden");
        return;
    }
    empty.classList.add("hidden");

    filtered.forEach(p => {
        const isWishlisted = state.wishlist.includes(p.id);
        const card = document.createElement("div");
        card.className = "product-card";
        card.innerHTML = `
            ${p.badge ? `<span class="card-badge">${escapeHtml(p.badge)}</span>` : ""}
            <button class="wishlist-toggle ${isWishlisted ? "active" : ""}" data-id="${p.id}" aria-label="Toggle wishlist">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="${isWishlisted ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
            </button>
            <div class="card-visual" data-id="${p.id}">${generateSvgBottle(p.category, p.id)}</div>
            <div class="card-details">
                <span class="card-category">${escapeHtml(p.category)}</span>
                <h3 class="card-title" data-id="${p.id}">${escapeHtml(p.name)}</h3>
                <div class="rating-stars">${'<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>'.repeat(p.rating)}</div>
                <div class="card-footer">
                    <span class="card-price">${formatPKR(p.price)}</span>
                    <button class="btn btn-primary" data-action="quickview" data-id="${p.id}">Quick View</button>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });

    grid.onclick = (e) => {
        const btn = e.target.closest("button");
        const title = e.target.closest(".card-title");
        const visual = e.target.closest(".card-visual");
        
        if (e.target.closest(".wishlist-toggle")) {
            const id = Number(e.target.closest(".wishlist-toggle").getAttribute("data-id"));
            toggleWishlist(id);
            renderProducts();
            return;
        }

        if (btn && btn.getAttribute("data-action") === "quickview") {
            openQuickView(Number(btn.getAttribute("data-id")));
        } else if (title || visual) {
            openQuickView(Number((title || visual).getAttribute("data-id")));
        }
    };
};

const toggleWishlist = (id) => {
    if (state.wishlist.includes(id)) {
        state.wishlist = state.wishlist.filter(item => item !== id);
        showToast("Removed from wishlist");
    } else {
        state.wishlist.push(id);
        showToast("Added to wishlist");
    }
    try { localStorage.setItem("noor_wishlist", JSON.stringify(state.wishlist)); } catch (e) {}
    updateWishlistCount();
};

const updateWishlistCount = () => {
    document.getElementById("wishlistCount").textContent = state.wishlist.length;
};

const openQuickView = (id) => {
    const p = PRODUCTS.find(item => item.id === id);
    if (!p) return;
    state.activeModalProduct = p;
    state.modalSizeMultiplier = 1;
    state.modalSizeName = "6ml";
    state.modalQty = 1;

    document.getElementById("qvbBadge").textContent = p.badge;
    document.getElementById("qvbBadge").style.display = p.badge ? "inline-block" : "none";
    document.getElementById("qvbTitle").textContent = p.name;
    document.getElementById("qvbRating").innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>'.repeat(p.rating);
    document.getElementById("qvbPrice").textContent = formatPKR(p.price);
    document.getElementById("qvbDesc").textContent = p.desc;
    document.getElementById("qvbTop").textContent = p.top;
    document.getElementById("qvbHeart").textContent = p.heart;
    document.getElementById("qvbBase").textContent = p.base;
    document.getElementById("qvbVisual").innerHTML = generateSvgBottle(p.category, p.id);
    document.getElementById("qvbQty").textContent = 1;

    document.querySelectorAll(".size-chip").forEach(c => {
        c.classList.toggle("active", c.getAttribute("data-size") === "6ml");
    });

    document.getElementById("modalBackdrop").classList.add("active");
    document.getElementById("quickViewModal").classList.add("active");
};

const setupModals = () => {
    const backdrop = document.getElementById("modalBackdrop");
    const qvModal = document.getElementById("quickViewModal");
    const cartDrawer = document.getElementById("cartDrawer");
    const orderModal = document.getElementById("orderModal");

    document.getElementById("closeQuickView").addEventListener("click", closeAllModals);
    backdrop.addEventListener("click", closeAllModals);
    document.getElementById("closeCart").addEventListener("click", () => cartDrawer.classList.remove("active"));
    document.getElementById("cartTrigger").addEventListener("click", () => cartDrawer.classList.add("active"));
    document.getElementById("wishlistTrigger").addEventListener("click", () => {
        document.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
        document.querySelector('[data-category="Wishlist"]').classList.add("active");
        state.category = "Wishlist";
        renderProducts();
        document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
    });

    const sizeChips = document.getElementById("sizeChips");
    sizeChips.addEventListener("click", (e) => {
        if (!e.target.classList.contains("size-chip")) return;
        sizeChips.querySelectorAll(".size-chip").forEach(c => c.classList.remove("active"));
        e.target.classList.add("active");
        state.modalSizeMultiplier = Number(e.target.getAttribute("data-multiplier"));
        state.modalSizeName = e.target.getAttribute("data-size");
        const calculated = Math.round(state.activeModalProduct.price * state.modalSizeMultiplier);
        document.getElementById("qvbPrice").textContent = formatPKR(calculated);
    });

    document.getElementById("qvbMinus").addEventListener("click", () => {
        if (state.modalQty > 1) {
            state.modalQty

*Reply reached the length limit. Ask me to continue.*

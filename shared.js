// Makizhini Mobiles Shared JavaScript Logic
// Integrates Dark Mode, Shopping Cart, Search, Product Details Modal, and Repair Booking.

// 1. PRODUCT DATABASE (15 Items)
const PRODUCTS = [
    {
        id: "p1",
        title: "Ultra-Thin MagSafe Case for iPhone 15 Pro",
        price: 1499,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAeNENB_sNfX51t2UWr-tJY9MwZZPu5T3P5RkCG4JCrE9pWmbmccAzx61J1wIvE8BjPfBq_l7uwzUub-czF-tNS9TkyzwJYOGZjyM4bS3Cfvr7yuy2-DmWKjd3yKp1dCMJywfrfQGKTI6nbXhBhejAef1OAqmVOOcGqx1dzWvfhguP_fE5El_qZM13tbyG-JymiFFRWvmnHDY7ukQguZky52xBW0hRikr4Hwv6l2CyZzRYHsuk0fgIk",
        category: "Mobile Cases",
        rating: 4.8,
        stock: "New Arrival",
        description: "Experience premium protection with built-in magnetic alignment. Crafted from crystal-clear, durable polycarbonate that resists yellowing, ensuring your phone's design shines through while offering drop protection and seamless MagSafe charging.",
        specs: ["Material: Clear Polycarbonate", "MagSafe Compatible: Yes", "Drop Protection: Up to 6 feet", "Compatibility: iPhone 15 Pro"]
    },
    {
        id: "p2",
        title: "65W GaN Multi-Port Quick Charger",
        price: 2899,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCHEv4LcWBMNvkTl_5LUsnTbAi1_R4cNSya6d8OxOq-mXXkFdiCZvflBB96DLzsQ1S2E3v21fePND0dr9WEyEuyJcpe5Y_jGsdXXTLoCfaErlmnHayb_d9wvmv5J4lWNMzzRQpHlMaGUVzoOMx2sI1Phf2kMNdZjN5IEYHtDVRIsKhLP1Kf7_4NfGoJ9-4x50KPOCoism6N-rkkrM1_ryg96Sl8cb4d0b7H1O0d5o3sZhjJbm6EuPfv",
        category: "Fast Chargers",
        rating: 4.9,
        stock: "Hot Sale",
        description: "Charge multiple devices simultaneously at blazing speeds. Powered by advanced Gallium Nitride (GaN) technology, this compact charger features two USB-C ports and one USB-A port, outputting up to 65W to safely power laptops, tablets, and phones.",
        specs: ["Technology: GaN Safe Charge", "Max Output: 65W", "Ports: 2x USB-C, 1x USB-A", "Safety: Temperature & Surge Protection"]
    },
    {
        id: "p3",
        title: "Pro-Tune True Wireless ANC Earbuds",
        price: 4499,
        originalPrice: 5999,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDqp8QVwa_24aOzNO4yFKJMwQt7aLFP0X5dnUPfODwrFt6Y2QISff5LQEwaMjAuGSgrUK3Pn6AuWvfMi_3E2cuPvRe-3HdXaVLf2sbrvvqJLZtqRpVrL4t8sUk_DJAEDOqZlGfuULkAy66sZ_3fqVMfHRCWGYMrKODV_3WR7dIZaewbiXjLM4QEa2uv6UR0L6zjO0vIAZFDN_sE792mhQ20KJqjHpOcCjIk1K_aitllWt1lbFqx6Krw",
        category: "Bluetooth Headsets",
        rating: 4.7,
        stock: "Sale",
        description: "Immerse yourself in high-fidelity audio with Active Noise Cancellation (ANC) up to 35dB. The Pro-Tune buds deliver punchy bass, clear mids, and sharp highs with smart touch controls, IPX5 sweat resistance, and a combined 30 hours of playback.",
        specs: ["ANC: Up to 35dB reduction", "Battery Life: 6h (buds) + 24h (case)", "Waterproof rating: IPX5", "Bluetooth Version: 5.3"]
    },
    {
        id: "p4",
        title: "20,000mAh PD 22.5W Fast Charge Bank",
        price: 1999,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAtMQ-Izry3QzoKWFdEwfWuzMQBPPCuUxnx1yYsj5oSsNLw8LKNdzmYjDm87ua245HrTrlGy3hWYRBLLQOdSRigOSl8V74R7c3YaXK87foH_cmGrblFCgL1LPJLcM0cJ2ZhnTkdt1agu1Ls9r-xY65pOgyIn8xPK-A0-yS7m24uLAstt9z4GHnYIh60Ei2iBoxPAxg3jZ86QITsx-e6_LFdQ2ZA4wAg8EBqqxXoE8s-Te0Ed1BawhUS",
        category: "Power Banks",
        rating: 4.6,
        stock: "Popular",
        description: "Never run out of power on the go. This heavy-duty 20,000mAh capacity power bank supports Power Delivery (PD) and Quick Charge 3.0 up to 22.5W. Features a carbon-fiber textured casing, standard USB ports, USB-C input/output, and a smart LED level indicator.",
        specs: ["Capacity: 20,000mAh / 74Wh", "Max Output: 22.5W", "Inputs: Micro-USB & Type-C", "Display: Intelligent LED Screen"]
    },
    {
        id: "p5",
        title: "9H Edge-to-Edge Privacy Glass",
        price: 499,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBEjaKDbtOU5sOk5rbZKd84jCp5MHdbDnYz-C1oRDuWn40kzT8c5Qik07BzDE2zifsqKb82u2-XmLUjJaARADMUlwaxSZ4Ww2aK81dHT8xymej7b24WyVS-EBykS_d6fMzbTq7repv2ATBPuPvBUNh6r3PuQl58FxnSaN2Zp2StZhbSNXPE55eIcZ2us3vI8ibGMgKYkiatoIDy0B8X47R3dab0ny-ZrHXwYuZycxP575t0lAxPyiLt",
        category: "Tempered Glass",
        rating: 4.5,
        stock: "In Stock",
        description: "Protect your display and your data. This premium 9H tempered glass offers edge-to-edge drop and scratch protection, with an advanced two-way privacy filter that blocks side-angle viewing. Retains excellent touch sensitivity and HD clarity from the front.",
        specs: ["Hardness: 9H Tempered Glass", "Privacy Angle: 28 degrees", "Thickness: 0.33mm", "Edge: 2.5D Curved Edge"]
    },
    {
        id: "p6",
        title: "Braided 100W PD Ultra-Durable Cable",
        price: 799,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCGSVVT977OOMirKAJfj5ylnmZQxwZkdVduKyRaxwEmN-nr_zguf0wBBcMtME4fQeTFMOuy6ttavZd4ndikfBltJppx-2rU8xyJX8nq-ZicZzhBkqf8wrrFDZPAuyeV8xGvQ4PYVHOj6r9Fmqmy1v6d1NCh4trsMkMPWiWZBnUAIlFnxT2P3FJHc-2ucge5trbDR0rIiZPBfQVwfxGThYsja26-cv_izneOzVJMMWp1MKUOVZpWeJ3a",
        category: "Fast Chargers",
        rating: 4.8,
        stock: "Best Value",
        description: "A cable designed to last. Built with high-strength nylon braiding and aluminum-shielded connectors, this 1.5-meter USB-C to USB-C cable handles up to 100W PD charging for laptops, tablets, and mobile devices, combined with 480Mbps data transfer speeds.",
        specs: ["Connector Type: USB-C to USB-C", "Max Wattage: 100W Power Delivery", "Cable Length: 1.5 Meters (5ft)", "Material: Braided Nylon & Aluminum Alloy"]
    },
    {
        id: "p7",
        title: "Rugged Armor Defense Case",
        price: 899,
        image: "https://images.unsplash.com/photo-1605647540924-852290f6b0d5?auto=format&fit=crop&q=80&w=400",
        category: "Mobile Cases",
        rating: 4.7,
        stock: "New Arrival",
        description: "Ultimate military-grade shockproof bumper shell. Featuring dual-layer defense with flexible TPU interior and solid polycarbonate back plate, reinforced corners with air-cushion technology, and a built-in kickstand for hands-free media viewing.",
        specs: ["Material: TPU + Polycarbonate", "Certification: MIL-STD-810G", "Features: Built-in Ring Kickstand", "Compatibility: iPhone/Samsung Flagships"]
    },
    {
        id: "p8",
        title: "Liquid Silicone Case with Soft Lining",
        price: 699,
        image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&q=80&w=400",
        category: "Mobile Cases",
        rating: 4.6,
        stock: "In Stock",
        description: "Soft to the touch, tough on protection. Form-fitted silicone cover with an interior microfiber cushion lining that prevents back glass scratches. Easy to clean from lint, dust, and fingerprint smudges. Available in vibrant navy, pine, and midnight black.",
        specs: ["Material: Liquid Silicone", "Lining: Microfiber Cushion", "Wireless Charging: Supported", "Grip: Soft Matte Non-slip"]
    },
    {
        id: "p9",
        title: "15W Magnetic Wireless Charging Pad",
        price: 1299,
        image: "https://images.unsplash.com/photo-1622445262465-2481c4574875?auto=format&fit=crop&q=80&w=400",
        category: "Fast Chargers",
        rating: 4.5,
        stock: "Trending",
        description: "Sleek wireless charging that clicks instantly into place. Utilizing strong magnetic alignment, this ultra-slim aluminum charging pad offers up to 15W of wireless power for MagSafe-compatible phones and Qi-supported wireless earbuds.",
        specs: ["Output: 15W Max (Qi Wireless)", "Material: Sandblasted Aluminum Shield", "Cable: Integrated 1.2m USB-C Cable", "Safety: Foreign Object Detection"]
    },
    {
        id: "p10",
        title: "Dual Port 30W Rapid Car Charger",
        price: 899,
        image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&q=80&w=400",
        category: "Fast Chargers",
        rating: 4.7,
        stock: "In Stock",
        description: "Power up your commute. This miniature metal car adapter fits flush in any vehicle cigarette lighter socket. Packs a 30W Power Delivery (PD) USB-C port and an 18W Quick Charge 3.0 USB-A port to fast charge two devices simultaneously.",
        specs: ["Input: DC 12V - 24V", "Outputs: 1x Type-C (30W), 1x USB-A (18W)", "Material: Zinc Alloy Shell", "Indicator: Subtle Blue Ring LED"]
    },
    {
        id: "p11",
        title: "Neckband Wireless Earphones Pro",
        price: 1599,
        image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&q=80&w=400",
        category: "Bluetooth Headsets",
        rating: 4.6,
        stock: "Popular",
        description: "Perfect workout companion with an ergonomic neckband design. High-fidelity dynamic drivers supply punchy bass and crystalline vocals. Equipped with magnetic earbuds that snap together when idle, IPX4 sweatproofing, and 24 hours of massive battery runtime.",
        specs: ["Battery Runtime: 24 Hours", "Water Resistance: IPX4 Sweatproof", "Bud Alignment: Magnetic Snaps", "Controls: Inline Mic & Buttons"]
    },
    {
        id: "p12",
        title: "Premium Studio Wireless Headphones",
        price: 5499,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=400",
        category: "Bluetooth Headsets",
        rating: 4.9,
        stock: "Hot Sale",
        description: "Escape the noise with top-tier studio acoustics. Large 40mm dynamic drivers combined with protein-leather memory foam earmuffs deliver outstanding comfort and acoustic isolation. Features high-res audio codec support and up to 45 hours of charge.",
        specs: ["Driver Size: 40mm Titanium Drivers", "Battery Life: Up to 45 Hours", "Wired Mode: 3.5mm Jack Included", "Codecs: AAC, SBC, aptX Adaptive"]
    },
    {
        id: "p13",
        title: "10,000mAh Ultra-Slim Pocket Powerbank",
        price: 1299,
        image: "https://images.unsplash.com/photo-1609592424109-dd9892f1b17c?auto=format&fit=crop&q=80&w=400",
        category: "Power Banks",
        rating: 4.7,
        stock: "Best Value",
        description: "Ultimate portability in a credit-card-sized profile. Slides effortlessly into pockets and handbags, storing a full 10,000mAh charge capacity. Supports 18W fast charging and smart distribution for single-device and multi-device connection.",
        specs: ["Thickness: Only 12.5mm", "Capacity: 10,000mAh", "Ports: 1x USB-C (PD), 1x USB-A (QC)", "Safety: Intelligent IC protection"]
    },
    {
        id: "p14",
        title: "UV Liquid Glass Screen Protector",
        price: 999,
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=400",
        category: "Tempered Glass",
        rating: 4.8,
        stock: "In Stock",
        description: "Flawless coverage for curved edge screens. Employs liquid optical adhesive cured under a UV light (included in box) to create an absolute, bubble-free bond. Highly resilient protection that doesn't lifting at the phone's curved display boundaries.",
        specs: ["Glue Type: Liquid UV Adhesive", "Curing Kit: UV Lamp Included", "Compatibility: Samsung/OnePlus Curved Edges", "Oleophobic Coating: Anti-fingerprint"]
    },
    {
        id: "p15",
        title: "Metal Ring Camera Lens Protector",
        price: 399,
        image: "https://images.unsplash.com/photo-1616348436168-de43ad0db179?auto=format&fit=crop&q=80&w=400",
        category: "Tempered Glass",
        rating: 4.7,
        stock: "In Stock",
        description: "Individually shield each camera lens. Made of high-grade aluminum metal rings embedded with 9H tempered glass inserts. Keeps the lenses safe from pocket scratches, table friction, and impacts, with zero distortion on photography glare or flash reflections.",
        specs: ["Material: Aluminum Ring + 9H Glass", "Installation: Self-aligning Tray", "Thickness: 0.2mm", "Optics: 99.9% Light Transmittance"]
    },
    {
        id: "m1",
        title: "Apple iPhone 15 Pro Max",
        price: 139900,
        image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&q=80&w=400",
        category: "Smartphones",
        rating: 4.9,
        stock: "Flagship",
        description: "Forged in titanium and featuring the groundbreaking A17 Pro chip, a customizable Action button, and the most powerful iPhone camera system ever with 5x optical zoom.",
        specs: ["Display: 6.7-inch Super Retina XDR OLED", "Chip: A17 Pro with 6-core GPU", "Camera: 48MP Main + 12MP Ultra Wide + 12MP Telephoto", "Frame: Aerospace-grade Titanium"]
    },
    {
        id: "m2",
        title: "Apple iPhone 15",
        price: 72999,
        image: "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&q=80&w=400",
        category: "Smartphones",
        rating: 4.7,
        stock: "Popular",
        description: "Features the Dynamic Island, a 48MP Main camera, and USB-C, all in a durable color-infused glass and aluminum design.",
        specs: ["Display: 6.1-inch Super Retina XDR", "Chip: A16 Bionic with 5-core GPU", "Camera: 48MP Dual Camera System", "Connector: USB-C port"]
    },
    {
        id: "m3",
        title: "Apple iPhone 14",
        price: 61999,
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=400",
        category: "Smartphones",
        rating: 4.6,
        stock: "In Stock",
        description: "A super-colorful and super-capable iPhone. Comes with a dual-camera system, Action mode for smooth videos, and all-day battery life.",
        specs: ["Display: 6.1-inch Super Retina XDR", "Chip: A15 Bionic with 5-core GPU", "Camera: Dual 12MP System", "Features: Emergency SOS via Satellite"]
    },
    {
        id: "m4",
        title: "Samsung Galaxy S24 Ultra",
        price: 129999,
        image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&q=80&w=400",
        category: "Smartphones",
        rating: 4.9,
        stock: "Hot Sale",
        description: "The ultimate form of Galaxy Ultra. Now with Galaxy AI, a titanium exterior, flat display screen, and a 200MP main camera system.",
        specs: ["Display: 6.8-inch QHD+ Dynamic AMOLED 2X", "Processor: Snapdragon 8 Gen 3 for Galaxy", "Camera: 200MP Quad Zoom System", "Stylus: Integrated S Pen"]
    },
    {
        id: "m5",
        title: "Samsung Galaxy S24",
        price: 74999,
        image: "https://images.unsplash.com/photo-1565630916779-e303be97b6f5?auto=format&fit=crop&q=80&w=400",
        category: "Smartphones",
        rating: 4.7,
        stock: "Trending",
        description: "Supercharge your day with Galaxy AI. Features a compact design, FHD+ 120Hz display, and a massive 50MP triple-camera setup.",
        specs: ["Display: 6.2-inch FHD+ Dynamic AMOLED 2X", "Processor: Exynos 2400 Deca-Core", "Camera: 50MP Triple Setup", "AI features: Circle to Search"]
    },
    {
        id: "m6",
        title: "Samsung Galaxy A55 5G",
        price: 39999,
        image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&q=80&w=400",
        category: "Smartphones",
        rating: 4.5,
        stock: "Best Value",
        description: "Premium glass back and metal frame in a mid-ranger. Offers IP67 protection, a 50MP triple camera with OIS, and a 5,000mAh battery.",
        specs: ["Display: 6.6-inch Super AMOLED 120Hz", "Processor: Exynos 1480", "Camera: 50MP + 12MP + 5MP", "Durability: IP67 Dust & Water Resistant"]
    },
    {
        id: "m7",
        title: "OnePlus 12",
        price: 64999,
        image: "https://images.unsplash.com/photo-1598327106026-d9521da673d1?auto=format&fit=crop&q=80&w=400",
        category: "Smartphones",
        rating: 4.8,
        stock: "New Arrival",
        description: "Redefined flagship performance with Snapdragon 8 Gen 3, a 4th Gen Hasselblad Camera System, and a massive 5400mAh battery with 100W SUPERVOOC charging.",
        specs: ["Display: 6.82-inch 2K 120Hz AMOLED", "Processor: Snapdragon 8 Gen 3", "Camera: 50MP + 64MP + 48MP Hasselblad", "Charging: 100W Wired + 50W Wireless"]
    },
    {
        id: "m8",
        title: "OnePlus 12R",
        price: 39999,
        image: "https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&q=80&w=400",
        category: "Smartphones",
        rating: 4.7,
        stock: "In Stock",
        description: "The performance powerhouse. Boasts a Snapdragon 8 Gen 2 processor, a stunning 1.5K 120Hz display, and the largest battery on a OnePlus phone (5500mAh).",
        specs: ["Display: 6.78-inch 120Hz AMOLED", "Processor: Snapdragon 8 Gen 2", "Camera: 50MP Sony IMX890 Main", "Charging: 100W SUPERVOOC Wired"]
    },
    {
        id: "m9",
        title: "OnePlus Nord CE4",
        price: 24999,
        image: "https://images.unsplash.com/photo-1605647540924-852290f6b0d5?auto=format&fit=crop&q=80&w=400",
        category: "Smartphones",
        rating: 4.4,
        stock: "Popular",
        description: "Fast and smooth for everyone. Loaded with the Snapdragon 7 Gen 3 chip, 100W fast charging, dual stereo speakers, and a Sony 50MP camera.",
        specs: ["Display: 6.7-inch 120Hz AMOLED", "Processor: Snapdragon 7 Gen 3", "Camera: 50MP Sony LYT-600 with OIS", "Charging: 100W SUPERVOOC Charge"]
    },
    {
        id: "m10",
        title: "Google Pixel 8 Pro",
        price: 99999,
        image: "https://images.unsplash.com/photo-1598327106026-d9521da673d1?auto=format&fit=crop&q=80&w=400",
        category: "Smartphones",
        rating: 4.8,
        stock: "Best AI",
        description: "The all-pro phone engineered by Google. Features the Tensor G3 processor, advanced AI photo/video editing, and a pro-level camera system.",
        specs: ["Display: 6.7-inch Super Actua 120Hz", "Processor: Google Tensor G3", "Camera: 50MP + 48MP + 48MP", "OS: 7 Years of Android Upgrades"]
    },
    {
        id: "m11",
        title: "Google Pixel 8",
        price: 69999,
        image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&q=80&w=400",
        category: "Smartphones",
        rating: 4.6,
        stock: "In Stock",
        description: "Everyday magic, pro-level photos. Powered by Google Tensor G3, featuring Google AI features, and a bright Actua display in a pocketable build.",
        specs: ["Display: 6.2-inch Actua 120Hz OLED", "Processor: Google Tensor G3", "Camera: 50MP Main + 12MP Ultra Wide", "AI features: Magic Audio Eraser"]
    },
    {
        id: "m12",
        title: "Google Pixel 7a",
        price: 37999,
        image: "https://images.unsplash.com/photo-1616348436168-de43ad0db179?auto=format&fit=crop&q=80&w=400",
        category: "Smartphones",
        rating: 4.5,
        stock: "Best Deal",
        description: "Great value Pixel phone with the Google Tensor G2 processor, an advanced 64MP camera, wireless charging capability, and Titan M2 security.",
        specs: ["Display: 6.1-inch OLED 90Hz", "Processor: Google Tensor G2", "Camera: 64MP Main + 13MP Ultra Wide", "Security: Titan M2 Chip"]
    }
];

// 2. STATE MANAGER (CART & THEME)
let cart = [];

function initSharedState() {
    // A. Theme Initialization
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        document.documentElement.classList.add('dark');
        document.documentElement.classList.remove('light');
    } else {
        document.documentElement.classList.add('light');
        document.documentElement.classList.remove('dark');
    }

    // B. Cart Initialization
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        try { cart = JSON.parse(savedCart); } catch (e) { cart = []; }
    }
    updateCartBadge();
}

// 3. DARK MODE TOGGLE ACTION
function toggleTheme() {
    if (document.documentElement.classList.contains('dark')) {
        document.documentElement.classList.remove('dark');
        document.documentElement.classList.add('light');
        localStorage.setItem('theme', 'light');
    } else {
        document.documentElement.classList.remove('light');
        document.documentElement.classList.add('dark');
        localStorage.setItem('theme', 'dark');
    }
    updateThemeToggleIcons();
}

function updateThemeToggleIcons() {
    const isDark = document.documentElement.classList.contains('dark');
    const toggles = document.querySelectorAll('#theme-toggle, .theme-toggle-btn');
    toggles.forEach(btn => {
        const iconSpan = btn.querySelector('.material-symbols-outlined');
        if (iconSpan) {
            iconSpan.textContent = isDark ? 'light_mode' : 'dark_mode';
        }
    });
}

// 4. CART MANIPULATION OPERATIONS
function addToCart(productId, qty = 1) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += qty;
    } else {
        cart.push({
            id: product.id,
            title: product.title,
            price: product.price,
            image: product.image,
            category: product.category,
            quantity: qty
        });
    }
    saveCart();
    showToast(`${product.title} added to cart!`);
    openCartDrawer();
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
}

function updateCartQuantity(productId, quantity) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = Math.max(1, parseInt(quantity) || 1);
        saveCart();
    }
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartBadge();
    renderCartDrawerItems();
}

function updateCartBadge() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const badges = document.querySelectorAll('#cart-badge, .cart-badge-count');
    badges.forEach(badge => {
        badge.textContent = count;
        if (count > 0) {
            badge.classList.remove('hidden');
        } else {
            badge.classList.add('hidden');
        }
    });
}

function getCartSubtotal() {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
}

// 5. TOAST NOTIFICATION GENERATOR
function showToast(message) {
    let toastContainer = document.getElementById('toast-container');
    if (!toastContainer) {
        toastContainer = document.createElement('div');
        toastContainer.id = 'toast-container';
        toastContainer.className = 'fixed top-20 right-4 z-[9999] flex flex-col gap-2 pointer-events-none';
        document.body.appendChild(toastContainer);
    }

    const toast = document.createElement('div');
    toast.className = 'bg-primary dark:bg-primary-container text-on-primary dark:text-on-primary-container px-4 py-3 rounded-lg shadow-lg flex items-center gap-2 transform translate-x-20 opacity-0 transition-all duration-300 pointer-events-auto max-w-sm';
    toast.innerHTML = `
        <span class="material-symbols-outlined text-sm">check_circle</span>
        <span class="font-body-md text-body-md font-semibold">${message}</span>
    `;
    toastContainer.appendChild(toast);

    // Trigger animation
    setTimeout(() => {
        toast.classList.remove('translate-x-20', 'opacity-0');
    }, 10);

    // Remove after 3 seconds
    setTimeout(() => {
        toast.classList.add('translate-x-20', 'opacity-0');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// 6. CART DRAWER & UI MODALS INJECTION
function injectDynamicModals() {
    // A. Cart Drawer HTML
    if (!document.getElementById('cart-drawer')) {
        const cartDrawerHtml = `
            <div id="cart-drawer-overlay" class="fixed inset-0 bg-black/50 z-[999] opacity-0 pointer-events-none transition-opacity duration-300" onclick="closeCartDrawer()"></div>
            <div id="cart-drawer" class="fixed right-0 top-0 h-full w-full max-w-md bg-surface dark:bg-inverse-surface border-l border-outline-variant dark:border-outline z-[1000] translate-x-full transition-transform duration-300 flex flex-col shadow-2xl">
                <!-- Header -->
                <div class="p-4 border-b border-outline-variant dark:border-outline flex justify-between items-center bg-surface-container dark:bg-surface-container-highest">
                    <div class="flex items-center gap-2">
                        <span class="material-symbols-outlined text-primary dark:text-inverse-primary">shopping_cart</span>
                        <h2 class="font-headline-md text-headline-md font-bold text-primary dark:text-inverse-primary">Shopping Cart</h2>
                    </div>
                    <button class="material-symbols-outlined hover:bg-surface-container-high p-2 rounded-full transition-colors dark:text-on-surface" onclick="closeCartDrawer()">close</button>
                </div>
                <!-- Items list -->
                <div id="cart-items-container" class="flex-grow overflow-y-auto p-4 space-y-4">
                    <!-- Dynamic Cart Items injected here -->
                </div>
                <!-- Summary / Checkout -->
                <div class="p-4 border-t border-outline-variant dark:border-outline bg-surface-container-low dark:bg-surface-container-highest space-y-4">
                    <div class="flex justify-between items-center">
                        <span class="text-secondary dark:text-secondary-fixed-dim font-body-lg text-body-lg">Subtotal</span>
                        <span id="cart-subtotal" class="font-headline-md text-headline-md text-primary dark:text-inverse-primary font-bold">₹0</span>
                    </div>
                    <p class="text-body-md text-on-surface-variant dark:text-secondary-fixed-dim text-xs">Standard shipping & taxes calculated at checkout.</p>
                    <div class="flex flex-col gap-2">
                        <button onclick="checkoutViaWhatsApp()" class="w-full bg-[#25D366] text-white py-3 rounded-full font-bold hover:brightness-95 active:scale-95 transition-all flex items-center justify-center gap-2 shadow-lg">
                            <svg class="w-5 h-5 fill-current" viewBox="0 0 24 24">
                                <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766 0-3.18-2.587-5.771-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.522-2.961-2.638-.087-.117-.708-.941-.708-1.793 0-.852.447-1.27.606-1.441.159-.171.348-.215.463-.215.117 0 .231.001.332.006.106.005.249-.04.391.302.144.35.493 1.203.536 1.29.044.086.073.187.015.302-.058.117-.087.188-.174.288-.087.101-.183.225-.26.302-.086.086-.174.18-.075.35.1.17.442.73.948 1.18.653.58 1.203.76 1.378.846.175.086.277.073.379-.044.102-.117.434-.506.55-.681.117-.174.232-.145.391-.087s1.013.477 1.186.564c.174.087.29.13.332.203.044.073.044.419-.1.824z"></path>
                            </svg>
                            Order via WhatsApp
                        </button>
                        <button onclick="closeCartDrawer()" class="w-full border border-outline-variant hover:bg-surface-container-high py-3 rounded-full font-bold dark:text-on-surface hover:text-primary transition-all">
                            Continue Shopping
                        </button>
                    </div>
                </div>
            </div>
        `;
        const div = document.createElement('div');
        div.innerHTML = cartDrawerHtml;
        document.body.appendChild(div);
    }

    // B. Search Modal HTML
    if (!document.getElementById('search-modal')) {
        const searchModalHtml = `
            <div id="search-modal-overlay" class="fixed inset-0 bg-black/50 z-[999] opacity-0 pointer-events-none transition-opacity duration-300" onclick="closeSearchModal()"></div>
            <div id="search-modal" class="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] max-w-2xl bg-surface dark:bg-inverse-surface border border-outline-variant dark:border-outline rounded-2xl z-[1000] opacity-0 scale-95 pointer-events-none transition-all duration-300 flex flex-col max-h-[80vh] shadow-2xl overflow-hidden">
                <div class="p-4 border-b border-outline-variant dark:border-outline flex gap-3 items-center bg-surface-container dark:bg-surface-container-highest">
                    <span class="material-symbols-outlined text-on-surface-variant dark:text-surface-variant">search</span>
                    <input type="text" id="search-input" placeholder="Search accessories (e.g. MagSafe, 65W, Earbuds)..." class="flex-grow bg-transparent border-none outline-none ring-0 focus:ring-0 text-body-lg font-body-lg dark:text-on-surface" oninput="handleSearch(this.value)">
                    <button class="material-symbols-outlined hover:bg-surface-container-high p-2 rounded-full transition-colors dark:text-on-surface" onclick="closeSearchModal()">close</button>
                </div>
                <div id="search-results-container" class="flex-grow overflow-y-auto p-4 space-y-3 min-h-[150px]">
                    <div class="text-center py-8 text-on-surface-variant dark:text-secondary-fixed-dim">
                        <span class="material-symbols-outlined text-4xl mb-2">keyboard</span>
                        <p class="font-body-md">Type to search the store database...</p>
                    </div>
                </div>
            </div>
        `;
        const div = document.createElement('div');
        div.innerHTML = searchModalHtml;
        document.body.appendChild(div);
    }

    // C. Product Details Modal Container
    if (!document.getElementById('product-detail-modal')) {
        const detailModalHtml = `
            <div id="product-detail-overlay" class="fixed inset-0 bg-black/50 z-[999] opacity-0 pointer-events-none transition-opacity duration-300" onclick="closeProductDetailModal()"></div>
            <div id="product-detail-modal" class="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[95%] max-w-3xl bg-surface dark:bg-inverse-surface border border-outline-variant dark:border-outline rounded-2xl z-[1000] opacity-0 scale-95 pointer-events-none transition-all duration-300 flex flex-col md:flex-row max-h-[90vh] md:max-h-[80vh] shadow-2xl overflow-y-auto md:overflow-hidden">
                <!-- Content is dynamically rendered on click -->
            </div>
        `;
        const div = document.createElement('div');
        div.innerHTML = detailModalHtml;
        document.body.appendChild(div);
    }
}

// 7. CART DRAWER ANIMATION CONTROLS
function openCartDrawer() {
    injectDynamicModals();
    renderCartDrawerItems();
    document.getElementById('cart-drawer-overlay').classList.remove('pointer-events-none', 'opacity-0');
    document.getElementById('cart-drawer').classList.remove('translate-x-full');
}

function closeCartDrawer() {
    const overlay = document.getElementById('cart-drawer-overlay');
    const drawer = document.getElementById('cart-drawer');
    if (overlay && drawer) {
        overlay.classList.add('pointer-events-none', 'opacity-0');
        drawer.classList.add('translate-x-full');
    }
}

function renderCartDrawerItems() {
    const container = document.getElementById('cart-items-container');
    const subtotalEl = document.getElementById('cart-subtotal');
    if (!container) return;

    if (cart.length === 0) {
        container.innerHTML = `
            <div class="flex flex-col items-center justify-center h-full py-16 text-center text-on-surface-variant dark:text-secondary-fixed-dim">
                <span class="material-symbols-outlined text-5xl mb-3">production_quantity_limits</span>
                <h3 class="font-headline-md text-[18px] font-bold">Your cart is empty</h3>
                <p class="font-body-md mt-1">Browse our store and add some premium accessories!</p>
            </div>
        `;
        subtotalEl.textContent = "₹0";
        return;
    }

    let itemsHtml = "";
    cart.forEach(item => {
        itemsHtml += `
            <div class="flex gap-4 p-3 bg-surface-container-lowest dark:bg-surface-container-high rounded-xl border border-outline-variant dark:border-outline">
                <div class="w-20 h-20 bg-surface-container-low rounded-lg overflow-hidden flex-shrink-0">
                    <img src="${item.image}" alt="${item.title}" class="w-full h-full object-cover">
                </div>
                <div class="flex-grow flex flex-col justify-between">
                    <div>
                        <h4 class="font-body-md text-body-md font-semibold text-on-surface dark:text-on-surface line-clamp-1">${item.title}</h4>
                        <p class="text-xs text-secondary dark:text-secondary-fixed-dim mt-0.5">${item.category}</p>
                    </div>
                    <div class="flex justify-between items-center mt-2">
                        <div class="flex items-center border border-outline-variant dark:border-outline rounded-lg bg-surface dark:bg-inverse-surface">
                            <button onclick="decrementItemQty('${item.id}')" class="px-2 py-0.5 font-bold hover:bg-surface-container dark:hover:bg-on-surface-variant rounded-l-lg dark:text-on-surface">-</button>
                            <span class="px-3 py-0.5 text-sm font-semibold dark:text-on-surface">${item.quantity}</span>
                            <button onclick="incrementItemQty('${item.id}')" class="px-2 py-0.5 font-bold hover:bg-surface-container dark:hover:bg-on-surface-variant rounded-r-lg dark:text-on-surface">+</button>
                        </div>
                        <div class="flex items-center gap-2">
                            <span class="font-semibold text-primary dark:text-inverse-primary text-sm">₹${(item.price * item.quantity).toLocaleString()}</span>
                            <button onclick="triggerRemoveItem('${item.id}')" class="material-symbols-outlined text-error hover:bg-error-container/20 p-1 rounded-full text-lg">delete</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    });
    container.innerHTML = itemsHtml;
    subtotalEl.textContent = `₹${getCartSubtotal().toLocaleString()}`;
}

function incrementItemQty(id) {
    const item = cart.find(i => i.id === id);
    if (item) {
        updateCartQuantity(id, item.quantity + 1);
    }
}

function decrementItemQty(id) {
    const item = cart.find(i => i.id === id);
    if (item && item.quantity > 1) {
        updateCartQuantity(id, item.quantity - 1);
    } else if (item && item.quantity === 1) {
        triggerRemoveItem(id);
    }
}

function triggerRemoveItem(id) {
    const item = cart.find(i => i.id === id);
    removeFromCart(id);
    if (item) {
        showToast(`${item.title} removed from cart`);
    }
}

// 8. WHATSAPP CHECKOUT LOGIC
function checkoutViaWhatsApp() {
    if (cart.length === 0) return;

    let msg = `*New Order - Makizhini Mobiles Store*\n`;
    msg += `-------------------------------------------\n`;
    cart.forEach((item, index) => {
        msg += `${index + 1}. *${item.title}*\n`;
        msg += `    Category: _${item.category}_\n`;
        msg += `    Qty: ${item.quantity}  x  ₹${item.price.toLocaleString()}\n`;
        msg += `    Subtotal: *₹${(item.price * item.quantity).toLocaleString()}*\n\n`;
    });
    msg += `-------------------------------------------\n`;
    msg += `*Cart Total: ₹${getCartSubtotal().toLocaleString()}*\n\n`;
    msg += `Please confirm availability and delivery slot.`;

    const encodedMsg = encodeURIComponent(msg);
    const waUrl = `https://wa.me/919962110723?text=${encodedMsg}`;
    window.open(waUrl, '_blank');
}

// 9. SEARCH DIALOG AND LOGIC
function openSearchModal() {
    injectDynamicModals();
    const overlay = document.getElementById('search-modal-overlay');
    const modal = document.getElementById('search-modal');
    if (overlay && modal) {
        overlay.classList.remove('pointer-events-none', 'opacity-0');
        modal.classList.remove('pointer-events-none', 'opacity-0', 'scale-95');
        const input = document.getElementById('search-input');
        if (input) {
            input.value = "";
            input.focus();
        }
        handleSearch("");
    }
}

function closeSearchModal() {
    const overlay = document.getElementById('search-modal-overlay');
    const modal = document.getElementById('search-modal');
    if (overlay && modal) {
        overlay.classList.add('pointer-events-none', 'opacity-0');
        modal.classList.add('pointer-events-none', 'opacity-0', 'scale-95');
    }
}

function handleSearch(query) {
    const resultsContainer = document.getElementById('search-results-container');
    if (!resultsContainer) return;

    const trimmed = query.trim().toLowerCase();
    if (trimmed === "") {
        resultsContainer.innerHTML = `
            <div class="text-center py-8 text-on-surface-variant dark:text-secondary-fixed-dim">
                <span class="material-symbols-outlined text-4xl mb-2">keyboard</span>
                <p class="font-body-md">Type to search the store database...</p>
            </div>
        `;
        return;
    }

    const filtered = PRODUCTS.filter(p => 
        p.title.toLowerCase().includes(trimmed) || 
        p.category.toLowerCase().includes(trimmed) ||
        p.description.toLowerCase().includes(trimmed)
    );

    if (filtered.length === 0) {
        resultsContainer.innerHTML = `
            <div class="text-center py-8 text-on-surface-variant dark:text-secondary-fixed-dim">
                <span class="material-symbols-outlined text-4xl mb-2">search_off</span>
                <p class="font-body-md">No products found matching "${query}"</p>
            </div>
        `;
        return;
    }

    let listHtml = "";
    filtered.forEach(p => {
        listHtml += `
            <div class="flex items-center gap-3 p-2 hover:bg-surface-container-high dark:hover:bg-surface-container-highest rounded-xl transition-all cursor-pointer border border-transparent hover:border-outline-variant/30" onclick="viewProduct('${p.id}'); closeSearchModal();">
                <div class="w-14 h-14 bg-surface-container-low rounded-lg overflow-hidden flex-shrink-0">
                    <img src="${p.image}" alt="${p.title}" class="w-full h-full object-cover">
                </div>
                <div class="flex-grow">
                    <p class="text-[10px] uppercase font-label-tech text-secondary dark:text-secondary-fixed-dim tracking-wider">${p.category}</p>
                    <h4 class="font-body-md text-sm font-semibold text-on-surface dark:text-on-surface line-clamp-1">${p.title}</h4>
                    <span class="font-semibold text-primary dark:text-inverse-primary text-xs">₹${p.price.toLocaleString()}</span>
                </div>
                <span class="material-symbols-outlined text-primary dark:text-inverse-primary text-lg">chevron_right</span>
            </div>
        `;
    });
    resultsContainer.innerHTML = listHtml;
}

// 10. PRODUCT DETAIL POPUP AND ACTION
function viewProduct(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    injectDynamicModals();

    const overlay = document.getElementById('product-detail-overlay');
    const modal = document.getElementById('product-detail-modal');

    if (!overlay || !modal) return;

    const originalPriceHtml = product.originalPrice ? `<span class="text-on-surface-variant line-through text-body-md opacity-60 ml-2">₹${product.originalPrice.toLocaleString()}</span>` : "";

    let specsHtml = "";
    product.specs.forEach(s => {
        specsHtml += `
            <li class="flex items-start gap-2 text-sm text-on-surface-variant dark:text-secondary-fixed-dim">
                <span class="material-symbols-outlined text-[16px] text-primary dark:text-inverse-primary mt-0.5">check_circle</span>
                <span>${s}</span>
            </li>
        `;
    });

    modal.innerHTML = `
        <!-- Close Button -->
        <button class="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-surface/80 dark:bg-inverse-surface/80 backdrop-blur border border-outline-variant dark:border-outline flex items-center justify-center material-symbols-outlined hover:bg-surface-container-high transition-all shadow-md dark:text-on-surface" onclick="closeProductDetailModal()">close</button>
        
        <!-- Image Pane -->
        <div class="w-full md:w-[45%] h-[300px] md:h-[450px] bg-surface-container-low dark:bg-surface-container-highest relative flex-shrink-0">
            <img src="${product.image}" alt="${product.title}" class="w-full h-full object-cover">
            <div class="absolute top-4 left-4">
                <span class="bg-primary text-on-primary text-xs font-label-tech font-bold uppercase px-3 py-1 rounded shadow-md">${product.stock}</span>
            </div>
        </div>

        <!-- Details Content Pane -->
        <div class="w-full md:w-[55%] p-6 flex flex-col justify-between max-h-[90vh] md:max-h-[80vh] overflow-y-auto bg-surface dark:bg-inverse-surface">
            <div class="space-y-4">
                <div>
                    <span class="text-xs uppercase font-label-tech font-bold text-secondary dark:text-secondary-fixed-dim tracking-wider">${product.category}</span>
                    <h2 class="font-headline-md text-[22px] font-bold text-primary dark:text-inverse-primary leading-tight mt-1">${product.title}</h2>
                    <div class="flex items-center gap-1 mt-2">
                        <span class="material-symbols-outlined text-primary text-[18px]" style="font-variation-settings: 'FILL' 1;">star</span>
                        <span class="text-sm font-semibold dark:text-on-surface">${product.rating}</span>
                        <span class="text-xs text-on-surface-variant dark:text-secondary-fixed-dim ml-1">(Reviewed)</span>
                    </div>
                </div>

                <div class="flex items-baseline">
                    <span class="font-headline-lg text-[26px] font-bold text-primary dark:text-inverse-primary">₹${product.price.toLocaleString()}</span>
                    ${originalPriceHtml}
                </div>

                <div>
                    <h4 class="font-label-tech text-xs font-bold text-secondary dark:text-secondary-fixed-dim mb-1">DESCRIPTION</h4>
                    <p class="font-body-md text-sm text-on-surface-variant dark:text-secondary-fixed-dim leading-relaxed">${product.description}</p>
                </div>

                <div>
                    <h4 class="font-label-tech text-xs font-bold text-secondary dark:text-secondary-fixed-dim mb-2">SPECIFICATIONS</h4>
                    <ul class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        ${specsHtml}
                    </ul>
                </div>
            </div>

            <div class="mt-6 pt-4 border-t border-outline-variant dark:border-outline flex gap-3">
                <button onclick="addToCart('${product.id}'); closeProductDetailModal();" class="flex-grow bg-primary text-on-primary py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-primary-container active:scale-98 transition-all shadow-md">
                    <span class="material-symbols-outlined">add_shopping_cart</span>
                    Add to Cart
                </button>
                <button onclick="buyNowDirect('${product.id}')" class="bg-surface-container-high hover:bg-primary hover:text-on-primary border border-outline-variant dark:border-outline py-3.5 px-6 rounded-xl font-bold transition-all dark:text-on-surface active:scale-98">
                    Buy Now
                </button>
            </div>
        </div>
    `;

    overlay.classList.remove('pointer-events-none', 'opacity-0');
    modal.classList.remove('pointer-events-none', 'opacity-0', 'scale-95');
}

function buyNowDirect(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;
    
    closeProductDetailModal();
    // Add to cart and immediately open cart drawer
    addToCart(productId, 1);
}

function closeProductDetailModal() {
    const overlay = document.getElementById('product-detail-overlay');
    const modal = document.getElementById('product-detail-modal');
    if (overlay && modal) {
        overlay.classList.add('pointer-events-none', 'opacity-0');
        modal.classList.add('pointer-events-none', 'opacity-0', 'scale-95');
    }
}

// 11. DYNAMIC COMPONENT BINDINGS & NAV ROUTING
function bindInteractiveHooks() {
    // Core Elements bindings
    document.querySelectorAll('.theme-toggle-btn, #theme-toggle').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            toggleTheme();
        });
    });

    document.querySelectorAll('.cart-btn, #cart-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            openCartDrawer();
        });
    });

    document.querySelectorAll('.search-btn, #search-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            openSearchModal();
        });
    });

    // Make sure we update icons initially
    updateThemeToggleIcons();
}

// 12. SERVICES: MULTI-STEP REPAIR BOOKING MODAL
function injectRepairBookingModal() {
    if (document.getElementById('booking-modal')) return;

    const modalHtml = `
        <div id="booking-modal-overlay" class="fixed inset-0 bg-black/50 z-[999] opacity-0 pointer-events-none transition-opacity duration-300" onclick="closeBookingModal()"></div>
        <div id="booking-modal" class="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[92%] max-w-lg bg-surface dark:bg-inverse-surface border border-outline-variant dark:border-outline rounded-2xl z-[1000] opacity-0 scale-95 pointer-events-none transition-all duration-300 flex flex-col shadow-2xl overflow-hidden max-h-[90vh]">
            <!-- Header -->
            <div class="p-4 border-b border-outline-variant dark:border-outline flex justify-between items-center bg-surface-container dark:bg-surface-container-highest">
                <h3 class="font-headline-md text-headline-md font-bold text-primary dark:text-inverse-primary">Book Repair Service</h3>
                <button class="material-symbols-outlined hover:bg-surface-container-high p-2 rounded-full transition-colors dark:text-on-surface" onclick="closeBookingModal()">close</button>
            </div>
            
            <!-- Progress Bar -->
            <div class="h-1 bg-surface-container-high dark:bg-surface-container-highest w-full relative">
                <div id="booking-progress" class="h-full bg-primary transition-all duration-300" style="width: 25%;"></div>
            </div>

            <!-- Modal Content (Forms) -->
            <div class="p-6 flex-grow overflow-y-auto space-y-6">
                <!-- Step 1: Device Brand -->
                <div id="booking-step-1" class="booking-step block space-y-4">
                    <h4 class="font-headline-md text-[18px] font-semibold text-on-surface dark:text-on-surface">Step 1: Select Brand</h4>
                    <div class="grid grid-cols-2 gap-3">
                        <button onclick="selectBookingBrand('Apple iPhone')" class="brand-select-btn p-4 rounded-xl border border-outline-variant dark:border-outline hover:border-primary bg-surface-container-lowest dark:bg-surface-container flex flex-col items-center gap-2 transition-all">
                            <span class="material-symbols-outlined text-3xl">phone_iphone</span>
                            <span class="text-sm font-semibold dark:text-on-surface">iPhone</span>
                        </button>
                        <button onclick="selectBookingBrand('Samsung')" class="brand-select-btn p-4 rounded-xl border border-outline-variant dark:border-outline hover:border-primary bg-surface-container-lowest dark:bg-surface-container flex flex-col items-center gap-2 transition-all">
                            <span class="material-symbols-outlined text-3xl">smartphone</span>
                            <span class="text-sm font-semibold dark:text-on-surface">Samsung</span>
                        </button>
                        <button onclick="selectBookingBrand('OnePlus')" class="brand-select-btn p-4 rounded-xl border border-outline-variant dark:border-outline hover:border-primary bg-surface-container-lowest dark:bg-surface-container flex flex-col items-center gap-2 transition-all">
                            <span class="material-symbols-outlined text-3xl">smart_toy</span>
                            <span class="text-sm font-semibold dark:text-on-surface">OnePlus</span>
                        </button>
                        <button onclick="selectBookingBrand('Google Pixel')" class="brand-select-btn p-4 rounded-xl border border-outline-variant dark:border-outline hover:border-primary bg-surface-container-lowest dark:bg-surface-container flex flex-col items-center gap-2 transition-all">
                            <span class="material-symbols-outlined text-3xl">cell_tower</span>
                            <span class="text-sm font-semibold dark:text-on-surface">Google Pixel</span>
                        </button>
                    </div>
                </div>

                <!-- Step 2: Issue Description -->
                <div id="booking-step-2" class="booking-step hidden space-y-4">
                    <h4 class="font-headline-md text-[18px] font-semibold text-on-surface dark:text-on-surface">Step 2: What's the issue?</h4>
                    <div class="grid grid-cols-2 gap-3">
                        <button onclick="selectBookingIssue('Broken Screen')" class="issue-select-btn p-4 rounded-xl border border-outline-variant dark:border-outline hover:border-primary bg-surface-container-lowest dark:bg-surface-container flex flex-col items-center gap-2 transition-all text-center">
                            <span class="material-symbols-outlined text-2xl">phonelink_erase</span>
                            <span class="text-xs font-semibold dark:text-on-surface">Broken Screen</span>
                        </button>
                        <button onclick="selectBookingIssue('Battery Drain')" class="issue-select-btn p-4 rounded-xl border border-outline-variant dark:border-outline hover:border-primary bg-surface-container-lowest dark:bg-surface-container flex flex-col items-center gap-2 transition-all text-center">
                            <span class="material-symbols-outlined text-2xl">battery_charging_full</span>
                            <span class="text-xs font-semibold dark:text-on-surface">Battery Replacement</span>
                        </button>
                        <button onclick="selectBookingIssue('Charging Issue')" class="issue-select-btn p-4 rounded-xl border border-outline-variant dark:border-outline hover:border-primary bg-surface-container-lowest dark:bg-surface-container flex flex-col items-center gap-2 transition-all text-center">
                            <span class="material-symbols-outlined text-2xl">cable</span>
                            <span class="text-xs font-semibold dark:text-on-surface">Charging Port Fix</span>
                        </button>
                        <button onclick="selectBookingIssue('Water Damage')" class="issue-select-btn p-4 rounded-xl border border-outline-variant dark:border-outline hover:border-primary bg-surface-container-lowest dark:bg-surface-container flex flex-col items-center gap-2 transition-all text-center">
                            <span class="material-symbols-outlined text-2xl text-error animate-pulse">water_drop</span>
                            <span class="text-xs font-semibold dark:text-on-surface">Water Damage</span>
                        </button>
                    </div>
                    <div class="mt-4">
                        <label class="text-xs font-label-tech text-secondary dark:text-secondary-fixed-dim" for="booking-custom-issue">OR SPECIFY DETAILS</label>
                        <input type="text" id="booking-custom-issue" placeholder="E.g. Camera lens cracked, speaker noise..." class="w-full bg-transparent border-0 border-b border-outline-variant focus:ring-0 focus:border-primary py-2 text-sm dark:text-on-surface">
                    </div>
                </div>

                <!-- Step 3: Schedule Slot -->
                <div id="booking-step-3" class="booking-step hidden space-y-4">
                    <h4 class="font-headline-md text-[18px] font-semibold text-on-surface dark:text-on-surface">Step 3: Select Date & Time</h4>
                    <div class="space-y-4">
                        <div class="flex flex-col gap-1">
                            <label class="text-xs font-label-tech text-secondary dark:text-secondary-fixed-dim">PREFERRED DATE</label>
                            <input type="date" id="booking-date" class="w-full bg-transparent border border-outline-variant dark:border-outline focus:ring-0 focus:border-primary p-2.5 rounded-lg text-sm dark:text-on-surface" min="${new Date().toISOString().split('T')[0]}">
                        </div>
                        <div class="flex flex-col gap-1">
                            <label class="text-xs font-label-tech text-secondary dark:text-secondary-fixed-dim">PREFERRED TIME SLOT</label>
                            <select id="booking-time" class="w-full bg-transparent border border-outline-variant dark:border-outline focus:ring-0 focus:border-primary p-2.5 rounded-lg text-sm dark:bg-inverse-surface dark:text-on-surface">
                                <option value="Morning (10:00 AM - 1:00 PM)">Morning (10:00 AM - 1:00 PM)</option>
                                <option value="Afternoon (1:00 PM - 5:00 PM)">Afternoon (1:00 PM - 5:00 PM)</option>
                                <option value="Evening (5:00 PM - 9:00 PM)">Evening (5:00 PM - 9:00 PM)</option>
                            </select>
                        </div>
                    </div>
                </div>

                <!-- Step 4: Contact & Confirm -->
                <div id="booking-step-4" class="booking-step hidden space-y-4">
                    <h4 class="font-headline-md text-[18px] font-semibold text-on-surface dark:text-on-surface">Step 4: Contact Details</h4>
                    <div class="space-y-4">
                        <div class="flex flex-col gap-1">
                            <label class="text-xs font-label-tech text-secondary dark:text-secondary-fixed-dim">YOUR NAME</label>
                            <input type="text" id="booking-name" placeholder="John Doe" class="w-full bg-transparent border border-outline-variant dark:border-outline focus:ring-0 focus:border-primary p-2.5 rounded-lg text-sm dark:text-on-surface">
                        </div>
                        <div class="flex flex-col gap-1">
                            <label class="text-xs font-label-tech text-secondary dark:text-secondary-fixed-dim">PHONE NUMBER</label>
                            <input type="tel" id="booking-phone" placeholder="+91 XXXX XXX XXX" class="w-full bg-transparent border border-outline-variant dark:border-outline focus:ring-0 focus:border-primary p-2.5 rounded-lg text-sm dark:text-on-surface">
                        </div>
                    </div>
                </div>
            </div>

            <!-- Footer Controls -->
            <div class="p-4 border-t border-outline-variant dark:border-outline bg-surface-container-low dark:bg-surface-container-highest flex justify-between items-center gap-3">
                <button id="booking-back-btn" onclick="prevBookingStep()" class="px-5 py-2.5 border border-outline-variant rounded-full text-sm font-semibold opacity-50 cursor-not-allowed dark:text-on-surface transition-all">Back</button>
                <button id="booking-next-btn" onclick="nextBookingStep()" class="px-6 py-2.5 bg-primary text-on-primary rounded-full text-sm font-semibold hover:bg-primary-container active:scale-95 transition-all shadow-md">Next</button>
            </div>
        </div>
    `;
    const div = document.createElement('div');
    div.innerHTML = modalHtml;
    document.body.appendChild(div);
}

let bookingState = {
    step: 1,
    brand: "",
    issue: "",
    date: "",
    time: "",
    name: "",
    phone: ""
};

function openBookingModal() {
    injectRepairBookingModal();
    // Reset state
    bookingState = { step: 1, brand: "", issue: "", date: "", time: "", name: "", phone: "" };
    showBookingStep(1);
    
    document.getElementById('booking-modal-overlay').classList.remove('pointer-events-none', 'opacity-0');
    document.getElementById('booking-modal').classList.remove('pointer-events-none', 'opacity-0', 'scale-95');
}

function closeBookingModal() {
    const overlay = document.getElementById('booking-modal-overlay');
    const modal = document.getElementById('booking-modal');
    if (overlay && modal) {
        overlay.classList.add('pointer-events-none', 'opacity-0');
        modal.classList.add('pointer-events-none', 'opacity-0', 'scale-95');
    }
}

function showBookingStep(stepNum) {
    bookingState.step = stepNum;
    
    // Toggle displays
    document.querySelectorAll('.booking-step').forEach((el, index) => {
        if (index + 1 === stepNum) {
            el.classList.remove('hidden');
            el.classList.add('block');
        } else {
            el.classList.add('hidden');
            el.classList.remove('block');
        }
    });

    // Update progress bar
    const progress = document.getElementById('booking-progress');
    if (progress) progress.style.width = `${stepNum * 25}%`;

    // Update buttons
    const backBtn = document.getElementById('booking-back-btn');
    const nextBtn = document.getElementById('booking-next-btn');

    if (backBtn && nextBtn) {
        if (stepNum === 1) {
            backBtn.classList.add('opacity-50', 'cursor-not-allowed');
            backBtn.setAttribute('disabled', 'true');
        } else {
            backBtn.classList.remove('opacity-50', 'cursor-not-allowed');
            backBtn.removeAttribute('disabled');
        }

        if (stepNum === 4) {
            nextBtn.textContent = "Confirm Booking";
            nextBtn.classList.remove('bg-primary');
            nextBtn.classList.add('bg-[#25D366]', 'text-white');
        } else {
            nextBtn.textContent = "Next";
            nextBtn.classList.add('bg-primary');
            nextBtn.classList.remove('bg-[#25D366]', 'text-white');
        }
    }
}

function selectBookingBrand(brand) {
    bookingState.brand = brand;
    // Visually highlight
    document.querySelectorAll('.brand-select-btn').forEach(btn => {
        if (btn.innerText.includes(brand.split(' ')[0])) {
            btn.classList.add('border-primary', 'bg-primary-container/20');
        } else {
            btn.classList.remove('border-primary', 'bg-primary-container/20');
        }
    });
    setTimeout(() => nextBookingStep(), 200);
}

function selectBookingIssue(issue) {
    bookingState.issue = issue;
    document.querySelectorAll('.issue-select-btn').forEach(btn => {
        if (btn.innerText.includes(issue.split(' ')[0])) {
            btn.classList.add('border-primary', 'bg-primary-container/20');
        } else {
            btn.classList.remove('border-primary', 'bg-primary-container/20');
        }
    });
    setTimeout(() => nextBookingStep(), 200);
}

function prevBookingStep() {
    if (bookingState.step > 1) {
        showBookingStep(bookingState.step - 1);
    }
}

function nextBookingStep() {
    if (bookingState.step === 1 && !bookingState.brand) {
        showToast("Please select a device brand");
        return;
    }
    if (bookingState.step === 2) {
        const customInput = document.getElementById('booking-custom-issue');
        if (customInput && customInput.value.trim() !== "") {
            bookingState.issue = customInput.value.trim();
        }
        if (!bookingState.issue) {
            showToast("Please select or describe the repair issue");
            return;
        }
    }
    if (bookingState.step === 3) {
        const dateInput = document.getElementById('booking-date');
        const timeSelect = document.getElementById('booking-time');
        if (!dateInput.value) {
            showToast("Please select a preferred date");
            return;
        }
        bookingState.date = dateInput.value;
        bookingState.time = timeSelect.value;
    }
    if (bookingState.step === 4) {
        const nameInput = document.getElementById('booking-name');
        const phoneInput = document.getElementById('booking-phone');
        if (!nameInput.value.trim() || !phoneInput.value.trim()) {
            showToast("Please fill in your name and phone number");
            return;
        }
        bookingState.name = nameInput.value.trim();
        bookingState.phone = phoneInput.value.trim();
        
        // Execute booking finalization
        submitRepairBooking();
        return;
    }

    showBookingStep(bookingState.step + 1);
}

function submitRepairBooking() {
    // Generate WhatsApp Booking message
    let msg = `*New Repair Booking - Makizhini Mobiles*\n`;
    msg += `-------------------------------------------\n`;
    msg += `Device Brand: *${bookingState.brand}*\n`;
    msg += `Reported Issue: _${bookingState.issue}_\n`;
    msg += `Preferred Date: ${bookingState.date}\n`;
    msg += `Preferred Slot: ${bookingState.time}\n`;
    msg += `-------------------------------------------\n`;
    msg += `Customer Name: *${bookingState.name}*\n`;
    msg += `Phone Number: ${bookingState.phone}\n\n`;
    msg += `Please confirm my service booking.`;

    const encodedMsg = encodeURIComponent(msg);
    const waUrl = `https://wa.me/919962110723?text=${encodedMsg}`;
    
    // Save to local storage for user's history
    let bookingHistory = [];
    try {
        bookingHistory = JSON.parse(localStorage.getItem('bookingHistory')) || [];
    } catch(e) { bookingHistory = []; }
    bookingHistory.push({
        ...bookingState,
        timestamp: new Date().toISOString()
    });
    localStorage.setItem('bookingHistory', JSON.stringify(bookingHistory));

    closeBookingModal();
    showToast("Booking request sent! Redirecting to WhatsApp...");
    setTimeout(() => {
        window.open(waUrl, '_blank');
    }, 1000);
}

// 13. PREMIUM THEME CSS INJECTION
function injectPremiumStyles() {
    const style = document.createElement('style');
    style.innerHTML = `
        /* Premium Smooth Transitions */
        html, body {
            transition: background-color 0.3s ease, color 0.3s ease;
        }

        /* Glassmorphism Navigation */
        .glass-nav {
            background: rgba(255, 255, 255, 0.7) !important;
            backdrop-filter: blur(12px) !important;
            -webkit-backdrop-filter: blur(12px) !important;
            border-bottom: 1px solid rgba(255, 255, 255, 0.3) !important;
        }
        .dark .glass-nav {
            background: rgba(25, 28, 30, 0.7) !important;
            border-bottom: 1px solid rgba(255, 255, 255, 0.05) !important;
        }

        /* Glassmorphic Cards & Grid Items */
        .premium-card {
            background: rgba(255, 255, 255, 0.6);
            backdrop-filter: blur(8px);
            -webkit-backdrop-filter: blur(8px);
            border: 1px solid rgba(255, 255, 255, 0.4);
            transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .dark .premium-card {
            background: rgba(30, 41, 59, 0.4);
            border: 1px solid rgba(255, 255, 255, 0.05);
        }
        .premium-card:hover {
            transform: translateY(-6px);
            box-shadow: 0 20px 25px -5px rgba(14, 51, 118, 0.1), 0 8px 10px -6px rgba(14, 51, 118, 0.1);
            border-color: rgba(14, 51, 118, 0.3);
        }
        .dark .premium-card:hover {
            box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.3), 0 8px 10px -6px rgba(0, 0, 0, 0.3);
            border-color: rgba(177, 197, 255, 0.2);
        }

        /* Glowing text & Gradients */
        .gradient-text {
            background: linear-gradient(135deg, #0e3376 0%, #2c4b8e 50%, #7add68 100%);
            -webkit-bg-clip: text;
            -webkit-text-fill-color: transparent;
        }
        .dark .gradient-text {
            background: linear-gradient(135deg, #b1c5ff 0%, #dae2ff 50%, #95fa81 100%);
            -webkit-bg-clip: text;
            -webkit-text-fill-color: transparent;
        }

        /* Premium Scrollbar */
        ::-webkit-scrollbar {
            width: 8px;
            height: 8px;
        }
        ::-webkit-scrollbar-track {
            background: transparent;
        }
        ::-webkit-scrollbar-thumb {
            background: rgba(14, 51, 118, 0.15);
            border-radius: 9999px;
        }
        .dark ::-webkit-scrollbar-thumb {
            background: rgba(255, 255, 255, 0.15);
        }
        ::-webkit-scrollbar-thumb:hover {
            background: rgba(14, 51, 118, 0.3);
        }
        .dark ::-webkit-scrollbar-thumb:hover {
            background: rgba(255, 255, 255, 0.3);
        }

        /* Pulsing badges */
        .badge-pulse {
            animation: pulse-border 2s infinite;
        }
        @keyframes pulse-border {
            0% { box-shadow: 0 0 0 0 rgba(14, 51, 118, 0.4); }
            70% { box-shadow: 0 0 0 6px rgba(14, 51, 118, 0); }
            100% { box-shadow: 0 0 0 0 rgba(14, 51, 118, 0); }
        }
        .dark .badge-pulse {
            animation: pulse-border-dark 2s infinite;
        }
        @keyframes pulse-border-dark {
            0% { box-shadow: 0 0 0 0 rgba(177, 197, 255, 0.4); }
            70% { box-shadow: 0 0 0 6px rgba(177, 197, 255, 0); }
            100% { box-shadow: 0 0 0 0 rgba(177, 197, 255, 0); }
        }
    `;
    document.head.appendChild(style);
}

// 14. DYNAMIC PRODUCTS RENDERING FOR STORE
function renderStoreProducts(categoryFilter = "All Products") {
    const grid = document.getElementById('product-grid');
    if (!grid) return;

    let filtered = PRODUCTS;
    if (categoryFilter !== "All Products") {
        filtered = PRODUCTS.filter(p => p.category.toLowerCase() === categoryFilter.toLowerCase());
    }

    let html = "";
    filtered.forEach(p => {
        const originalPriceHtml = p.originalPrice ? `<span class="text-on-surface-variant dark:text-secondary-fixed-dim line-through text-xs opacity-60 ml-2">₹${p.originalPrice.toLocaleString()}</span>` : "";
        const stockBadge = p.stock ? `
            <div class="absolute top-3 left-3 z-10">
                <span class="${p.stock === 'Sale' || p.stock === 'Hot Sale' ? 'bg-error text-on-error' : 'bg-primary text-on-primary dark:bg-primary-container dark:text-on-primary-container'} font-label-tech text-[10px] px-2.5 py-1 rounded-full font-bold uppercase shadow-sm">${p.stock}</span>
            </div>
        ` : "";

        // Build small spec bullets directly on the card
        let specsBullets = "";
        if (p.specs && p.specs.length > 0) {
            specsBullets += `<div class="flex flex-wrap gap-1 mb-3">`;
            // Display first 2 specifications as cute tags
            p.specs.slice(0, 2).forEach(s => {
                const cleanSpec = s.split(':')[1] ? s.split(':')[1].trim() : s;
                specsBullets += `<span class="bg-surface-container-high dark:bg-slate-800 text-[10px] text-on-surface-variant dark:text-secondary-fixed-dim px-2.5 py-0.5 rounded-md font-semibold font-body-md border border-outline-variant/30 dark:border-outline/10 line-clamp-1">${cleanSpec}</span>`;
            });
            specsBullets += `</div>`;
        }

        // Description short snippet (first sentence)
        const shortDesc = p.description ? p.description.split('.')[0] + '.' : '';

        html += `
            <div class="group bg-surface-container-lowest dark:bg-slate-900/60 rounded-2xl p-4 border border-outline-variant/40 dark:border-outline/20 flex flex-col h-full hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 relative overflow-hidden">
                <!-- Image Wrapper -->
                <div class="relative aspect-square mb-4 bg-surface-container-low dark:bg-slate-950 rounded-xl overflow-hidden cursor-pointer" onclick="viewProduct('${p.id}')">
                    <img class="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500" src="${p.image}" alt="${p.title}" />
                    ${stockBadge}
                </div>
                <!-- Content -->
                <div class="flex-grow flex flex-col justify-between">
                    <div>
                        <div class="flex justify-between items-start gap-1">
                            <p class="font-label-tech text-secondary dark:text-secondary-fixed-dim text-[11px] uppercase tracking-wider mb-1">${p.category}</p>
                            <div class="flex items-center gap-0.5">
                                <span class="material-symbols-outlined text-primary dark:text-inverse-primary text-xs" style="font-variation-settings: 'FILL' 1;">star</span>
                                <span class="text-[11px] font-semibold dark:text-on-surface">${p.rating}</span>
                            </div>
                        </div>
                        <h3 class="font-body-lg text-on-surface dark:text-on-surface font-bold text-sm leading-tight line-clamp-2 mb-2 cursor-pointer hover:text-primary dark:hover:text-inverse-primary transition-colors" onclick="viewProduct('${p.id}')">${p.title}</h3>
                        
                        <!-- Description snippet -->
                        <p class="text-xs text-on-surface-variant dark:text-secondary-fixed-dim/80 line-clamp-2 mb-3 leading-relaxed font-body-md">${shortDesc}</p>
                        
                        <!-- Specs Badges -->
                        ${specsBullets}
                    </div>
                </div>
                <!-- Price and Action -->
                <div class="mt-auto pt-3 border-t border-outline-variant/30 dark:border-outline/10">
                    <div class="flex items-baseline mb-3">
                        <span class="text-primary dark:text-inverse-primary font-bold text-lg">₹${p.price.toLocaleString()}</span>
                        ${originalPriceHtml}
                    </div>
                    <div class="flex gap-2">
                        <button onclick="addToCart('${p.id}')" class="flex-grow bg-primary dark:bg-primary-container text-on-primary dark:text-on-primary-container py-2.5 rounded-xl font-label-tech text-xs font-bold active:scale-95 transition-all hover:bg-primary-container dark:hover:bg-primary hover:shadow-md">
                            BUY NOW
                        </button>
                        <button onclick="addToCart('${p.id}')" class="p-2.5 border border-outline-variant dark:border-outline rounded-xl text-primary dark:text-inverse-primary hover:bg-surface-container-high dark:hover:bg-slate-800 transition-colors active:scale-95">
                            <span class="material-symbols-outlined text-[18px]">add_shopping_cart</span>
                        </button>
                    </div>
                </div>
            </div>
        `;
    });
    grid.innerHTML = html;
}
window.renderStoreProducts = renderStoreProducts; // make sure it's globally attached

// 15. BOOTSTRAP INITIALIZATION ON PAGE LOAD
document.addEventListener('DOMContentLoaded', () => {
    injectPremiumStyles();
    initSharedState();
    injectDynamicModals();
    bindInteractiveHooks();
});

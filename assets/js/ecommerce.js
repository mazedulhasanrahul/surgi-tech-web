/*
==================================================
|   BUY SYSTEM & EMAILJS FUNCTIONALITY           |
|   Updated for 30 Products & New Data Structure |
==================================================
*/

// CHANGE HERE → You can edit product details below
const products = {
    // --- EXISTING PRODUCTS (Converted to new format) ---
    'h1': {
        name: 'New Medical Equipment Collections 2026',
        sku: 'sku-h1',
        price: 110000, // CHANGE HERE → Price as number
        currency: "BDT",
        category: "Medical",
        short_description: 'Latest arrival of the new Medical Equipment.',
        long_description: 'Latest arrival of the new medical equipment of the 2026 series, designed for modern healthcare facilities.',
        specs: { "Material": "Grade A", "Origin": "Imported" },
        stock: 50,
        images: ['assets/img/home.png']
    },
    'f1': {
        name: ' Advanced Infant Warmer',
        sku: 'sku-f1',
        price: 80000,
        currency: "BDT",
        category: "Medical",
        short_description: 'Advanced Infant Warmer for neonatal care.',
        long_description: 'High-quality Advanced Infant Warmer designed for precise thermal regulation in neonatal units.',
        specs: { "Material": "Medical Grade", "Style": "Warmer" },
        stock: 20,
        images: ['assets/img/featured1.png']
    },
    'f2': {
        name: 'Neonatal Bubble CPAP',
        sku: 'sku-f2',
        price: 110000,
        currency: "BDT",
        category: "Medical",
        short_description: 'Reliable Neonatal Bubble CPAP system.',
        long_description: 'Neonatal Bubble CPAP system ensuring consistent pressure support for infant respiratory care.',
        specs: { "Material": "Standard", "Type": "CPAP" },
        stock: 15,
        images: ['assets/img/featured2.png']
    },
    'f3': {
        name: 'Medical Gas Outlet – British Standard (BS)',
        sku: 'sku-f3',
        price: 4000,
        currency: "BDT",
        category: "Medical",
        short_description: 'Standard British (BS) Medical Gas Outlet.',
        long_description: 'Durable Medical Gas Outlet complying with British Standards (BS) for hospital piping systems.',
        specs: { "Standard": "BS", "Type": "Outlet" },
        stock: 10,
        images: ['assets/img/featured3.png']
    },

    // --- MAIN PRODUCTS LIST (p1 to p5 are existing, p6 to p30 are new) ---
    'p1': {
        name: 'Advanced Infant Warmer',
        sku: 'sku-p1',
        price: 80000,
        currency: "BDT",
        category: "Medical",
        short_description: 'Advanced Infant Warmer.',
        long_description: 'Professional grade Advanced Infant Warmer designed for optimal neonatal care and safety.',
        specs: { "Weight": "Variable", "Size": "Standard" },
        stock: 100,
        images: ['assets/img/product1.png'] // KEEPING EXISTING IMAGE
    },
    'p2': {
        name: 'Neonatal Bubble CPAP',
        sku: 'sku-p2',
        price: 110000,
        currency: "BDT",
        category: "Medical",
        short_description: 'Neonatal Bubble CPAP Unit.',
        long_description: 'A complete Neonatal Bubble CPAP unit for effective respiratory support in newborns.',
        specs: { "Weight": "Standard", "Type": "Medical Device" },
        stock: 100,
        images: ['assets/img/product2.png'] // KEEPING EXISTING IMAGE
    },
    'p3': {
        name: 'Anesthesia Machine',
        sku: 'sku-p3',
        price: 70000,
        currency: "BDT",
        category: "Medical",
        short_description: 'Precision Anesthesia Machine.',
        long_description: 'High-performance Anesthesia Machine suitable for various surgical procedures.',
        specs: { "Type": "Anesthesia", "Use": "Surgical" },
        stock: 100,
        images: ['assets/img/product3.png'] // KEEPING EXISTING IMAGE
    },
    'p4': {
        name: 'Isoflurane vaporizer',
        sku: 'sku-p4',
        price: 80000,
        currency: "BDT",
        category: "Medical",
        short_description: 'Isoflurane Vaporizer.',
        long_description: 'Accurate Isoflurane Vaporizer for controlled anesthesia delivery.',
        specs: { "Fit": "Standard", "Material": "Durable" },
        stock: 100,
        images: ['assets/img/product4.png'] // KEEPING EXISTING IMAGE
    },
    'p5': {
        name: 'Medical Gas Outlet – British Standard (BS)',
        sku: 'sku-p5',
        price: 4000,
        currency: "BDT",
        category: "Medical",
        short_description: 'Medical Gas Outlet (BS).',
        long_description: 'Reliable Medical Gas Outlet designed to British Standards for safety and compatibility.',
        specs: { "Standard": "BS", "Color": "Standard" },
        stock: 100,
        images: ['assets/img/product5.png'] // KEEPING EXISTING IMAGE
    },
    'p6': {
        name: 'Medical Gas Outlet – American Standard (AS)',
        sku: 'sku-p6',
        price: 4500,
        currency: "BDT",
        category: "Medical",
        short_description: 'Medical Gas Outlet (AS).',
        long_description: 'High-quality Medical Gas Outlet designed to American Standards (AS).',
        specs: { "Standard": "AS", "Color": "Standard" },
        stock: 100,
        images: ['assets/img/product6.png'] // KEEPING EXISTING IMAGE
    },
    'p7': {
        name: 'Oxygen Flow Meter',
        sku: 'sku-p7',
        price: 3500,
        currency: "BDT",
        category: "Medical",
        short_description: 'Oxygen Flow Meter.',
        long_description: 'Precise Oxygen Flow Meter for accurate regulation of oxygen therapy.',
        specs: { "Type": "Flow Meter", "Use": "Oxygen" },
        stock: 100,
        images: ['assets/img/product7.png'] // KEEPING EXISTING IMAGE
    },
    'p8': {
        name: 'Oxygen Flow Meter',
        sku: 'sku-p8',
        price: 4000,
        currency: "BDT",
        category: "Medical",
        short_description: 'Oxygen Flow Meter.',
        long_description: 'Durable Oxygen Flow Meter designed for continuous hospital use.',
        specs: { "Type": "Flow Meter", "Use": "Oxygen" },
        stock: 100,
        images: ['assets/img/product8.png'] // KEEPING EXISTING IMAGE
    },
    'p9': {
        name: 'Victor Oxygen Regulator',
        sku: 'sku-p9',
        price: 12000,
        currency: "BDT",
        category: "Medical",
        short_description: 'Victor Oxygen Regulator.',
        long_description: 'Victor brand Oxygen Regulator for safe and stable gas pressure control.',
        specs: { "Brand": "Victor", "Type": "Regulator" },
        stock: 100,
        images: ['assets/img/product9.png'] // KEEPING EXISTING IMAGE
    },

    'p10': {
        name: 'YAMATO Oxygen Regulator',
        sku: 'sku-p10',
        price: 9000,
        currency: "BDT",
        category: "Medical",
        short_description: 'YAMATO Oxygen Regulator.',
        long_description: 'YAMATO Oxygen Regulator ensuring precise flow control and safety.',
        specs: { "Brand": "YAMATO", "Type": "Regulator" },
        stock: 100,
        images: ['assets/img/product10.png'] // KEEPING EXISTING IMAGE
    },
    'p11': {
        name: 'VAC therapy Machine',
        sku: 'sku-p11',
        price: 20000,
        currency: "BDT",
        category: "Medical",
        short_description: 'VAC Therapy Machine.',
        long_description: 'Advanced VAC Therapy Machine for effective wound healing and management.',
        specs: { "Type": "Therapy", "Use": "Wound Care" },
        stock: 100,
        images: ['assets/img/product11.png'] // KEEPING EXISTING IMAGE
    },
    'p12': {
        name: 'Suction Machine',
        sku: 'sku-p12',
        price: 20000,
        currency: "BDT",
        category: "Medical",
        short_description: 'Medical Suction Machine.',
        long_description: 'Powerful Medical Suction Machine for surgical and airway clearance.',
        specs: { "Type": "Suction", "Power": "High" },
        stock: 100,
        images: ['assets/img/product12.png'] // KEEPING EXISTING IMAGE
    },
    'p13': {
        name: 'Multi-Parameter Patient Monitor',
        sku: 'sku-p13',
        price: 20000,
        currency: "BDT",
        category: "Medical",
        short_description: 'Patient Monitor.',
        long_description: 'Multi-Parameter Patient Monitor for real-time tracking of vital signs.',
        specs: { "Display": "Digital", "Type": "Monitor" },
        stock: 100,
        images: ['assets/img/product13.png'] // KEEPING EXISTING IMAGE
    },
    'p14': {
        name: 'Double Surface Phototherapy Unit',
        sku: 'sku-p14',
        price: 40000,
        currency: "BDT",
        category: "Medical",
        short_description: 'Phototherapy Unit.',
        long_description: 'Double Surface Phototherapy Unit for effective treatment of neonatal jaundice.',
        specs: { "Type": "Phototherapy", "Surface": "Double" },
        stock: 100,
        images: ['assets/img/product14.png'] // KEEPING EXISTING IMAGE
    },
    'p15': {
        name: 'Oxigen Manyfold (Auto)',
        sku: 'sku-p15',
        price: 90000,
        currency: "BDT",
        category: "Medical",
        short_description: 'Oxygen Manifold (Auto).',
        long_description: 'Automatic Oxygen Manifold system for seamless gas supply management.',
        specs: { "Mode": "Auto", "Type": "Manifold" },
        stock: 100,
        images: ['assets/img/product15.png'] // KEEPING EXISTING IMAGE
    },
    'p16': {
        name: 'Oxigen Manyfold (Regular)',
        sku: 'sku-p16',
        price: 70000,
        currency: "BDT",
        category: "Medical",
        short_description: 'Oxygen Manifold (Regular).',
        long_description: 'Regular manual Oxygen Manifold system for central gas distribution.',
        specs: { "Mode": "Manual", "Type": "Manifold" },
        stock: 100,
        images: ['assets/img/product16.png'] // KEEPING EXISTING IMAGE
    },
    'p17': {
        name: 'Head Box',
        sku: 'sku-p17',
        price: 5000,
        currency: "BDT",
        category: "Medical",
        short_description: 'Oxygen Head Box.',
        long_description: 'Oxygen Head Box for efficient non-invasive oxygen delivery to infants.',
        specs: { "Material": "Clear Acrylic", "Use": "Infant" },
        stock: 100,
        images: ['assets/img/product17.png'] // KEEPING EXISTING IMAGE
    },
    'p18': {
        name: 'Flow Meter Prope',
        sku: 'sku-p18',
        price: 2000,
        currency: "BDT",
        category: "Medical",
        short_description: 'Flow Meter Probe.',
        long_description: 'Durable Flow Meter Probe for secure connection to medical gas outlets.',
        specs: { "Type": "Probe", "Compatability": "Universal" },
        stock: 100,
        images: ['assets/img/product18.png'] // KEEPING EXISTING IMAGE
    },
    'p19': {
        name: 'Flow Meter Prope',
        sku: 'sku-p19',
        price: 2000,
        currency: "BDT",
        category: "Medical",
        short_description: 'Flow Meter Probe.',
        long_description: 'Standard Flow Meter Probe designed for reliable medical gas connections.',
        specs: { "Type": "Probe", "Compatability": "Universal" },
        stock: 100,
        images: ['assets/img/product19.png'] // KEEPING EXISTING IMAGE
    },
    'p20': {
        name: 'Oxigen Line blub',
        sku: 'sku-p20',
        price: 96000,
        currency: "BDT",
        category: "Medical",
        short_description: 'Oxygen Line Bulb.',
        long_description: 'Oxygen Line Bulb component for medical gas piping maintenance.',
        specs: { "Type": "Component", "Use": "Piping" },
        stock: 100,
        images: ['assets/img/product20.png'] // KEEPING EXISTING IMAGE
    },
    'p21': {
        name: 'Suction cup',
        sku: 'sku-p21',
        price: 2000,
        currency: "BDT",
        category: "Medical",
        short_description: 'Medical Suction Cup.',
        long_description: 'Silicone Medical Suction Cup for vacuum-assisted medical procedures.',
        specs: { "Material": "Silicone", "Type": "Suction" },
        stock: 100,
        images: ['assets/img/product21.png'] // KEEPING EXISTING IMAGE
    },
    'p22': {
        name: 'T,L/Bow,Socket',
        sku: 'sku-p22',
        price: 2000,
        currency: "BDT",
        category: "Medical",
        short_description: 'Pipe Fittings (T, Elbow, Socket).',
        long_description: 'Medical grade T, Elbow, and Socket fittings for gas pipeline systems.',
        specs: { "Material": "Copper/Brass", "Type": "Fittings" },
        stock: 100,
        images: ['assets/img/product22.png'] // KEEPING EXISTING IMAGE
    },
    'p23': {
        name: 'Oxigen Line',
        sku: 'sku-p23',
        price: 200000,
        currency: "BDT",
        category: "Medical",
        short_description: 'Oxygen Line Tubing.',
        long_description: 'High-grade Oxygen Line tubing for safe and sterile gas transport.',
        specs: { "Material": "Medical Grade", "Type": "Tubing" },
        stock: 100,
        images: ['assets/img/product23.png'] // KEEPING EXISTING IMAGE
    },
    'p24': {
        name: 'Prope',
        sku: 'sku-p24',
        price: 2000,
        currency: "BDT",
        category: "Medical",
        short_description: 'Medical Probe.',
        long_description: 'General purpose Medical Probe for gas outlet connections.',
        specs: { "Type": "Probe", "Use": "General" },
        stock: 100,
        images: ['assets/img/product24.png'] // KEEPING EXISTING IMAGE
    },


};


// Add remaining "New Arrivals" to the list so modal works for them too
const newArrivals = {
    'n1': { name: 'Oxygen Flow Meter', price: 2500, img: 'assets/img/new1.png' },
    'n2': { name: 'Oxygen Flow Meter', price: 2500, img: 'assets/img/new2.png' },
    'n3': { name: 'VAC therapy Machine', price: 3000, img: 'assets/img/new3.png' },
    'n4': { name: 'Flow Meter prope', price: 2000, img: 'assets/img/new4.png' }
};

// Merge New Arrivals into main products with new structure defaults
Object.keys(newArrivals).forEach(key => {
    products[key] = {
        name: newArrivals[key].name,
        sku: `sku-${key}`,
        price: newArrivals[key].price,
        currency: "BDT",
        category: "Medical",
        short_description: `New arrival: ${newArrivals[key].name}`,
        long_description: `Latest model of ${newArrivals[key].name} added to our exclusive collection.`,
        specs: { "Season": "2026", "Type": "New" },
        stock: 25,
        images: [newArrivals[key].img]
    };
});


/*
==================================================
|   EMAILJS CONFIGURATION                        |
==================================================
*/
const EMAILJS_SERVICE_ID = 'service_nwijlo4';
const EMAILJS_TEMPLATE_ID = 'template_kc6ipeq';
const EMAILJS_PUBLIC_KEY = 'f6UtKJBgEuWhs1rnK';

/*
==================================================
|   DOM ELEMENTS & FUNCTIONS                     |
==================================================
*/

const orderModal = document.getElementById('order-modal');
const modalCloseBtn = document.getElementById('modal-close-btn');
const modalForm = document.getElementById('order-form');

// Product Info
const modalProductName = document.getElementById('modal-product-name');
const modalProductImg = document.getElementById('modal-product-img');
const modalProductBasePrice = document.getElementById('modal-product-base-price');

// Form Fields
const modalNameField = document.getElementById('form-name');
const modalMobileField = document.getElementById('form-mobile');
const modalLocationField = document.getElementById('form-location');
const modalSizeField = document.getElementById('form-size');
const modalProductIdField = document.getElementById('modal-product-id');
const modalActionField = document.getElementById('modal-action');

// Delivery & Price
const deliveryInsideRadio = document.getElementById('delivery-inside');
const deliveryOutsideRadio = document.getElementById('delivery-outside');
const modalDeliveryChargeEl = document.getElementById('modal-delivery-charge');
const modalTotalPriceEl = document.getElementById('modal-total-price');

// Payment
const paymentCodRadio = document.getElementById('payment-cod');
const paymentBkashRadio = document.getElementById('payment-bkash');
const bkashDetailsEl = document.getElementById('bkash-details');
const bkashTotalEl = document.getElementById('bkash-total');
const bkashTrxIdField = document.getElementById('form-bkash-trxid');

// --- Helper Functions ---

function showNotification(message, type = "success") {
    Toastify({
        text: message,
        duration: 3000,
        gravity: "top",
        position: "right",
        backgroundColor: type === "success" ? "var(--first-color)" : "red",
        stopOnFocus: true,
    }).showToast();
}

// Updated to handle numbers or strings
function parsePrice(input) {
    if (typeof input === 'number') return input;
    if (!input) return 0;
    return parseInt(input.toString().replace('৳', '').replace(',', ''));
}

function updateTotalPrice() {
    const productId = modalProductIdField.value;
    const product = products[productId];
    if (!product) return;

    const basePrice = parsePrice(product.price);
    let deliveryCharge = 0;

    if (deliveryInsideRadio.checked) {
        deliveryCharge = 80;
    } else if (deliveryOutsideRadio.checked) {
        deliveryCharge = 140;
    }

    const totalPrice = basePrice + deliveryCharge;

    modalProductBasePrice.innerText = `Price: ${product.currency} ${basePrice}`;
    modalDeliveryChargeEl.innerText = `৳${deliveryCharge}`;
    modalTotalPriceEl.innerText = `${product.currency} ${totalPrice}`;
    bkashTotalEl.innerText = `${product.currency} ${totalPrice}`;
}

function toggleBkashFields() {
    if (paymentBkashRadio.checked) {
        bkashDetailsEl.classList.remove('hidden');
        bkashTrxIdField.required = true;
    } else {
        bkashDetailsEl.classList.add('hidden');
        bkashTrxIdField.required = false;
        bkashTrxIdField.value = '';
    }
}

function openOrderModal(productId, action) {
    const product = products[productId];
    if (!product) {
        console.error('Product not found:', productId);
        return;
    }

    modalForm.reset();
    toggleBkashFields();

    modalProductName.innerText = product.name;
    // Use first image from array
    modalProductImg.src = product.images[0];
    modalProductIdField.value = productId;
    modalActionField.value = action;

    const basePrice = parsePrice(product.price);
    modalProductBasePrice.innerText = `Price: ${product.currency} ${basePrice}`;
    modalDeliveryChargeEl.innerText = '৳0';
    modalTotalPriceEl.innerText = `${product.currency} ${basePrice}`;
    bkashTotalEl.innerText = `${product.currency} ${basePrice}`;

    if (orderModal) {
        orderModal.classList.add('show-modal');
    }
}

function closeOrderModal() {
    if (orderModal) {
        orderModal.classList.remove('show-modal');
        modalForm.reset();
    }
}

function goToProduct(productId) {
    window.location.href = `product.html?id=${productId}`;
}

/**
 * 🆕 DYNAMICALLY RENDER PRODUCT GRID (p1 to p30)
 * This function injects the HTML for all 30 products into index.html
 */
function renderProductGrid() {
    const container = document.querySelector('.products__container');
    if (!container) return; // Not on index page or container missing

    container.innerHTML = ''; // Clear existing hardcoded content

    // Loop through p1 to p30
    for (let i = 1; i <= 30; i++) {
        const id = `p${i}`;
        const p = products[id];

        if (p) {
            const card = document.createElement('article');
            card.classList.add('products__card');
            card.setAttribute('data-id', id);

            card.innerHTML = `
                <img src="${p.images[0]}" alt="${p.name}" class="products__img" onclick="goToProduct('${id}')" style="cursor: pointer;">
                <h3 class="products__title">${p.name}</h3>
                <span class="products__price">${p.currency} ${p.price}</span>
                <button class="products__button" onclick="buyProduct('${id}')">
                    <i class='bx bx-shopping-bag'></i>
                </button>
            `;
            container.appendChild(card);
        }
    }
}

function loadProductDetails() {
    if (document.body.contains(document.getElementById('product-title'))) {
        const urlParams = new URLSearchParams(window.location.search);
        const productId = urlParams.get('id');
        const product = products[productId];

        if (product) {
            document.getElementById('product-title').innerText = product.name;
            // Display Currency + Price
            document.getElementById('product-price').innerText = `${product.currency} ${product.price}`;

            // Display Long Description
            document.getElementById('product-description').innerText = product.long_description;

            // Display Specs if available (Optional enhancement)
            const descElement = document.getElementById('product-description');
            if (product.specs) {
                let specHtml = '<br><br><small><strong>Specifications:</strong><br>';
                for (const [key, value] of Object.entries(product.specs)) {
                    specHtml += `${key}: ${value}<br>`;
                }
                specHtml += '</small>';
                descElement.innerHTML += specHtml;
            }

            document.body.setAttribute('data-current-product-id', productId);

            // Gallery
            const swiperWrapper = document.getElementById('product-swiper-wrapper');
            if (swiperWrapper && product.images) {
                swiperWrapper.innerHTML = '';
                product.images.forEach(imgSrc => {
                    const slide = document.createElement('div');
                    slide.className = 'swiper-slide';
                    slide.innerHTML = `
                        <a data-fslightbox="gallery" href="${imgSrc}">
                            <img src="${imgSrc}" alt="${product.name}" class="home__img">
                        </a>
                    `;
                    swiperWrapper.appendChild(slide);
                });

                new Swiper(".product-swiper", {
                    spaceBetween: 30,
                    loop: true,
                    pagination: { el: ".swiper-pagination", clickable: true },
                    navigation: { nextEl: ".swiper-button-next", prevEl: ".swiper-button-prev" },
                });
                if (typeof refreshFsLightbox === 'function') refreshFsLightbox();
            }

            loadRelatedProducts(productId);

        } else {
            document.getElementById('product-title').innerText = 'Product Not Found';
            document.getElementById('product-description').innerText = 'This product does not exist.';
            document.getElementById('product-price').innerText = '';
        }
    }
}

function loadRelatedProducts(currentId) {
    const container = document.getElementById('related-products-container');
    if (!container) return;

    // Filter mainly from 'p' series
    const keys = Object.keys(products).filter(k => k.startsWith('p') && k !== currentId);
    keys.sort(() => 0.5 - Math.random());
    const selectedKeys = keys.slice(0, 3);

    container.innerHTML = '';
    selectedKeys.forEach(key => {
        const p = products[key];
        const cardHTML = `
            <article class="featured__card">
                <img src="${p.images[0]}" alt="${p.name}" class="featured__img" onclick="goToProduct('${key}')" style="cursor:pointer;">
                <div class="featured__data">
                    <h3 class="featured__title">${p.name}</h3>
                    <span class="featured__price">${p.currency} ${p.price}</span>
                </div>
                <button class="button featured__button" onclick="buyProduct('${key}')">BUY NOW</button>
            </article>
        `;
        container.innerHTML += cardHTML;
    });
}

function buyProduct(productId) {
    openOrderModal(productId, 'NEW ORDER (Direct Buy)');
}

function buyNow() {
    const productId = document.body.getAttribute('data-current-product-id');
    if (!productId) {
        showNotification('Error: Could not find product.', 'error');
        return;
    }
    openOrderModal(productId, 'NEW ORDER (Product Page)');
}

(function() {
    if (typeof emailjs !== 'undefined') emailjs.init(EMAILJS_PUBLIC_KEY);

    // Render the grid immediately if we are on the homepage
    renderProductGrid();

    if (orderModal) {
        modalCloseBtn.addEventListener('click', closeOrderModal);
        deliveryInsideRadio.addEventListener('change', updateTotalPrice);
        deliveryOutsideRadio.addEventListener('change', updateTotalPrice);
        paymentCodRadio.addEventListener('change', toggleBkashFields);
        paymentBkashRadio.addEventListener('change', toggleBkashFields);

        modalForm.addEventListener('submit', function(event) {
            event.preventDefault();
            const submitBtn = document.getElementById('modal-submit-btn');
            const originalText = submitBtn.innerText;
            submitBtn.innerText = "Processing...";
            submitBtn.disabled = true;
            submitBtn.style.opacity = "0.7";
            submitBtn.style.cursor = "not-allowed";

            const productId = modalProductIdField.value;
            const product = products[productId];

            const templateParams = {
                action: modalActionField.value,
                product_name: product.name,
                product_price: `${product.currency} ${product.price}`,
                product_sku: product.sku, // Added SKU to email
                product_image_link: window.location.origin + '/' + product.images[0],
                buyer_name: modalNameField.value,
                buyer_mobile: modalMobileField.value,
                buyer_location: modalLocationField.value,
                buyer_size: modalSizeField.value,
                delivery_location: deliveryInsideRadio.checked ? "Inside Dhaka" : "Outside Dhaka",
                delivery_charge: modalDeliveryChargeEl.innerText,
                total_price: modalTotalPriceEl.innerText,
                payment_method: paymentCodRadio.checked ? "Cash on Delivery" : "Bkash",
                bkash_trx_id: paymentBkashRadio.checked ? bkashTrxIdField.value : "N/A"
            };

            emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams)
                .then(function(response) {
                    showNotification("Order Placed Successfully!");
                    closeOrderModal();
                }, function(error) {
                    showNotification("Failed to send order. Please try again.", 'error');
                    console.error(error);
                })
                .finally(() => {
                    submitBtn.innerText = originalText;
                    submitBtn.disabled = false;
                    submitBtn.style.opacity = "1";
                    submitBtn.style.cursor = "pointer";
                });
        });
    }

    if (document.getElementById('product-title')) {
        loadProductDetails();
    }
})();
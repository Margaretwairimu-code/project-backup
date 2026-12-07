const defaultProducts = [
    {
        id: 1,
        title: "Electric Kettle",
        category: "electronics",
        price: "KSH 850",
        condition: "Negotiable",
        image: "images/a-friend-p9H00FWmFoo-unsplash (1).jpg",
        description: "Fast-boiling 1.8L cordless kettle for campus rooms.",
        whatsapp: "254712345678"
    },
    {
        id: 2,
        title: "Wireless Headphones",
        category: "electronics",
        price: "KSH 800",
        condition: "Negotiable",
        image: "images/ervo-rocks-Zam8TvEgN5o-unsplash (1).jpg",
        description: "Clean sound and comfortable fit for study sessions.",
        whatsapp: "254722000111"
    },
    {
        id: 3,
        title: "Lab Coat",
        category: "books/ study materials",
        price: "KSH 500",
        condition: "Good Condition",
        image: "images/a-friend-p9H00FWmFoo-unsplash (1).jpg",
        description: "Clean lab coat ready for practical sessions.",
        whatsapp: "254733444555"
    },
    {
        id: 4,
        title: "Widelegged Jeans",
        category: "fashion",
        price: "KSH 1,000",
        condition: "Negotiable",
        image: "images/jason-leung-EtOMMg1nSR8-unsplash (1).jpg",
        description: "Comfortable wide-leg denim for everyday campus wear.",
        whatsapp: "254700999888"
    },
    {
        id: 5,
        title: "Warm Fairy Lights & Room Decor",
        category: "room",
        price: "KSH 650",
        condition: "Like New",
        image: "images/joanna-kosinska-vsnikmK5eH0-unsplash (1).jpg",
        description: "Cozy lighting to brighten up a hostel or bedsitter.",
        whatsapp: "254711222333"
    }
];

// Combine newly posted items from localStorage with default items
const savedProducts = JSON.parse(localStorage.getItem("campusProducts")) || [];
const products = [...savedProducts, ...defaultProducts];

const categoryLabels = {
    all: "Browse All Items",
    electronics: "Browse Electronics",
    books: "Browse Books & Study Materials",
    fashion: "Browse Fashion",
    room: "Browse Room"
};

// --- PART A: CATEGORY PAGE DISPLAY ---
const categoryContainer = document.getElementById("category-products");
const categoryTitle = document.getElementById("category-title");

if (categoryContainer && categoryTitle) {
    const params = new URLSearchParams(window.location.search);
    const selectedType = (params.get("category") || "all").toLowerCase();

    categoryTitle.textContent = categoryLabels[selectedType] || "Browse All Items";

    const filtered = selectedType === "all"
        ? products
        : products.filter((item) => item.category === selectedType);

    if (filtered.length === 0) {
        categoryContainer.innerHTML = `<p class="text-muted">No items found in this category yet.</p>`;
    } else {
        categoryContainer.innerHTML = filtered
            .map(
                (item) => `
          <div class="col-md-6 col-lg-4">
            <div class="card h-100 shadow-drop-2-center">
              <img src="${item.image}" class="card-img-top product-image" alt="${item.title}">
              <div class="card-body d-flex flex-column">
                <h5 class="card-title">${item.title}</h5>
                <p class="card-text text-muted small">${item.description}</p>
                <div class="mt-auto">
                  <p class="fw-bold mb-2">${item.price} · <span class="fw-normal">${item.condition}</span></p>
                  <button type="button" class="btn btn-warning w-100 view-details-btn" data-id="${item.id}">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          </div>
        `
            )
            .join("");
    }

}
// Handle "View Details" clicks
document.addEventListener("click", (event) => {
    const button = event.target.closest(".view-details-btn");
    if (!button) return;

    const itemId = Number(button.dataset.id);
    const selectedItem = products.find((item) => item.id === itemId);
    if (!selectedItem) return;

    document.getElementById("productModalLabel").textContent = selectedItem.title;
    document.getElementById("modal-image").src = selectedItem.image;
    document.getElementById("modal-image").alt = selectedItem.title;
    document.getElementById("modal-price").textContent = selectedItem.price;
    document.getElementById("modal-condition").textContent = selectedItem.condition;
    document.getElementById("modal-description").textContent = selectedItem.description;

    const modalElement = document.getElementById("productModal");
    const modalInstance = bootstrap.Modal.getOrCreateInstance(modalElement);
    modalInstance.show();
});


// ==========================================
// PART B: SELL AN ITEM PAGE + LIVE PREVIEW
// ==========================================
const sellForm = document.getElementById("sell-form");

if (sellForm) {
    const titleInput = document.getElementById("item-title");
    const priceInput = document.getElementById("item-price");
    const conditionInput = document.getElementById("item-condition");
    const descInput = document.getElementById("item-description");
    const meetupInput = document.getElementById("item-meetup");
    const photoInput = document.getElementById("item-photo");
    const cameraInput = document.getElementById("item-camera");

    const previewTitle = document.getElementById("preview-title");
    const previewPrice = document.getElementById("preview-price");
    const previewCondition = document.getElementById("preview-condition");
    const previewDesc = document.getElementById("preview-description");
    const previewMeetup = document.getElementById("preview-meetup");
    const previewImg = document.getElementById("preview-image");

    let uploadedPhotoData = "";

    // Live text updates as you type
    titleInput.addEventListener("input", () => {
        previewTitle.textContent = titleInput.value.trim() || "Your Item Name";
    });

    priceInput.addEventListener("input", () => {
        const val = Number(priceInput.value) || 0;
        previewPrice.textContent = `KSH ${val.toLocaleString()}`;
    });

    conditionInput.addEventListener("change", () => {
        previewCondition.textContent = conditionInput.value;
    });

    descInput.addEventListener("input", () => {
        previewDesc.textContent = descInput.value.trim() || "Your item description will appear here as you type.";
    });

    meetupInput.addEventListener("input", () => {
        previewMeetup.textContent = meetupInput.value.trim() || "Not set yet";
    });

    // Handles both "Take Live Photo" and "Upload Photo" buttons
    function handleImageSelection(event) {
        const file = event.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            uploadedPhotoData = e.target.result;
            previewImg.src = uploadedPhotoData;
            document.getElementById("photo-status").textContent = `Photo selected: ${file.name}`;
            document.getElementById("photo-error").classList.add("d-none");
        };
        reader.readAsDataURL(file);
    }

    photoInput.addEventListener("change", handleImageSelection);
    cameraInput.addEventListener("change", handleImageSelection);

    // Block submission and show required alert if any field is skipped
    sellForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const errorAlert = document.getElementById("form-error-alert");
        const photoError = document.getElementById("photo-error");

        const isFormValid = sellForm.checkValidity();
        const hasPhoto = uploadedPhotoData !== "";

        sellForm.classList.add("was-validated");

        if (!hasPhoto) {
            photoError.classList.remove("d-none");
        }

        if (!isFormValid || !hasPhoto) {
            errorAlert.classList.remove("d-none");
            errorAlert.scrollIntoView({ behavior: "smooth" });
            return; // Stops user from proceeding until all required fields are filled
        }

        errorAlert.classList.add("d-none");

        const selectedCategory = document.getElementById("item-category").value;
        const formattedPrice = `KSH ${Number(priceInput.value).toLocaleString()}`;
        const fullDescription = `${descInput.value.trim()} — Meetup Spot: ${meetupInput.value.trim()}`;

        const newProduct = {
            id: Date.now(),
            title: titleInput.value.trim(),
            category: selectedCategory,
            price: formattedPrice,
            condition: conditionInput.value,
            image: uploadedPhotoData,
            description: fullDescription,
            whatsapp: document.getElementById("item-whatsapp").value.trim()
        };

        const existing = JSON.parse(localStorage.getItem("campusProducts")) || [];
        existing.unshift(newProduct);
        localStorage.setItem("campusProducts", JSON.stringify(existing));

        window.location.href = `category.html?category=${selectedCategory}`;
    });
}

// ==========================================
// GET STARTED: SPLIT FLASHCARD DECK LOGIC
// ==========================================
const guideDecks = {
    buyer: [
        {
            step: "Step 1 of 5",
            title: "Browse Verified Campus Deals",
            desc: "Click 'Marketplace' or pick a category like Electronics, Books, Fashion, or Room. Click 'View Details' on any item to check its price, condition, and campus pickup spot.",
            tip: "Use the filter buttons at the top of the Marketplace to jump straight to what you need.",
            icon: "bi-shop",
            badge: "1. Find Your Item"
        },
        {
            step: "Step 2 of 5",
            title: "Lock Cash in Our M-Pesa Safe (Escrow)",
            desc: "Think of M-Pesa Escrow as a locked digital safe held by Biashara Campus. When you pay via M-Pesa prompt, we hold your money securely—the seller sees that you have paid, but they CANNOT withdraw or touch the cash until you inspect the item.",
            tip: "Never send M-Pesa directly to a stranger's personal number before seeing the item!",
            icon: "bi-shield-lock-fill",
            badge: "2. 100% Protected Payment"
        },
        {
            step: "Step 3 of 5",
            title: "Unlock WhatsApp & Meet on Campus",
            desc: "As soon as your money is safely locked in the Escrow safe, the seller's WhatsApp button unlocks with a ready-made message. Meet in a public campus spot like Gate A, Student Center, or Main Library to inspect the item.",
            tip: "Always test electronics or inspect clothes in person during the day.",
            icon: "bi-whatsapp",
            badge: "3. Meet & Inspect"
        },
        {
            step: "Step 4 of 5",
            title: "Happy With It? Release the Funds",
            desc: "Once you test the item in person and confirm it matches what you ordered, tap 'Confirm & Release Payment'. Biashara Campus immediately unlocks the safe and sends the M-Pesa payout straight to the seller.",
            tip: "Only release the payment when the item is physically in your hands and working.",
            icon: "bi-check-circle-fill",
            badge: "4. Release to Seller"
        },
        {
            step: "Step 5 of 5",
            title: "Not Satisfied? Get a 100% Refund",
            desc: "If the item is faulty, different from the photo, or the seller fails to show up at the meetup spot, do NOT release the funds. Tap 'Cancel & Refund' and Biashara Campus returns 100% of your locked money straight back to your M-Pesa.",
            tip: "Zero risk to you—if the deal doesn't happen, your money comes right back.",
            icon: "bi-arrow-counterclockwise",
            badge: "5. Full Money-Back Guarantee"
        }
    ],

    seller: [
        {
            step: "Step 1 of 3",
            title: "Snap a Clear Photo & List Your Item",
            desc: "Click 'Sell an Item' in the top menu, take a bright photo of what you are selling, and fill in the title, price, and category while watching your listing card preview update live.",
            tip: "Clean, well-lit photos in daylight attract buyers much faster than dark or blurry shots.",
            icon: "bi-camera-fill",
            badge: "1. Post Your Gear"
        },
        {
            step: "Step 2 of 3",
            title: "Set Your Price & Campus Meetup Spot",
            desc: "Choose a fair student price in KSH and type a convenient public pickup location around campus—such as Gate A, Main Library, or Hall 6—so buyers know where to meet you.",
            tip: "Select 'Negotiable' if you are open to quick offers from fellow students.",
            icon: "bi-geo-alt-fill",
            badge: "2. Set Pickup Spot"
        },
        {
            step: "Step 3 of 3",
            title: "Get Serious Buyers & Instant Payout",
            desc: "Your WhatsApp number stays hidden from spammers until a serious buyer locks payment in Escrow. Once they message you, meet on campus, hand over the item, and receive your M-Pesa payout.",
            tip: "Because the buyer's funds are already locked in Escrow, you never waste time with fake buyers.",
            icon: "bi-cash-coin",
            badge: "3. Hand Over & Earn"
        }
    ]
};

let currentRole = "buyer";
let currentCardIndex = 0;

function renderFlashcard() {
    const deck = guideDecks[currentRole];
    const card = deck[currentCardIndex];

    const contentEl = document.getElementById("flashcard-content");
    if (!contentEl) return;

    // Alternate between Ball Bounce (odd steps) and Shutter Horizontal (even steps)
    contentEl.classList.remove("anim-ball-bounce", "anim-shutter-horizontal");
    void contentEl.offsetWidth;
    const animClass = currentCardIndex % 2 === 0 ? "anim-ball-bounce" : "anim-shutter-horizontal";
    contentEl.classList.add(animClass);

    // Update Left Box & Right Text
    document.getElementById("fc-icon").className = `bi ${card.icon} display-3 mb-2`;
    document.getElementById("fc-badge").textContent = card.badge;
    document.getElementById("fc-step-label").textContent = card.step;
    document.getElementById("fc-title").textContent = card.title;
    document.getElementById("fc-desc").textContent = card.desc;
    document.getElementById("fc-tip").textContent = card.tip;

    // Update Dots
    document.getElementById("fc-dots").innerHTML = deck
        .map((_, idx) => `<span class="step-dot ${idx === currentCardIndex ? "active" : ""}"></span>`)
        .join("");

    // Update Back & Next Buttons
    const prevBtn = document.getElementById("fc-prev-btn");
    const nextBtn = document.getElementById("fc-next-btn");
    prevBtn.style.visibility = currentCardIndex === 0 ? "hidden" : "visible";

    if (currentCardIndex === deck.length - 1) {
        nextBtn.innerHTML = currentRole === "buyer"
            ? `Start Shopping <i class="bi bi-rocket-takeoff-fill ms-1"></i>`
            : `Post an Item <i class="bi bi-plus-circle-fill ms-1"></i>`;
    } else {
        nextBtn.innerHTML = `Next <i class="bi bi-arrow-right ms-1"></i>`;
    }
}

function switchGuideRole(role) {
    currentRole = role;
    currentCardIndex = 0;

    document.getElementById("role-buyer-btn").className =
        role === "buyer" ? "btn btn-sm rounded-pill fw-bold btn-dark px-3" : "btn btn-sm rounded-pill fw-bold btn-light px-3";
    document.getElementById("role-seller-btn").className =
        role === "seller" ? "btn btn-sm rounded-pill fw-bold btn-dark px-3" : "btn btn-sm rounded-pill fw-bold btn-light px-3";

    renderFlashcard();
}

function changeFlashcard(direction) {
    const deck = guideDecks[currentRole];
    if (direction === 1 && currentCardIndex === deck.length - 1) {
        window.location.href = currentRole === "buyer" ? "category.html?category=all" : "sell.html";
        return;
    }
    currentCardIndex = Math.max(0, Math.min(deck.length - 1, currentCardIndex + direction));
    renderFlashcard();
}

renderFlashcard();


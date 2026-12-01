var products = [
    { n: "Basecamp Dry Tee", p: 399, c: "Tops", g: "Men", d: "Light quick-dry tee that stays fresh on long hikes.", s: "150 g · Quick-dry · Odor control" },
    { n: "Cirrus Dry Tee", p: 399, c: "Tops", g: "Women", d: "Light quick-dry tee that stays fresh on long hikes.", s: "130 g · Quick-dry · Odor control" },
    { n: "Switchback Long Sleeve", p: 549, c: "Tops", g: "Men", d: "Sun-blocking base layer for exposed ridgelines.", s: "UPF 50+ · 160 g · Thumb loops" },
    { n: "Alpenglow Long Sleeve", p: 549, c: "Tops", g: "Women", d: "Sun-blocking base layer for exposed ridgelines.", s: "UPF 50+ · 145 g · Thumb loops" },
    { n: "Ridgeway Trail Shirt", p: 699, c: "Tops", g: "Men", d: "Ventilated ripstop shirt for hot, buggy climbs.", s: "Insect-shield · Vented back · 210 g" },
    { n: "Moraine Trail Shirt", p: 699, c: "Tops", g: "Women", d: "Ventilated ripstop shirt for hot, buggy climbs.", s: "Insect-shield · Vented back · 190 g" },
    { n: "Granite Sun Hoody", p: 749, c: "Tops", g: "Men", d: "Hooded sun layer that dries in minutes after a river crossing.", s: "UPF 50+ · Hood · 230 g" },
    { n: "Juniper Sun Hoody", p: 749, c: "Tops", g: "Women", d: "Hooded sun layer that dries in minutes after a river crossing.", s: "UPF 50+ · Hood · 210 g" },
    { n: "Summit Puffer Parka", p: 2499, c: "Outerwear", g: "Men", d: "Warm, packable puffer for cold summit nights.", s: "Synthetic fill · Rated -5°C · 780 g" },
    { n: "Aurora Puffer Parka", p: 2499, c: "Outerwear", g: "Women", d: "Warm, packable puffer for cold summit nights.", s: "Synthetic fill · Rated -5°C · 720 g" },
    { n: "Cirque Rain Shell", p: 1799, c: "Outerwear", g: "Men", d: "Waterproof shell for storms above the treeline.", s: "2.5-layer · 10K waterproof · 410 g" },
    { n: "Fjord Rain Shell", p: 1799, c: "Outerwear", g: "Women", d: "Waterproof shell for storms above the treeline.", s: "2.5-layer · 10K waterproof · 380 g" },
    { n: "Kestrel Wind Jacket", p: 899, c: "Outerwear", g: "Men", d: "Featherweight windbreaker that packs into its own pocket.", s: "Windproof · 85 g · Packable" },
    { n: "Sparrow Wind Jacket", p: 899, c: "Outerwear", g: "Women", d: "Featherweight windbreaker that packs into its own pocket.", s: "Windproof · 78 g · Packable" },
    { n: "Ridgeline Fleece", p: 1099, c: "Outerwear", g: "Men", d: "Warm grid fleece for cold mornings at camp.", s: "Grid fleece · Breathable · 340 g" },
    { n: "Tundra Fleece", p: 1099, c: "Outerwear", g: "Women", d: "Warm grid fleece for cold mornings at camp.", s: "Grid fleece · Breathable · 310 g" },
    { n: "Talus Trail Pant", p: 899, c: "Bottoms", g: "Men", d: "Stretch ripstop pant that sheds light rain and scrapes.", s: "DWR finish · 4-way stretch · 380 g" },
    { n: "Willow Trail Pant", p: 899, c: "Bottoms", g: "Women", d: "Stretch ripstop pant that sheds light rain and scrapes.", s: "DWR finish · 4-way stretch · 340 g" },
    { n: "Scree Hiking Short", p: 599, c: "Bottoms", g: "Men", d: "Light, quick-dry shorts for hot valley trails.", s: "Quick-dry · Zip pocket · 190 g" },
    { n: "Fern Hiking Short", p: 599, c: "Bottoms", g: "Women", d: "Light, quick-dry shorts for hot valley trails.", s: "Quick-dry · Zip pocket · 170 g" },
    { n: "Crag Climbing Pant", p: 1199, c: "Bottoms", g: "Men", d: "Tough, flexible pant built for rock and scrambles.", s: "Reinforced knees · Gusseted · 420 g" },
    { n: "Pinnacle Climbing Pant", p: 1199, c: "Bottoms", g: "Women", d: "Tough, flexible pant built for rock and scrambles.", s: "Reinforced knees · Gusseted · 380 g" },
    { n: "Boulder Convertible Pant", p: 999, c: "Bottoms", g: "Men", d: "Zip-off legs turn long pants into shorts at midday.", s: "Zip-off legs · UPF 50+ · 400 g" },
    { n: "Cairn Convertible Pant", p: 999, c: "Bottoms", g: "Women", d: "Zip-off legs turn long pants into shorts at midday.", s: "Zip-off legs · UPF 50+ · 360 g" }
];

var sizes = ["S", "M", "L", "XL"];
var freeShippingOver = 1500;
var shippingFee = 99;
var cart = [];

try {
    cart = JSON.parse(localStorage.getItem("orngCart")) || [];
} catch (error) {
    cart = [];
}

var cartCount = document.getElementById("cart-count");

function peso(number) {
    return "₱" + number.toLocaleString();
}

function saveCart() {
    try {
        localStorage.setItem("orngCart", JSON.stringify(cart));
    } catch (error) { }
}

function getTotals() {
    var subtotal = 0;
    cart.forEach(function (item) {
        subtotal += item.price * item.qty;
    });
    var shipping = (subtotal === 0 || subtotal >= freeShippingOver) ? 0 : shippingFee;
    return { subtotal: subtotal, shipping: shipping, total: subtotal + shipping };
}

function updateBadge() {
    var totalQty = 0;
    cart.forEach(function (item) {
        totalQty += item.qty;
    });
    cartCount.textContent = totalQty;
    cartCount.hidden = totalQty === 0;
}

function initShop() {
    var productGrid = document.getElementById("products");
    var genderButtons = document.querySelectorAll(".gender-btn");
    var categoryButtons = document.querySelectorAll(".cat-btn");
    var filterStatus = document.getElementById("filter-status");
    var cartEmpty = document.getElementById("cart-empty");
    var cartBox = document.getElementById("cart-box");
    var cartItems = document.getElementById("cart-items");
    var checkoutForm = document.getElementById("checkout-form");
    var modal = document.getElementById("order-modal");
    var addedModal = document.getElementById("added-modal");
    var currentGender = "All";
    var currentCategory = "Tops";

    function showProducts() {
        var html = "";
        var count = 0;

        products.forEach(function (p, index) {
            if (p.c !== currentCategory) { return; }
            if (currentGender !== "All" && p.g !== currentGender) { return; }
            count++;

            var sizeHtml = "";
            sizes.forEach(function (s) {
                sizeHtml += '<label><input type="radio" name="size-' + index + '" value="' + s + '"><span>' + s + '</span></label>';
            });

            html += '<article class="card" data-index="' + index + '">' +
                '<div class="card-media"><img src="img' + (index + 1) + '.jpg" alt="' + p.n + '" loading="lazy">' +
                '<span class="tag">' + p.g + '</span></div>' +
                '<div class="card-body">' +
                '<h3>' + p.n + '</h3>' +
                '<p class="price">' + peso(p.p) + '</p>' +
                '<p class="desc">' + p.d + '</p>' +
                '<p class="spec">' + p.s + '</p>' +
                '<fieldset class="size-picker"><legend>Size</legend>' + sizeHtml + '</fieldset>' +
                '<button type="button" class="button add-to-cart">Quick add</button>' +
                '<p class="card-msg" role="status"></p>' +
                '</div></article>';
        });

        productGrid.innerHTML = html;
        var who = currentGender === "All" ? "" : currentGender + "'s ";
        filterStatus.textContent = "Showing " + count + " " + who + currentCategory;
    }

    function setGender(gender) {
        currentGender = gender;
        genderButtons.forEach(function (b) {
            b.setAttribute("aria-pressed", b.dataset.gender === gender ? "true" : "false");
        });
        document.querySelectorAll(".hero-gender").forEach(function (link) {
            link.classList.toggle("active", link.dataset.gender === gender);
        });
        showProducts();
    }

    genderButtons.forEach(function (button) {
        button.addEventListener("click", function () { setGender(button.dataset.gender); });
    });

    categoryButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            currentCategory = button.dataset.category;
            categoryButtons.forEach(function (b) { b.setAttribute("aria-pressed", "false"); });
            button.setAttribute("aria-pressed", "true");
            showProducts();
        });
    });

    document.querySelectorAll(".hero-gender").forEach(function (link) {
        link.addEventListener("click", function () { setGender(link.dataset.gender); });
    });

    productGrid.addEventListener("click", function (event) {
        if (!event.target.classList.contains("add-to-cart")) { return; }

        var card = event.target.closest(".card");
        var product = products[card.dataset.index];
        var message = card.querySelector(".card-msg");
        var chosen = card.querySelector("input:checked");

        if (!chosen) {
            message.textContent = "Please pick a size first.";
            return;
        }

        var size = chosen.value;
        var found = null;
        cart.forEach(function (item) {
            if (item.name === product.n && item.size === size) { found = item; }
        });

        if (found) {
            found.qty++;
        } else {
            cart.push({ name: product.n, price: product.p, size: size, qty: 1 });
        }

        message.textContent = "";
        updateCart();
        openAdded(product, card.dataset.index, size);

        cartCount.classList.remove("bump");
        void cartCount.offsetWidth;
        cartCount.classList.add("bump");
    });

    cartItems.addEventListener("click", function (event) {
        if (event.target.classList.contains("remove-btn")) {
            cart.splice(Number(event.target.dataset.index), 1);
            updateCart();
        }
    });

    function updateCart() {
        saveCart();
        var html = "";

        cart.forEach(function (item, index) {
            html += '<li class="cart-row">' +
                '<span>' + item.name + ' <small>Size ' + item.size + ' · Qty ' + item.qty + '</small></span>' +
                '<span>' + peso(item.price * item.qty) +
                ' <button type="button" class="remove-btn" data-index="' + index + '">Remove</button></span>' +
                '</li>';
        });

        var t = getTotals();
        cartItems.innerHTML = html;
        document.getElementById("cart-subtotal").textContent = peso(t.subtotal);
        document.getElementById("cart-shipping").textContent = t.shipping === 0 ? "Free" : peso(t.shipping);
        document.getElementById("cart-total").textContent = peso(t.total);

        updateBadge();
        cartEmpty.hidden = cart.length > 0;
        cartBox.hidden = cart.length === 0;
    }

    checkoutForm.addEventListener("submit", function (event) {
        event.preventDefault();

        var t = getTotals();
        var name = document.getElementById("name").value;
        var email = document.getElementById("email").value;
        var payment = document.getElementById("payment").value;
        var itemsHtml = "";

        cart.forEach(function (item) {
            itemsHtml += '<li><span>' + item.name + ' (' + item.size + ') x ' + item.qty + '</span><span>' + peso(item.price * item.qty) + '</span></li>';
        });

        document.getElementById("modal-text").textContent = "Thank you, " + name + "! We sent your receipt to " + email + ".";
        document.getElementById("modal-number").textContent = "Order #ORNG-" + Math.floor(100000 + Math.random() * 900000);
        document.getElementById("modal-items").innerHTML = itemsHtml;
        document.getElementById("modal-total").textContent = peso(t.total);
        document.getElementById("modal-delivery").textContent = "Payment: " + payment + " · Estimated delivery: 3 to 5 working days.";

        cart = [];
        updateCart();
        checkoutForm.reset();
        openModal();
    });

    function openModal() {
        modal.hidden = false;
        document.body.classList.add("modal-open");
        document.getElementById("modal-close").focus();
    }

    function closeModal() {
        modal.hidden = true;
        document.body.classList.remove("modal-open");
    }

    document.getElementById("modal-close").addEventListener("click", function () {
        closeModal();
        location.hash = "#shop";
    });
    modal.addEventListener("click", function (event) { if (event.target === modal) { closeModal(); } });

    function openAdded(product, index, size) {
        var itemCount = 0;
        cart.forEach(function (item) { itemCount += item.qty; });

        document.getElementById("added-img").src = "img" + (Number(index) + 1) + ".jpg";
        document.getElementById("added-img").alt = product.n;
        document.getElementById("added-name").textContent = product.n;
        document.getElementById("added-price").textContent = peso(product.p);
        document.getElementById("added-meta").textContent = product.g + " · Size: " + size + " · Qty: 1";
        document.getElementById("added-summary").textContent = itemCount + " item(s) in your cart · Subtotal " + peso(getTotals().subtotal);

        addedModal.hidden = false;
        document.body.classList.add("modal-open");
        document.getElementById("added-checkout").focus();
    }

    function closeAdded() {
        addedModal.hidden = true;
        document.body.classList.remove("modal-open");
    }

    document.getElementById("added-close").addEventListener("click", closeAdded);
    document.getElementById("added-continue").addEventListener("click", closeAdded);
    document.getElementById("added-checkout").addEventListener("click", closeAdded);
    addedModal.addEventListener("click", function (event) { if (event.target === addedModal) { closeAdded(); } });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && !modal.hidden) { closeModal(); }
        if (event.key === "Escape" && !addedModal.hidden) { closeAdded(); }
    });

    var navLinks = document.querySelectorAll("nav a");
    var pageSections = document.querySelectorAll("main section");

    function updateActiveNav() {
        var current = "home";

        pageSections.forEach(function (section) {
            if (window.scrollY >= section.offsetTop - 150) { current = section.dataset.nav || section.id; }
        });

        if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 2) {
            var last = pageSections[pageSections.length - 1];
            current = last.dataset.nav || last.id;
        }

        navLinks.forEach(function (link) {
            link.classList.toggle("active", link.getAttribute("href") === "#" + current);
        });
    }

    window.addEventListener("scroll", updateActiveNav);

    showProducts();
    updateCart();
    updateActiveNav();
}

function initContact() {
    var helpAnswers = {
        order: { title: "Order status", text: "Orders ship within 24 hours. Your order number (ORNG-123456) is on the confirmation popup and your receipt. Send it to us and we will check where your parcel is." },
        size: { title: "Size & fit", text: "Sizes run true from S to XL. Between two sizes? Take the larger one if you layer a fleece or a down jacket underneath." },
        returns: { title: "Returns", text: "Send unworn gear back within 30 days with the tags on, and we will swap it or give you store credit." },
        repair: { title: "Care & repair", text: "Wash shells cold and hang them to dry. Snagged or torn? We patch any ORNG piece for free for 2 years." },
        shipping: { title: "Shipping", text: "Free over ₱1,500, otherwise ₱99. Most parcels arrive in 3 to 5 working days." }
    };

    var helpPills = document.querySelectorAll(".help-pill");
    var helpBox = document.getElementById("help-answer");

    helpPills.forEach(function (pill) {
        pill.addEventListener("click", function () {
            var answer = helpAnswers[pill.dataset.help];
            helpPills.forEach(function (b) { b.setAttribute("aria-pressed", "false"); });
            pill.setAttribute("aria-pressed", "true");
            helpBox.innerHTML = "<strong>" + answer.title + "</strong><p>" + answer.text + "</p>";
        });
    });

    var contactForm = document.getElementById("contact-form");
    var contactSuccess = document.getElementById("contact-success");
    var contactMessage = document.getElementById("contact-message");
    var contactCount = document.getElementById("contact-count");

    contactMessage.addEventListener("input", function () {
        contactCount.textContent = contactMessage.value.length + " / 300";
    });

    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        var email = document.getElementById("c-email").value;
        var topic = contactForm.querySelector("input[name=topic]:checked").value;
        var text = "Thanks! We got your " + topic.toLowerCase() + " message and will reply to " + email + " within one working day.";
        if (document.getElementById("c-news").checked) {
            text += " You are also signed up for trail updates.";
        }

        document.getElementById("contact-success-text").textContent = text;
        contactForm.hidden = true;
        contactSuccess.hidden = false;
        contactForm.reset();
        contactCount.textContent = "0 / 300";
    });

    document.getElementById("contact-again").addEventListener("click", function () {
        contactSuccess.hidden = true;
        contactForm.hidden = false;
    });
}

if (document.getElementById("products")) {
    initShop();
}

if (document.getElementById("contact-form")) {
    initContact();
}

updateBadge();
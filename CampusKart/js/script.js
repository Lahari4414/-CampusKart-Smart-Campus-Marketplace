// ======================================================
// CAMPUSKART JAVASCRIPT
// PHASE 1 - PART 1
// COMMON WEBSITE FUNCTIONS
// ======================================================


console.log("CampusKart JavaScript Loaded");


// ======================================================
// 1. BACK TO TOP BUTTON
// ======================================================

const topButton = document.getElementById("topBtn");

if (topButton) {

    // Hide button initially
    topButton.style.display = "none";


    window.addEventListener("scroll", function () {

        if (window.scrollY > 300) {

            topButton.style.display = "flex";

        } else {

            topButton.style.display = "none";

        }

    });


    topButton.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


// ======================================================
// 2. NAVBAR SCROLL EFFECT
// ======================================================

const mainNavbar = document.querySelector(".navbar");

if (mainNavbar) {

    window.addEventListener("scroll", function () {

        if (window.scrollY > 50) {

            mainNavbar.classList.add("navbar-scrolled");

        } else {

            mainNavbar.classList.remove("navbar-scrolled");

        }

    });

}


// ======================================================
// 3. ACTIVE NAVBAR LINK
// ======================================================

const currentPage =
    window.location.pathname.split("/").pop();


const navigationLinks =
    document.querySelectorAll(".navbar .nav-link");


navigationLinks.forEach(function (link) {

    const linkPage = link.getAttribute("href");


    if (
        linkPage &&
        linkPage !== "#" &&
        linkPage === currentPage
    ) {

        link.classList.add("active");

    }

});


// ======================================================
// 4. PAGE LOAD
// ======================================================

window.addEventListener("load", function () {

    document.body.classList.add("page-loaded");

});
// ======================================================
// CAMPUSKART CART SYSTEM
// ======================================================


// ======================================================
// GET CART FROM LOCAL STORAGE
// ======================================================

function getCart() {

    const savedCart =
        localStorage.getItem("campusKartCart");

    if (!savedCart) {

        return [];

    }

    return JSON.parse(savedCart);

}


// ======================================================
// SAVE CART TO LOCAL STORAGE
// ======================================================

function saveCart(cart) {

    localStorage.setItem(
        "campusKartCart",
        JSON.stringify(cart)
    );

}


// ======================================================
// SHOW POPUP
// ======================================================

function showCartPopup(productName) {

    const oldPopup =
        document.querySelector(".cart-popup");

    if (oldPopup) {

        oldPopup.remove();

    }


    const popup =
        document.createElement("div");

    popup.className = "cart-popup";


    popup.innerHTML = `

        <i class="fas fa-check-circle"></i>

        <span>
            ${productName} added to cart
        </span>

    `;


    document.body.appendChild(popup);


    setTimeout(function() {

        popup.classList.add("show");

    }, 50);


    setTimeout(function() {

        popup.classList.remove("show");

    }, 2000);


    setTimeout(function() {

        popup.remove();

    }, 2500);

}


// ======================================================
// ADD TO CART
// ======================================================

function addToCart(product) {

    let cart = getCart();


    const existingProduct =
        cart.find(function(item) {

            return String(item.id) ===
                String(product.id);

        });


    if (existingProduct) {

        existingProduct.quantity++;

    }

    else {

        cart.push({

            id: product.id,

            name: product.name,

            price: Number(product.price),

            image: product.image,

            quantity: 1

        });

    }


    saveCart(cart);

    updateCartCount();

    showCartPopup(product.name);

}


// ======================================================
// ADD CART BUTTONS
// ======================================================

function setupAddCartButtons() {

    const buttons =
        document.querySelectorAll(".add-cart");


    console.log(
        "Add to Cart buttons:",
        buttons.length
    );


    buttons.forEach(function(button) {


        button.addEventListener(
            "click",
            function(event) {

                event.preventDefault();


                const product = {

                    id: button.dataset.id,

                    name: button.dataset.name,

                    price: button.dataset.price,

                    image: button.dataset.image

                };


                addToCart(product);

            }
        );

    });

}


// ======================================================
// CART COUNT
// ======================================================

function updateCartCount() {

    const cartCount =
        document.getElementById("cartCount");


    if (!cartCount) {

        return;

    }


    const cart = getCart();


    let count = 0;


    cart.forEach(function(item) {

        count += Number(item.quantity);

    });


    cartCount.textContent = count;

}


// ======================================================
// DISPLAY CART
// ======================================================

function displayCart() {

    const cartItems =
        document.getElementById("cartItems");


    // This means we are not on cart.html

    if (!cartItems) {

        return;

    }


    const cart = getCart();


    cartItems.innerHTML = "";


    // Empty cart

    if (cart.length === 0) {

        cartItems.innerHTML = `

            <tr>

                <td
                    colspan="5"
                    class="text-center py-5">

                    <i
                        class="fas fa-shopping-cart text-danger"
                        style="font-size:50px;">
                    </i>

                    <h4 class="mt-3">

                        Your Cart is Empty

                    </h4>

                    <a
                        href="products.html"
                        class="btn btn-danger mt-3">

                        Continue Shopping

                    </a>

                </td>

            </tr>

        `;


        calculateCartSummary();

        return;

    }


    cart.forEach(function(product) {


        const total =
            product.price *
            product.quantity;


        const row =
            document.createElement("tr");


        row.innerHTML = `

            <td>

                <div
                    class="d-flex align-items-center">

                    <img
                        src="${product.image}"
                        class="cart-img me-3"
                        alt="${product.name}">


                    <div>

                        <h5 class="mb-1">

                            ${product.name}

                        </h5>

                        <small class="text-secondary">

                            Campus Product

                        </small>

                    </div>

                </div>

            </td>


            <td>

                ₹${product.price.toLocaleString("en-IN")}

            </td>


            <td>

                <div class="quantity-box">


                    <button
                        type="button"
                        class="btn btn-sm btn-outline-light decrease"
                        data-id="${product.id}">

                        −

                    </button>


                    <input
                        type="text"
                        value="${product.quantity}"
                        readonly>


                    <button
                        type="button"
                        class="btn btn-sm btn-outline-light increase"
                        data-id="${product.id}">

                        +

                    </button>


                </div>

            </td>


            <td>

                ₹${total.toLocaleString("en-IN")}

            </td>


            <td>

                <button
                    type="button"
                    class="btn btn-danger remove-item"
                    data-id="${product.id}">

                    <i class="fas fa-trash"></i>

                    Remove

                </button>

            </td>

        `;


        cartItems.appendChild(row);

    });


    calculateCartSummary();

}


// ======================================================
// INCREASE / DECREASE / REMOVE
// ======================================================

document.addEventListener(
    "click",
    function(event) {


        // ============================
        // INCREASE
        // ============================

        const increaseButton =
            event.target.closest(".increase");


        if (increaseButton) {


            const id =
                increaseButton.dataset.id;


            let cart = getCart();


            const product =
                cart.find(function(item) {

                    return String(item.id) ===
                        String(id);

                });


            if (product) {

                product.quantity++;

                saveCart(cart);

                displayCart();

                updateCartCount();

            }

        }



        // ============================
        // DECREASE
        // ============================

        const decreaseButton =
            event.target.closest(".decrease");


        if (decreaseButton) {


            const id =
                decreaseButton.dataset.id;


            let cart = getCart();


            const product =
                cart.find(function(item) {

                    return String(item.id) ===
                        String(id);

                });


            if (product) {


                if (product.quantity > 1) {

                    product.quantity--;

                }

                else {

                    cart =
                        cart.filter(function(item) {

                            return String(item.id) !==
                                String(id);

                        });

                }


                saveCart(cart);

                displayCart();

                updateCartCount();

            }

        }



        // ============================
        // REMOVE
        // ============================

        const removeButton =
            event.target.closest(".remove-item");


        if (removeButton) {


            const id =
                removeButton.dataset.id;


            let cart = getCart();


            cart =
                cart.filter(function(item) {

                    return String(item.id) !==
                        String(id);

                });


            saveCart(cart);

            displayCart();

            updateCartCount();

        }

    }
);


// ======================================================
// CART SUMMARY
// ======================================================

function calculateCartSummary() {


    const cart = getCart();


    let subtotal = 0;


    cart.forEach(function(product) {

        subtotal +=
            product.price *
            product.quantity;

    });


    // Discount

    let discount = 0;


    if (subtotal >= 30000) {

        discount = 500;

    }


    const taxableAmount =
        subtotal - discount;


    const gst =
        taxableAmount * 0.18;


    const grandTotal =
        taxableAmount + gst;



    // SUBTOTAL

    const subtotalElement =
        document.getElementById("cartSubtotal");


    if (subtotalElement) {

        subtotalElement.textContent =
            "₹" +
            subtotal.toLocaleString("en-IN");

    }



    // DISCOUNT

    const discountElement =
        document.getElementById("cartDiscount");


    if (discountElement) {

        discountElement.textContent =
            "- ₹" +
            discount.toLocaleString("en-IN");

    }



    // GST

    const gstElement =
        document.getElementById("cartGST");


    if (gstElement) {

        gstElement.textContent =
            "₹" +
            gst.toLocaleString("en-IN");

    }



    // GRAND TOTAL

    const grandTotalElement =
        document.getElementById("cartGrandTotal");


    if (grandTotalElement) {

        grandTotalElement.textContent =
            "₹" +
            grandTotal.toLocaleString("en-IN");

    }

}


// ======================================================
// START
// ======================================================

document.addEventListener(
    "DOMContentLoaded",
    function() {

        setupAddCartButtons();

        updateCartCount();

        displayCart();

    }
);

// ==========================================
// WISHLIST FUNCTIONALITY
// ==========================================

let wishlist = JSON.parse(localStorage.getItem("campusKartWishlist")) || [];


// Add product to wishlist
document.querySelectorAll(".add-wishlist").forEach(function(button) {

    button.addEventListener("click", function() {

        let product = {
            id: this.dataset.id,
            name: this.dataset.name,
            price: Number(this.dataset.price),
            image: this.dataset.image
        };


        // Check whether product already exists
        let alreadyExists = wishlist.some(function(item) {

            return item.id === product.id;

        });


        if (alreadyExists) {

            showWishlistMessage("Already in Wishlist ❤️");

            return;

        }


        // Add product
        wishlist.push(product);


        // Save wishlist
        localStorage.setItem(
            "campusKartWishlist",
            JSON.stringify(wishlist)
        );


        // Update count
        updateWishlistCount();


        // Popup
        showWishlistMessage("Added to Wishlist ❤️");

    });

});


// ==========================================
// WISHLIST COUNT
// ==========================================

function updateWishlistCount() {

    let wishlistCount = document.getElementById("wishlistCount");

    if (wishlistCount) {

        wishlistCount.textContent = wishlist.length;

    }

}


// ==========================================
// WISHLIST POPUP
// ==========================================

function showWishlistMessage(message) {

    let popup = document.createElement("div");

    popup.innerHTML = `
        <i class="fas fa-heart"></i>
        ${message}
    `;


    popup.style.position = "fixed";
    popup.style.top = "100px";
    popup.style.right = "25px";
    popup.style.background = "#dc3545";
    popup.style.color = "white";
    popup.style.padding = "15px 25px";
    popup.style.borderRadius = "8px";
    popup.style.zIndex = "9999";
    popup.style.fontWeight = "500";
    popup.style.boxShadow = "0 5px 20px rgba(0,0,0,0.3)";


    document.body.appendChild(popup);


    setTimeout(function() {

        popup.remove();

    }, 2000);

}


// Load wishlist count when page opens
updateWishlistCount();
// =====================================================
// WISHLIST FUNCTIONALITY
// =====================================================

document.addEventListener("DOMContentLoaded", function () {

    let wishlist = JSON.parse(localStorage.getItem("campusKartWishlist")) || [];

    const wishlistButtons = document.querySelectorAll(".wishlist-btn");


    // ==========================================
    // ADD / REMOVE FROM WISHLIST
    // ==========================================

    wishlistButtons.forEach(function (button) {

        const productId = button.dataset.id;

        updateWishlistButton(button, wishlist);


        button.addEventListener("click", function () {

            const product = {
                id: button.dataset.id,
                name: button.dataset.name,
                price: Number(button.dataset.price),
                image: button.dataset.image
            };


            const existingProduct = wishlist.find(
                item => item.id === product.id
            );


            // ======================================
            // REMOVE FROM WISHLIST
            // ======================================

            if (existingProduct) {

                wishlist = wishlist.filter(
                    item => item.id !== product.id
                );

                showMessage("Removed from Wishlist");

            }


            // ======================================
            // ADD TO WISHLIST
            // ======================================

            else {

                wishlist.push(product);

                showMessage("Added to Wishlist ❤️");

            }


            // Save wishlist

            localStorage.setItem(
                "campusKartWishlist",
                JSON.stringify(wishlist)
            );


            updateWishlistButton(button, wishlist);

        });

    });


    // ==========================================
    // UPDATE HEART BUTTON
    // ==========================================

    function updateWishlistButton(button, wishlist) {

        const productId = button.dataset.id;

        const icon = button.querySelector("i");

        const exists = wishlist.some(
            item => item.id === productId
        );


        if (exists) {

            icon.classList.remove("far");

            icon.classList.add("fas");

            button.classList.remove("btn-outline-danger");

            button.classList.add("btn-danger");

            button.innerHTML =
                '<i class="fas fa-heart"></i> Wishlisted';

        }

        else {

            button.classList.remove("btn-danger");

            button.classList.add("btn-outline-danger");

            button.innerHTML =
                '<i class="far fa-heart"></i> Wishlist';

        }

    }

});
// =====================================================
// WISHLIST PAGE
// =====================================================

document.addEventListener("DOMContentLoaded", function () {

    const wishlistContainer =
        document.getElementById("wishlistContainer");

    const emptyWishlist =
        document.getElementById("emptyWishlist");

    // This code should run only on wishlist.html
    if (!wishlistContainer) {
        return;
    }

    let wishlist = JSON.parse(
        localStorage.getItem("campusKartWishlist")
    ) || [];


    // =================================================
    // DISPLAY WISHLIST
    // =================================================

    function displayWishlist() {

        wishlistContainer.innerHTML = "";

        if (wishlist.length === 0) {

            if (emptyWishlist) {
                emptyWishlist.style.display = "block";
            }

            return;
        }

        if (emptyWishlist) {
            emptyWishlist.style.display = "none";
        }


        wishlist.forEach(function (product) {

            const col = document.createElement("div");

            col.className = "col-lg-4 col-md-6";


            col.innerHTML = `

                <div class="card product-card h-100">

                    <img
                        src="${product.image}"
                        class="card-img-top"
                        alt="${product.name}">

                    <div class="card-body text-center">

                        <h5 class="card-title">
                            ${product.name}
                        </h5>

                        <h4 class="price">
                            ₹${Number(product.price).toLocaleString("en-IN")}
                        </h4>

                        <div class="d-grid gap-2 mt-3">

                            <button
                                type="button"
                                class="btn btn-danger remove-wishlist"
                                data-id="${product.id}">

                                <i class="fas fa-trash"></i>
                                Remove

                            </button>


                            <button
                                type="button"
                                class="btn btn-outline-light move-to-cart"
                                data-id="${product.id}">

                                <i class="fas fa-shopping-cart"></i>
                                Add To Cart

                            </button>


                            <a
                                href="product-details.html"
                                class="btn btn-outline-danger">

                                View Details

                            </a>

                        </div>

                    </div>

                </div>

            `;

            wishlistContainer.appendChild(col);

        });


        attachRemoveButtons();

        attachCartButtons();

    }


    // =================================================
    // REMOVE WISHLIST PRODUCT
    // =================================================

    function attachRemoveButtons() {

        const removeButtons =
            document.querySelectorAll(".remove-wishlist");


        removeButtons.forEach(function (button) {

            button.addEventListener("click", function () {

                const id =
                    String(button.getAttribute("data-id"));


                console.log("Removing product:", id);


                // Remove product

                wishlist = wishlist.filter(function (product) {

                    return String(product.id) !== id;

                });


                // Save updated wishlist

                localStorage.setItem(
                    "campusKartWishlist",
                    JSON.stringify(wishlist)
                );


                // Show popup

                if (typeof showMessage === "function") {

                    showMessage("Removed from Wishlist");

                }


                // Refresh page content

                displayWishlist();

            });

        });

    }


    // =================================================
    // ADD WISHLIST PRODUCT TO CART
    // =================================================

    function attachCartButtons() {

        const cartButtons =
            document.querySelectorAll(".move-to-cart");


        cartButtons.forEach(function (button) {

            button.addEventListener("click", function () {

                const id =
                    String(button.getAttribute("data-id"));


                const product =
                    wishlist.find(function (item) {

                        return String(item.id) === id;

                    });


                if (!product) {
                    return;
                }


                let cart = JSON.parse(
                    localStorage.getItem("campusKartCart")
                ) || [];


                const existingProduct =
                    cart.find(function (item) {

                        return String(item.id) === id;

                    });


                if (existingProduct) {

                    existingProduct.quantity =
                        Number(existingProduct.quantity || 1) + 1;

                }

                else {

                    cart.push({

                        id: product.id,

                        name: product.name,

                        price: Number(product.price),

                        image: product.image,

                        quantity: 1

                    });

                }


                localStorage.setItem(
                    "campusKartCart",
                    JSON.stringify(cart)
                );


                if (typeof showMessage === "function") {

                    showMessage("Added to Cart 🛒");

                }

            });

        });

    }


    // =================================================
    // INITIAL LOAD
    // =================================================

    displayWishlist();

});
// =====================================================
// PHASE 4 - PART 2
// CHECKOUT PAGE
// =====================================================

document.addEventListener("DOMContentLoaded", function () {

    // Check whether we are on checkout page
    const checkoutProducts =
        document.getElementById("checkoutProducts");

    if (!checkoutProducts) {
        return;
    }


    // =================================================
    // GET CART
    // =================================================

    let cart = JSON.parse(
        localStorage.getItem("campusKartCart")
    ) || [];


    // =================================================
    // CHECK EMPTY CART
    // =================================================

    if (cart.length === 0) {

        checkoutProducts.innerHTML = `

            <div class="text-center py-4">

                <i
                    class="fas fa-shopping-cart fa-3x text-danger mb-3">
                </i>

                <h5>
                    Your cart is empty
                </h5>

                <p class="text-secondary">
                    Add some products before checkout.
                </p>

                <a
                    href="products.html"
                    class="btn btn-danger">

                    Continue Shopping

                </a>

            </div>

        `;

        return;
    }


    // =================================================
    // DISPLAY CART PRODUCTS
    // =================================================

    let subtotal = 0;


    checkoutProducts.innerHTML = "";


    cart.forEach(function (product) {

        const quantity =
            Number(product.quantity) || 1;

        const price =
            Number(product.price) || 0;

        const itemTotal =
            price * quantity;


        subtotal += itemTotal;


        const productHTML = `

            <div
                class="d-flex align-items-center mb-3">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                    style="
                        width:70px;
                        height:70px;
                        object-fit:cover;
                        border-radius:8px;
                        margin-right:15px;
                    ">


                <div class="flex-grow-1">

                    <h6 class="mb-1">

                        ${product.name}

                    </h6>

                    <small class="text-secondary">

                        ₹${price.toLocaleString("en-IN")}
                        × ${quantity}

                    </small>

                </div>


                <strong>

                    ₹${itemTotal.toLocaleString("en-IN")}

                </strong>

            </div>

        `;


        checkoutProducts.innerHTML += productHTML;

    });


    // =================================================
    // DISCOUNT
    // =================================================

    // Same discount logic used in your cart
    let discount = 0;


    if (subtotal >= 30000) {

        discount = 500;

    }


    // =================================================
    // GST
    // =================================================

    const taxableAmount =
        subtotal - discount;


    const gst =
        taxableAmount * 0.18;


    // =================================================
    // GRAND TOTAL
    // =================================================

    const grandTotal =
        taxableAmount + gst;


    // =================================================
    // DISPLAY TOTALS
    // =================================================

    document.getElementById(
        "checkoutSubtotal"
    ).textContent =
        "₹" + subtotal.toLocaleString("en-IN");


    document.getElementById(
        "checkoutDiscount"
    ).textContent =
        "- ₹" + discount.toLocaleString("en-IN");


    document.getElementById(
        "checkoutGST"
    ).textContent =
        "₹" + Math.round(gst).toLocaleString("en-IN");


    document.getElementById(
        "checkoutGrandTotal"
    ).textContent =
        "₹" + Math.round(grandTotal).toLocaleString("en-IN");

});
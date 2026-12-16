// 1. Automatically update footer year

document.getElementById("year").textContent =
    new Date().getFullYear();


// 2. Create an empty shopping cart

let cart = [];


// 3. Get HTML elements

const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");

const addButtons = document.querySelectorAll(".add-to-cart");

const toastElement = document.getElementById("cartToast");
const toastMessage = document.getElementById("toastMessage");

const toast = bootstrap.Toast.getOrCreateInstance(
    toastElement,
    { delay: 3000 }
);


// 4. Display toast notification

function showToast(message) {

    toastMessage.textContent = message;

    toast.show();

}


// 5. Add products to shopping cart

addButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const name = button.dataset.name;

        const price = Number(button.dataset.price);

        // Check whether product already exists

        const existingProduct = cart.find(function (item) {

            return item.name === name;

        });

        if (existingProduct) {

            existingProduct.quantity++;

        } else {

            cart.push({

                name: name,
                price: price,
                quantity: 1

            });

        }

        updateCart();

        showToast(name + " added to your cart!");

    });

});


// 6. Update shopping cart

function updateCart() {

    let total = 0;

    let quantity = 0;

    cartItems.innerHTML = "";

    // Display empty cart message

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <li class="list-group-item text-center text-muted">
                Your cart is empty.
            </li>
        `;

    }


    // Display all products

    cart.forEach(function (item, index) {

        const subtotal = item.price * item.quantity;

        total += subtotal;

        quantity += item.quantity;


        const listItem = document.createElement("li");

        listItem.className =
            "list-group-item d-flex justify-content-between align-items-center";


        listItem.innerHTML = `

            <div>

                <strong>${item.name}</strong>

                <br>

                <small>
                    RM ${item.price.toFixed(2)}
                    × ${item.quantity}
                </small>

            </div>

            <div class="text-end">

                <strong>
                    RM ${subtotal.toFixed(2)}
                </strong>

                <br>

                <button
                    type="button"
                    class="btn btn-sm btn-outline-danger mt-2 remove-item"
                    data-index="${index}">

                    Remove

                </button>

            </div>

        `;

        cartItems.appendChild(listItem);

    });


    // Update navbar cart counter

    cartCount.textContent = quantity;


    // Update total price

    cartTotal.textContent = "RM " + total.toFixed(2);

}


// 7. Remove products from cart

cartItems.addEventListener("click", function (event) {

    if (event.target.classList.contains("remove-item")) {

        const index = Number(event.target.dataset.index);

        const removedProduct = cart[index].name;

        cart[index].quantity--;

        if (cart[index].quantity === 0) {

            cart.splice(index, 1);

        }

        updateCart();

        showToast(removedProduct + " removed from cart.");

    }

});


// 8. Clear shopping cart

document.getElementById("clearCart")
    .addEventListener("click", function () {

        if (cart.length === 0) {

            showToast("Your cart is already empty.");

            return;

        }

        cart = [];

        updateCart();

        showToast("Shopping cart cleared.");

    });


// 9. Demo checkout button

document.getElementById("checkoutBtn")
    .addEventListener("click", function () {

        if (cart.length === 0) {

            showToast("Your cart is empty.");

            return;

        }

        cart = [];

        updateCart();

        const modalElement =
            document.getElementById("cartModal");

        const modal =
            bootstrap.Modal.getOrCreateInstance(modalElement);

        modal.hide();

        showToast("Demo checkout completed. Thank you!");

    });


// 10. Contact form validation

const contactForm =
    document.getElementById("contactForm");

const contactSuccess =
    document.getElementById("contactSuccess");


contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    event.stopPropagation();


    if (!contactForm.checkValidity()) {

        contactForm.classList.add("was-validated");

        contactSuccess.classList.add("d-none");

    } else {

        contactSuccess.classList.remove("d-none");

        contactForm.reset();

        contactForm.classList.remove("was-validated");

    }

});


// 11. Update active navigation link

const navLinks =
    document.querySelectorAll(".navbar .nav-link");

const menu =
    document.getElementById("menu");


navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.forEach(function (item) {

            item.classList.remove("active");

        });

        link.classList.add("active");


        // Close mobile navigation after clicking a link

        if (menu.classList.contains("show")) {

            bootstrap.Collapse.getOrCreateInstance(menu).hide();

        }

    });

});


// 12. Initialize shopping cart

updateCart();
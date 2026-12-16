// Automatically update footer year
document.getElementById("year").textContent =
    new Date().getFullYear();


// Booking form validation
const form = document.getElementById("bookingForm");
const successAlert = document.getElementById("successAlert");

form.addEventListener("submit", function (event) {

    event.preventDefault();
    event.stopPropagation();

    if (!form.checkValidity()) {

        form.classList.add("was-validated");
        successAlert.classList.add("d-none");

    } else {

        successAlert.classList.remove("d-none");

        form.reset();
        form.classList.remove("was-validated");

        successAlert.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    }
});


// Automatically select room when Book is clicked
const bookButtons = document.querySelectorAll(".book-btn");

bookButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const room = button.dataset.room;

        document.getElementById("roomType").value = room;

        document.getElementById("contact").scrollIntoView({
            behavior: "smooth"
        });

    });

});


// Close mobile navigation after clicking a link
const navLinks = document.querySelectorAll(".navbar .nav-link");
const navbarMenu = document.getElementById("navbarMenu");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.forEach(function (item) {
            item.classList.remove("active");
        });

        link.classList.add("active");

        if (navbarMenu.classList.contains("show")) {

            bootstrap.Collapse.getOrCreateInstance(
                navbarMenu
            ).hide();

        }

    });

});


// Close offer modal when Book Now is clicked
document.getElementById("claimOffer")
    .addEventListener("click", function () {

        const modal = document.getElementById("offerModal");

        bootstrap.Modal.getOrCreateInstance(modal).hide();

    });


// Prevent selecting past check-in dates
const today = new Date();

const localDate =
    today.getFullYear() + "-" +
    String(today.getMonth() + 1).padStart(2, "0") + "-" +
    String(today.getDate()).padStart(2, "0");

document.getElementById("checkIn").min = localDate;
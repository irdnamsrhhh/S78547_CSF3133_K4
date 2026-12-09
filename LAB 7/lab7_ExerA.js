
/* slideshow */

// Declare slide index
let slideIndex = 0;

// Function to display slideshow
function showSlides() {

    // Get all elements with class name "slide"
    let slides = document.getElementsByClassName("slide");

    // Hide all slides
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    // Move to the next slide
    slideIndex++;

    // Return to the first slide
    if (slideIndex > slides.length) {
        slideIndex = 1;
    }

    // Display current slide
    if (slides.length > 0) {
        slides[slideIndex - 1].style.display = "block";
    }

    // Repeat slideshow every 3 seconds
    setTimeout(showSlides, 3000);
}

// Start slideshow
showSlides();


/* Registration Progress Bar */

// Declare progress variable
let progress = 0;

// Get HTML elements
const joinButton = document.getElementById("join");
const resetButton = document.getElementById("reset");
const progressBar = document.getElementById("bar");
const progressText = document.getElementById("progress-text");
const progressTrack = document.getElementById("progress-track");
const registrationMessage = document.getElementById("registration-message");

// Function to update progress bar
function updateProgress() {

    // Update progress bar width
    progressBar.style.width = progress + "%";

    // Display percentage
    progressText.textContent = progress + "% registered";

    // Update progress accessibility value
    progressTrack.setAttribute("aria-valuenow", progress);

    // Check if registration is full
    if (progress >= 100) {

        progress = 100;

        progressBar.style.width = "100%";
        progressText.textContent = "100% registered";

        registrationMessage.textContent = "Registration full!";

        // Disable Join button
        joinButton.disabled = true;

    } else {

        registrationMessage.textContent = "";
        joinButton.disabled = false;
    }
}

// Join button click event
joinButton.addEventListener("click", function () {

    // Increase progress by 10%
    if (progress < 100) {
        progress += 10;
        updateProgress();
    }

});


// Reset button click event
resetButton.addEventListener("click", function () {

    // Reset progress to zero
    progress = 0;

    // Update progress bar
    updateProgress();

});


/* FAQ Section */

// Select all FAQ buttons
const faqButtons = document.querySelectorAll(".collapsible");

// Add click event to each FAQ button
faqButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        // Get the answer panel immediately after the button
        const panel = button.nextElementSibling;

        // Open or close the answer independently
        const isOpen = panel.classList.toggle("open");

        // Update button accessibility attribute
        button.setAttribute("aria-expanded", isOpen);

    });

});


// =====================================
// PART 1: GET FORM ELEMENTS
// =====================================

// Select the membership form
const form = document.getElementById("membership-form");

// Select all required form fields
const fields = form.querySelectorAll("[required]");

// Select progress bar elements
const progressBar = document.getElementById("progress-bar");
const progressText = document.getElementById("progress-text");

// Select success message
const successMessage = document.getElementById("success-message");


// =====================================
// PART 2: UPDATE PROGRESS BAR
// =====================================

function updateProgress() {

    // Count completed fields
    let completedFields = 0;

    fields.forEach(function(field) {

        if (field.value.trim() !== "") {
            completedFields++;
        }

    });

    // Calculate percentage (25% for each field)
    let percentage = completedFields * 25;

    // Update progress bar width
    progressBar.style.width = percentage + "%";

    // Display percentage as text
    progressText.textContent = percentage + "% Completed";

    // Display message when all fields are completed
    if (percentage === 100) {
        successMessage.textContent = "Ready to submit!";
    } else {
        successMessage.textContent = "";
    }

}


// =====================================
// PART 3: MONITOR FORM INPUT
// =====================================

// Add event listener to every form field
fields.forEach(function(field) {

    field.addEventListener("input", updateProgress);

    field.addEventListener("change", updateProgress);

});


// =====================================
// PART 4: FORM SUBMISSION
// =====================================

form.addEventListener("submit", function(event) {

    // Prevent page from refreshing
    event.preventDefault();

    // Check if all fields are completed
    if (form.checkValidity()) {

        alert("Ready to submit! Thank you for joining KampusFit Club.");

        // Reset the form
        form.reset();

        // Reset progress bar
        updateProgress();

    } else {

        alert("Please complete all required fields.");

    }

});

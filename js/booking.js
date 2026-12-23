
const bookingForm = document.getElementById("bookingForm");

const customerName = document.getElementById("customerName");
const customerEmail = document.getElementById("customerEmail");
const serviceSelect = document.getElementById("serviceSelect");

const durationField = document.getElementById("duration");
const priceField = document.getElementById("price");
const slotField = document.getElementById("availableSlot");

const bookingMessage = document.getElementById("bookingMessage");

const bookingModal = document.getElementById("bookingModal");
const closeBookingModal = document.getElementById("closeBookingModal");
console.log("Booking modal:", bookingModal);
console.log("Close button:", closeBookingModal);
let services = [];

// =========================================
// LOAD SERVICE DATA
// =========================================

async function loadServices() {
    try {
        const response = await fetch("data/services.json");

        if (!response.ok) {
            throw new Error("Unable to load service data.");
        }

        services = await response.json();

        if (!Array.isArray(services)) {
            throw new Error("Invalid service data format.");
        }

        services.forEach(service => {
            const option = document.createElement("option");

            option.value = service.service_id;
            option.textContent =
                `${service.name} (${service.service_id})`;

            serviceSelect.appendChild(option);
        });

        // Automatically select service from Services page
        const urlParams = new URLSearchParams(window.location.search);
        const requestedServiceId = urlParams.get("service_id");

        if (requestedServiceId) {
            const matchingService = services.find(
                service => service.service_id === requestedServiceId
            );

            if (matchingService) {
                serviceSelect.value = requestedServiceId;
                serviceSelect.dispatchEvent(new Event("change"));
            }
        }

    } catch (error) {
        bookingMessage.textContent =
            "Unable to load services. Please refresh the page or try again.";

        console.error(error);
    }
}

// =========================================
// DISPLAY SELECTED SERVICE DETAILS
// =========================================

serviceSelect.addEventListener("change", function () {

    const selectedService = services.find(
        service => service.service_id === this.value
    );

    if (selectedService) {
        durationField.value = selectedService.duration_min;
        priceField.value = "₹" + selectedService.price;
        slotField.value = selectedService.available_slot;
    } else {
        durationField.value = "";
        priceField.value = "";
        slotField.value = "";
    }
});

// =========================================
// VALIDATION ERROR FUNCTIONS
// =========================================

function showError(elementId, message) {
    document.getElementById(elementId).textContent = message;
}

function clearErrors() {
    document.querySelectorAll(".error-message").forEach(error => {
        error.textContent = "";
    });

    bookingMessage.textContent = "";
    bookingMessage.classList.remove("success-message");
}

// =========================================
// DISPLAY BOOKING CONFIRMATION POPUP
// =========================================

function showBookingSummary(name, email, service) {

    document.getElementById("summaryName").textContent = name;

    document.getElementById("summaryEmail").textContent = email;

    document.getElementById("summaryService").textContent =
        service.name;

    document.getElementById("summaryId").textContent =
        service.service_id;

    document.getElementById("summaryDuration").textContent =
        service.duration_min + " minutes";

    document.getElementById("summaryPrice").textContent =
        "₹" + service.price;

    document.getElementById("summarySlot").textContent =
        service.available_slot;

    // Open confirmation popup
    bookingModal.hidden = false;

    closeBookingModal.focus();
}

// =========================================
// BOOKING FORM VALIDATION
// =========================================

bookingForm.addEventListener("submit", function (event) {

    event.preventDefault();

    clearErrors();

    let isValid = true;

    const name = customerName.value.trim();
    const email = customerEmail.value.trim();

    // Name validation
    if (name === "") {

        showError("nameError", "Please enter your name.");
        isValid = false;

    } else if (name.length < 2) {

        showError(
            "nameError",
            "Name must contain at least 2 characters."
        );

        isValid = false;
    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {

        showError("emailError", "Please enter your email address.");
        isValid = false;

    } else if (!emailPattern.test(email)) {

        showError(
            "emailError",
            "Please enter a valid email address."
        );

        isValid = false;
    }

    // Service validation
    const selectedService = services.find(
        service => service.service_id === serviceSelect.value
    );

    if (!selectedService) {

        showError(
            "serviceError",
            "Please select a valid service."
        );

        isValid = false;
    }

    // Validate service data
    if (selectedService) {

        if (
            typeof selectedService.price !== "number" ||
            !Number.isFinite(selectedService.price) ||
            selectedService.price < 0 ||

            typeof selectedService.duration_min !== "number" ||
            !Number.isFinite(selectedService.duration_min) ||
            selectedService.duration_min <= 0 ||

            typeof selectedService.available_slot !== "string" ||
            !selectedService.available_slot.trim()
        ) {

            showError(
                "serviceError",
                "This service has invalid details. Please select another service."
            );

            isValid = false;
        }
    }

    // Stop if validation fails
    if (!isValid) {

        bookingMessage.textContent =
            "Please correct the errors above and try again.";

        return;
    }

    // Successful booking: display summary popup
    showBookingSummary(name, email, selectedService);

});

// =========================================
// CLOSE BOOKING CONFIRMATION POPUP
// =========================================

closeBookingModal.addEventListener("click", function () {

    bookingModal.hidden = true;

    customerName.focus();
});

// Close popup when clicking outside the popup content
bookingModal.addEventListener("click", function (event) {

    if (event.target === bookingModal) {
        bookingModal.hidden = true;
        customerName.focus();
    }
});

// Close popup with Escape key
document.addEventListener("keydown", function (event) {

    if (event.key === "Escape" && !bookingModal.hidden) {
        bookingModal.hidden = true;
        customerName.focus();
    }
});

// =========================================
// LOAD SERVICES WHEN PAGE OPENS
// =========================================

loadServices();

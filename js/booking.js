
const API_BASE_URL = "http://localhost:3000/api";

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

let services = [];

// =========================================
// LOAD SERVICES FROM MOCK API
// =========================================

async function loadServices() {

    serviceSelect.disabled = true;

    const loadingOption = document.createElement("option");
    loadingOption.textContent = "Loading services...";
    loadingOption.value = "";
    serviceSelect.replaceChildren(loadingOption);

    try {

        const response = await fetch(`${API_BASE_URL}/services`);

        if (!response.ok) {
            throw new Error("Unable to load services.");
        }

        const result = await response.json();

        if (!result.success || !Array.isArray(result.data)) {
            throw new Error("Invalid API response.");
        }

        services = result.data.filter(service =>
            typeof service.service_id === "string" &&
            typeof service.name === "string" &&
            Number.isFinite(service.duration_min) &&
            service.duration_min > 0 &&
            Number.isFinite(service.price) &&
            service.price >= 0 &&
            typeof service.available_slot === "string" &&
            service.available_slot.trim() !== ""
        );

        serviceSelect.replaceChildren();

        const defaultOption = document.createElement("option");
        defaultOption.value = "";
        defaultOption.textContent = "Select a service";

        serviceSelect.appendChild(defaultOption);

        services.forEach(service => {

            const option = document.createElement("option");

            option.value = service.service_id;
            option.textContent =
                `${service.name} (${service.service_id})`;

            serviceSelect.appendChild(option);

        });

        serviceSelect.disabled = false;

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

        console.error("Services API Error:", error);

        serviceSelect.replaceChildren();

        const errorOption = document.createElement("option");
        errorOption.value = "";
        errorOption.textContent = "Unable to load services";

        serviceSelect.appendChild(errorOption);

        bookingMessage.textContent =
            "Unable to load services. Please check whether the Mock API server is running.";

    }
}


// =========================================
// LOAD EXISTING BOOKINGS FROM MOCK API
// =========================================

async function loadBookings() {

    try {

        const response = await fetch(`${API_BASE_URL}/bookings`);

        if (!response.ok) {
            throw new Error("Unable to retrieve bookings.");
        }

        const result = await response.json();

        if (!result.success || !Array.isArray(result.data)) {
            throw new Error("Invalid bookings response.");
        }

        console.log("Existing bookings:", result.data);

    } catch (error) {

        console.error("Bookings API Error:", error);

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

    bookingModal.hidden = false;

    closeBookingModal.focus();

}


// =========================================
// BOOKING FORM VALIDATION AND API SUBMISSION
// =========================================

bookingForm.addEventListener("submit", async function (event) {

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

        showError("nameError", "Name must contain at least 2 characters.");
        isValid = false;

    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {

        showError("emailError", "Please enter your email address.");
        isValid = false;

    } else if (!emailPattern.test(email)) {

        showError("emailError", "Please enter a valid email address.");
        isValid = false;

    }

    // Service validation
    const selectedService = services.find(
        service => service.service_id === serviceSelect.value
    );

    if (!selectedService) {

        showError("serviceError", "Please select a valid service.");
        isValid = false;

    }

    if (!isValid) {

        bookingMessage.textContent =
            "Please correct the errors above and try again.";

        return;

    }

    // Prevent invalid or repeated submissions
    const submitButton = bookingForm.querySelector('[type="submit"]');

    if (submitButton.disabled) {
        return;
    }

    // Show loading state
    submitButton.disabled = true;
    submitButton.textContent = "Submitting Booking...";
    bookingMessage.textContent = "Please wait. Processing your booking...";

    try {

        // Send booking to Mock API
        const response = await fetch(`${API_BASE_URL}/bookings`, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({

                name: name,
                email: email,
                service_id: selectedService.service_id,
                duration_min: selectedService.duration_min,
                price: selectedService.price,
                available_slot: selectedService.available_slot

            })

        });

        const result = await response.json();

        if (!response.ok || !result.success) {
            throw new Error(result.message || "Booking submission failed.");
        }

        // Retrieve updated bookings
        await loadBookings();

        // Show success message
        bookingMessage.textContent = result.message;
        bookingMessage.classList.add("success-message");

        // Display confirmation popup
        showBookingSummary(name, email, selectedService);

        console.log("Booking created:", result.data);

    } catch (error) {

        console.error("Booking API Error:", error);

        bookingMessage.textContent =
            error.message || "Unable to submit booking. Please try again.";

    } finally {

        // Restore submit button
        submitButton.disabled = false;
        submitButton.textContent = "Book Now";

    }

});


// =========================================
// CLOSE BOOKING CONFIRMATION POPUP
// =========================================

closeBookingModal.addEventListener("click", function () {

    bookingModal.hidden = true;

    customerName.focus();

});


// Close popup when clicking outside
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
// START APPLICATION
// =========================================

loadServices();
loadBookings();

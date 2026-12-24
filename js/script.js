
// ServiceBook - Service Display System
// Task 3 - Mock API Integration

let allServices = [];

// Mock API URL
const API_URL = "http://localhost:3000/api/services";

// Get HTML elements
const serviceList = document.getElementById("serviceList");
const serviceCount = document.getElementById("serviceCount");
const searchInput = document.getElementById("searchInput");
const slotFilter = document.getElementById("slotFilter");
const emptyMessage = document.getElementById("emptyMessage");

// Load services from Mock API
async function loadServices() {

    // This code only runs on the Services page
    if (!serviceList) {
        return;
    }

    // Show loading state
    serviceCount.textContent = "Loading services...";
    emptyMessage.hidden = false;
    emptyMessage.textContent = "Please wait. Loading services...";
    serviceList.replaceChildren();

    try {

        // Fetch services from Mock API
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to fetch services from Mock API.");
        }

        const result = await response.json();

        if (!result.success || !Array.isArray(result.data)) {
            throw new Error("Invalid API response.");
        }

        const data = result.data;

        // Validate service records
        const validServices = data.filter(service => {
            return (
                typeof service.service_id === "string" &&
                typeof service.name === "string" &&
                Number.isFinite(service.duration_min) &&
                service.duration_min > 0 &&
                Number.isFinite(service.price) &&
                service.price >= 0 &&
                typeof service.available_slot === "string"
            );
        });

        allServices = validServices;

        // Display services
        displayServices(allServices);

    } catch (error) {

        console.error("API Error:", error);

        serviceCount.textContent = "Unable to load services.";

        serviceList.replaceChildren();

        emptyMessage.hidden = false;
        emptyMessage.textContent =
            "Could not load services from the Mock API. Please check whether the API server is running.";

    }
}


// Display services
function displayServices(services) {

    serviceList.replaceChildren();

    serviceCount.textContent =
        `Showing ${services.length} service(s)`;

    emptyMessage.hidden = services.length !== 0;

    if (services.length === 0) {
        emptyMessage.textContent =
            "No services found. Please try another search.";
    }

    services.forEach(service => {

        const card = document.createElement("article");
        card.className = "service-card";

        const heading = document.createElement("h3");
        heading.textContent = service.name;

        const id = document.createElement("p");
        id.textContent = `Service ID: ${service.service_id}`;

        const duration = document.createElement("p");
        duration.textContent =
            `Duration: ${service.duration_min} minutes`;

        const price = document.createElement("p");
        price.textContent = `Price: ${service.price}`;

        const slot = document.createElement("p");
        slot.textContent =
            `Available Slot: ${service.available_slot}`;

        const button = document.createElement("button");
        button.className = "book-btn";
        button.textContent = "Book Now";

        button.addEventListener("click", () => {

            window.location.href =
                `booking.html?service_id=${encodeURIComponent(service.service_id)}`;

        });

        card.append(
            heading,
            id,
            duration,
            price,
            slot,
            button
        );

        serviceList.appendChild(card);

    });

}


// Search and filter services
function filterServices() {

    const searchText =
        searchInput.value.toLowerCase().trim();

    const selectedSlot = slotFilter.value;

    const filteredServices = allServices.filter(service => {

        const matchesSearch =
            service.name.toLowerCase().includes(searchText) ||
            service.service_id.toLowerCase().includes(searchText);

        const matchesSlot =
            selectedSlot === "" ||
            service.available_slot === selectedSlot;

        return matchesSearch && matchesSlot;

    });

    displayServices(filteredServices);

}


// Search event
if (searchInput) {
    searchInput.addEventListener("input", filterServices);
}


// Filter event
if (slotFilter) {
    slotFilter.addEventListener("change", filterServices);
}


// Start the application
loadServices();

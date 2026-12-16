
// ServiceBook - Service Display System

let allServices = [];

// Get HTML elements
const serviceList = document.getElementById("serviceList");
const serviceCount = document.getElementById("serviceCount");
const searchInput = document.getElementById("searchInput");
const slotFilter = document.getElementById("slotFilter");
const emptyMessage = document.getElementById("emptyMessage");

// Load services from JSON
async function loadServices() {

    // This code only runs on the Services page
    if (!serviceList) {
        return;
    }

    try {

        const response = await fetch("data/services.json");

        if (!response.ok) {
            throw new Error("Unable to load service data.");
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
            throw new Error("Service data must be a JSON array.");
        }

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

        displayServices(allServices);

    } catch (error) {

        console.error("Error:", error);

        serviceCount.textContent = "Unable to load services.";

        emptyMessage.hidden = false;
        emptyMessage.textContent =
            "Could not load service data. Please check your JSON file and run the website using Live Server.";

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

            alert(
                `You selected ${service.name}\n` +
                `Service ID: ${service.service_id}\n` +
                `Available Slot: ${service.available_slot}`
            );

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

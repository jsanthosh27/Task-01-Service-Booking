
const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = 3000;

// Load existing service data
const servicesPath = path.join(__dirname, "../data/services.json");

let bookings = [];

const server = http.createServer((req, res) => {
    // Allow frontend requests
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");

    res.setHeader("Content-Type", "application/json");

    if (req.method === "OPTIONS") {
        res.writeHead(204);
        return res.end();
    }

    // GET Services API
    if (req.method === "GET" && req.url === "/api/services") {
        setTimeout(() => {
            try {
                const services = JSON.parse(
                    fs.readFileSync(servicesPath, "utf8")
                );

                res.writeHead(200);
                res.end(JSON.stringify({
                    success: true,
                    message: "Services fetched successfully",
                    data: services
                }));
            } catch (error) {
                res.writeHead(500);
                res.end(JSON.stringify({
                    success: false,
                    message: "Unable to load services"
                }));
            }
        }, 1000);

        return;
    }

    // GET Bookings API
    if (req.method === "GET" && req.url === "/api/bookings") {
        setTimeout(() => {
            res.writeHead(200);
            res.end(JSON.stringify({
                success: true,
                data: bookings
            }));
        }, 1000);

        return;
    }

    // POST Booking API
    if (req.method === "POST" && req.url === "/api/bookings") {
        let body = "";

        req.on("data", chunk => {
            body += chunk;
        });

        req.on("end", () => {
            try {
                const booking = JSON.parse(body);

                if (
                    !booking.service_id ||
                    !booking.name ||
                    !booking.available_slot
                ) {
                    res.writeHead(400);
                    res.end(JSON.stringify({
                        success: false,
                        message: "Missing required booking details"
                    }));
                    return;
                }

                const newBooking = {
                    booking_id: "BOOKING-" + String(bookings.length + 1).padStart(4, "0"),
                    ...booking,
                    status: "Confirmed"
                };

                bookings.push(newBooking);

                res.writeHead(201);
                res.end(JSON.stringify({
                    success: true,
                    message: "Booking created successfully",
                    data: newBooking
                }));

            } catch (error) {
                res.writeHead(400);
                res.end(JSON.stringify({
                    success: false,
                    message: "Invalid JSON booking data"
                }));
            }
        });

        return;
    }

    // Unknown endpoint
    res.writeHead(404);
    res.end(JSON.stringify({
        success: false,
        message: "API endpoint not found"
    }));
});

server.listen(PORT, () => {
    console.log(`ServiceBook Mock API running at http://localhost:${PORT}`);
});

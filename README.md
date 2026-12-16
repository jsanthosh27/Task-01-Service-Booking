# Task 01 – Service Booking Website

## 1. Project Overview

This project is a responsive Service Booking Website created using HTML, CSS, and JavaScript.

The website allows users to:

- View available services and their details.
- Search services by name or service ID.
- Filter services by available time slot.
- Select a service using the **Book Now** button.

## Website Preview

![Service Booking Website Preview](screenshots/services-page-1.png)

## 2. Technologies Used

- HTML5
- CSS3
- JavaScript
- JSON

## 3. Inputs and Assumptions

### Input Files
- `practice-data.csv` – Supplied synthetic practice dataset containing 24 service records.
- `data-dictionary.csv` – Describes the fields and their meanings.
- `services.json` – JSON data used by the website.

### Assumptions
- All service records are fictional and used only for practice.
- `service_id` is treated as a text identifier.
- `duration_min` represents service duration in minutes.
- Price must be a non-negative number.
- Available slots are represented as text.
- Invalid service records are excluded from the displayed services.

## 4. Original-to-Output Workflow

The project follows this workflow:

1. **Original input:** The supplied `data/practice-data.csv` file contains 24 synthetic service records.
2. **Field reference:** `data/data-dictionary.csv` describes the input fields and their meanings.
3. **Working output:** The service records are converted into JSON format and saved in `data/services.json`.
4. **Validation:** Service records are checked against the documented constraints. Invalid records, such as records with negative prices, are excluded from the displayed services.
5. **Website output:** JavaScript reads the JSON data and displays the valid service records on the Services page.

The original practice input is preserved separately from the working JSON output.

## Accessibility

The website is designed with accessibility in mind. Semantic HTML elements, meaningful page structure, readable text and accessible form controls are used where implemented. The pages are designed to support different screen sizes.

## Validation Evidence

The validation results are recorded in `data/validation-template.csv`.

The supporting screenshots are:

- T01: `screenshots/services-page-1.png`
- T02: `screenshots/empty-services-test.png`
- T03: `screenshots/constraint-violation-test.png` and `screenshots/constraint-restored-test.png`

Each test records its expected result, observed result, pass/fail status and supporting evidence.

## 5. Project Structure

```text
Task-01-Service-Booking/
├── index.html
├── services.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
├── data/
│   ├── practice-data.csv
│   ├── data-dictionary.csv
│   ├── services.json
│   ├── services-backup.json
│   └── validation-template.csv
└── screenshots/
    ├── services-page-1.png
    ├── services-page-2.png
    ├── services-page-3.png
    ├── services-page-4.png
    ├── empty-services-test.png
    ├── constraint-violation-test.png
    └── constraint-restored-test.png
```

## 6. How to Run the Project

1. Open the project folder in Visual Studio Code.
2. Install the Live Server extension.
3. Open `index.html`.
4. Right-click and select **Open with Live Server**.
5. Navigate between the Home and Services pages.

## 7. Features

- Responsive website layout.
- Displays 24 service records from a JSON file.
- Search by service name or service ID.
- Filter services by available time slot.
- Basic validation to exclude invalid service records.
- Book Now button displays the selected service details.

## 8. Validation and Testing

Three validation scenarios were tested:

| Test ID | Test Description | Result |
|---|---|---|
| T01 | Normal input – all 24 services displayed | PASS |
| T02 | Empty input – appropriate message displayed | PASS |
| T03 | Negative price – invalid service excluded after validation was added | PASS |

Screenshots of the tests are available in the `screenshots/` folder.

Detailed results are recorded in `data/validation-template.csv`.

## 9. Limitations

- The Book Now button currently displays an alert and does not create an actual booking.
- The project uses fictional practice data.
- No backend or database is connected.
- Invalid service records are excluded from the displayed list.

## 10. Conclusion

This project demonstrates responsive web page development, JSON data handling, search and filtering functionality, and basic input validation using HTML, CSS, and JavaScript.

const ClinicalRegistry = require("./dominio/ClinicalRegistry");

// Create the clinical registry
const clinic = new ClinicalRegistry();

// ----------------------------------
// LOLA'S MEDICAL HISTORY
// ----------------------------------

clinic.registerAppointment("Lola", {
    date: "02/02",
    reason: "Annual vaccination",
    veterinarian: "Dra. Ríos",
    cost: 85000
});

clinic.registerAppointment("Lola", {
    date: "15/03",
    reason: "Weight check",
    veterinarian: "Dr. Gómez",
    cost: 40000
});

clinic.registerAppointment("Lola", {
    date: "20/05",
    reason: "Dental cleaning",
    veterinarian: "Dra. Ríos",
    cost: 150000
});

// ----------------------------------
// TOBY'S MEDICAL HISTORY
// ----------------------------------

clinic.registerAppointment("Toby", {
    date: "10/01",
    reason: "Limping consultation",
    veterinarian: "Dr. Gómez",
    cost: 60000
});

clinic.registerAppointment("Toby", {
    date: "12/01",
    reason: "Leg X-ray",
    veterinarian: "Dr. Gómez",
    cost: 120000
});

clinic.registerAppointment("Toby", {
    date: "05/04",
    reason: "Annual vaccination",
    veterinarian: "Dra. Ríos",
    cost: 85000
});

// ----------------------------------
// MÍA'S MEDICAL HISTORY
// ----------------------------------

clinic.registerAppointment("Mía", {
    date: "18/02",
    reason: "Spaying",
    veterinarian: "Dra. Ríos",
    cost: 280000
});

clinic.registerAppointment("Mía", {
    date: "25/02",
    reason: "Post-surgical checkup",
    veterinarian: "Dra. Ríos",
    cost: 0
});

// ----------------------------------
// GENERATE CLINICAL REPORT
// ----------------------------------

if (require.main === module) {
    console.log("🐾 PATITAS — CLINICAL REPORT v0.1");

    for (const [pet, history] of clinic.registry) {
        console.log(`\n--- ${pet}'s Medical History ---`);

        history.traverse((appointment) => {
            console.log(
                `${appointment.date} | ${appointment.reason} | ` +
                `${appointment.veterinarian} | ` +
                `$${appointment.cost.toLocaleString("en-US")}`
            );
        });

        const totalCost = history.getTotalCost();

        // Find vaccination using the search method
        const vaccination = history.search(
            (appointment) => appointment.reason === "Annual vaccination"
        );

        console.log(`Appointments: ${history.getSize()}`);
        console.log(`Total cost: $${totalCost.toLocaleString("en-US")}`);

        console.log(
            `First recorded vaccination: ${
                vaccination
                    ? `${vaccination.date} — ${vaccination.reason}`
                    : "No record"
            }`
        );
    }
}

module.exports = clinic;

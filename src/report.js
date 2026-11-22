
const ClinicalRegistry = require("../src/RegistroClinico");

// Create the clinical registry
const clinic = new ClinicalRegistry();

// ----------------------------------
// LOLA'S MEDICAL HISTORY
// ----------------------------------

clinic.registerAppointment("Lola", {
    fecha: "02/02",
    motivo: "Annual vaccination",
    veterinario: "Dra. Ríos",
    costo: 85000
});

clinic.registerAppointment("Lola", {
    fecha: "15/03",
    motivo: "Weight check",
    veterinario: "Dr. Gómez",
    costo: 40000
});

clinic.registerAppointment("Lola", {
    fecha: "20/05",
    motivo: "Dental cleaning",
    veterinario: "Dra. Ríos",
    costo: 150000
});

// ----------------------------------
// TOBY'S MEDICAL HISTORY
// ----------------------------------

clinic.registerAppointment("Toby", {
    fecha: "10/01",
    motivo: "Limping consultation",
    veterinario: "Dr. Gómez",
    costo: 60000
});

clinic.registerAppointment("Toby", {
    fecha: "12/01",
    motivo: "Leg X-ray",
    veterinario: "Dr. Gómez",
    costo: 120000
});

clinic.registerAppointment("Toby", {
    fecha: "05/04",
    motivo: "Annual vaccination",
    veterinario: "Dra. Ríos",
    costo: 85000
});

// ----------------------------------
// MÍA'S MEDICAL HISTORY
// ----------------------------------

clinic.registerAppointment("Mía", {
    fecha: "18/02",
    motivo: "Spaying",
    veterinario: "Dra. Ríos",
    costo: 280000
});

clinic.registerAppointment("Mía", {
    fecha: "25/02",
    motivo: "Post-surgical checkup",
    veterinario: "Dra. Ríos",
    costo: 0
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
                `${appointment.fecha} | ${appointment.motivo} | ` +
                `${appointment.veterinario} | ` +
                `$${appointment.costo.toLocaleString("es-CO")}`
            );
        });

        const totalCost = history.getTotalCost();

        // Find vaccination using the search method
        const vaccination = history.search(
            (appointment) => appointment.motivo === "Annual vaccination"
        );

        console.log(`Appointments: ${history.getSize()}`);
        console.log(`Total cost: $${totalCost.toLocaleString("es-CO")}`);

        console.log(
            `Latest vaccination: ${
                vaccination
                    ? `${vaccination.fecha} — ${vaccination.motivo}`
                    : "No record"
            }`
        );
    }
}

module.exports = clinic;

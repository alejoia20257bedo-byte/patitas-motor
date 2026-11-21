
const assert = require("node:assert/strict");
const Reception = require("./Recepcion");
const Editor = require("./Editor");

const reception = new Reception();
const editor = new Editor();

const CONSULTATION_DURATION = 20;

// ----------------------------------
// 1. PATIENT ARRIVALS
// ----------------------------------

const patients = [
    {
        mascota: "Toby",
        tipo: "General",
        horaLlegada: 480,
        motivo: "Vaccination check"
    },
    {
        mascota: "Max",
        tipo: "General",
        horaLlegada: 485,
        motivo: "Skin examination"
    },
    {
        mascota: "Luna",
        tipo: "Emergency",
        horaLlegada: 490,
        motivo: "Poisoning"
    },
    {
        mascota: "Simón",
        tipo: "General",
        horaLlegada: 500,
        motivo: "Nail trimming"
    },
    {
        mascota: "Kira",
        tipo: "Emergency",
        horaLlegada: 505,
        motivo: "Paw injury"
    },
    {
        mascota: "Nala",
        tipo: "General",
        horaLlegada: 520,
        motivo: "Deworming"
    },
    {
        mascota: "Rocky",
        tipo: "Emergency",
        horaLlegada: 540,
        motivo: "Difficulty breathing"
    }
];

// ----------------------------------
// 2. TIME FORMATTING
// ----------------------------------

function formatTime(totalMinutes) {
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;

    return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
}

// ----------------------------------
// 3. SIMULATION STATE
// ----------------------------------

let currentTime = patients[0].horaLlegada;
let arrivalIndex = 0;

const results = [];

let emergencyWaitingTotal = 0;
let generalWaitingTotal = 0;

let emergencyCount = 0;
let generalCount = 0;

let errorCorrected = false;

// ----------------------------------
// 4. SAFE NEXT-PATIENT FUNCTION
// ----------------------------------

function callNextSafely() {
    const patient = reception.callNext();

    if (patient === null) {
        console.log("Waiting room is empty. No patient to attend.");
        return null;
    }

    return patient;
}

// ----------------------------------
// 5. SIMULATE SATURDAY MORNING
// ----------------------------------

while (results.length < patients.length) {

    // Register all patients who have arrived
    // by the time the room is available.

    while (
        arrivalIndex < patients.length &&
        patients[arrivalIndex].horaLlegada <= currentTime
    ) {
        reception.registerArrival(patients[arrivalIndex]);
        arrivalIndex++;
    }

    // If the queues are empty, advance the
    // clock to the next patient's arrival.

    if (
        reception.emergencies.isEmpty() &&
        reception.general.isEmpty()
    ) {
        if (arrivalIndex < patients.length) {
            currentTime = patients[arrivalIndex].horaLlegada;
            continue;
        }

        break;
    }

    // Emergency patients have priority.
    const patient = callNextSafely();

    if (patient === null) {
        break;
    }

    const startTime = currentTime;
    const finishTime = startTime + CONSULTATION_DURATION;
    const waitingTime = startTime - patient.horaLlegada;

    // Advance to the completion of the consultation.
    currentTime = finishTime;

    // Create the completed clinical appointment.
    const appointment = {
        id: `ATT-${results.length + 1}`,
        mascota: patient.mascota,
        tipo: patient.tipo,
        motivo: patient.motivo,
        horaLlegada: formatTime(patient.horaLlegada),
        horaInicio: formatTime(startTime),
        horaFin: formatTime(finishTime),
        tiempoEspera: waitingTime
    };

    // ----------------------------------
    // 6. ERROR CORRECTION WITH UNDO
    // ----------------------------------

    if (patient.mascota === "Luna") {
        console.log("\n--- RECEPTIONIST ERROR ---");

        // Incorrectly register Luna's appointment under Max.
        editor.add("Max", appointment);

        console.log(
            "Mistake: Luna's consultation was registered under Max."
        );

        // Reverse the incorrect registration.
        const undoneAction = editor.undo();

        assert.equal(undoneAction.type, "add");
        assert.equal(undoneAction.pet, "Max");

        console.log("Undo: Incorrect registration removed.");

        // Register the appointment under Luna.
        editor.add("Luna", appointment);

        console.log("Correction: Consultation registered under Luna.");

        // A new action must clear redo history.
        assert.equal(editor.redo(), null);

        errorCorrected = true;
    } else {
        // Register each completed consultation normally.
        editor.add(patient.mascota, appointment);
    }

    // ----------------------------------
    // 7. SAVE REPORT DATA
    // ----------------------------------

    results.push({
        order: results.length + 1,
        pet: patient.mascota,
        type: patient.tipo,
        arrival: formatTime(patient.horaLlegada),
        start: formatTime(startTime),
        finish: formatTime(finishTime),
        waiting: waitingTime
    });

    if (patient.tipo === "Emergency") {
        emergencyWaitingTotal += waitingTime;
        emergencyCount++;
    } else {
        generalWaitingTotal += waitingTime;
        generalCount++;
    }
}

// ----------------------------------
// 8. CALCULATE AVERAGES
// ----------------------------------

const emergencyAverage = emergencyCount > 0
    ? emergencyWaitingTotal / emergencyCount
    : 0;

const generalAverage = generalCount > 0
    ? generalWaitingTotal / generalCount
    : 0;

// ----------------------------------
// 9. PRINT ATTENDANCE REPORT
// ----------------------------------

console.log("\n==================================");
console.log("PATITAS MOTOR v0.2");
console.log("SATURDAY MORNING REPORT");
console.log("==================================\n");

console.table(results);

console.log("WAITING TIME SUMMARY");

console.log(
    `Emergency average: ${emergencyAverage.toFixed(2)} minutes`
);

console.log(
    `General average: ${generalAverage.toFixed(2)} minutes`
);

// ----------------------------------
// 10. PRINT CLINICAL HISTORIES
// ----------------------------------

console.log("\nCLINICAL HISTORIES\n");

for (const patient of patients) {
    const history = editor.registry.getHistory(patient.mascota);

    const appointments = history === null
        ? []
        : history.toArray();

    console.log(`Pet: ${patient.mascota}`);
    console.log(`Appointments: ${appointments.length}`);

    for (const appointment of appointments) {
        console.log(
            `  ${appointment.id} | ${appointment.motivo} | ` +
            `${appointment.horaInicio} - ${appointment.horaFin}`
        );
    }

    console.log();
}

// ----------------------------------
// 11. INTEGRATION VERIFICATION
// ----------------------------------

const expectedOrder = [
    "Toby",
    "Luna",
    "Kira",
    "Rocky",
    "Max",
    "Simón",
    "Nala"
];

assert.deepEqual(
    results.map(result => result.pet),
    expectedOrder
);

assert.equal(results.length, 7);
assert.equal(emergencyWaitingTotal, 25);
assert.equal(generalWaitingTotal, 235);
assert.equal(errorCorrected, true);

for (const patient of patients) {
    const history = editor.registry.getHistory(patient.mascota);

    assert.notEqual(history, null);
    assert.equal(history.getSize(), 1);

    const appointment = history.toArray()[0];

    assert.equal(appointment.mascota, patient.mascota);
}

assert.equal(editor.redoStack.isEmpty(), true);
assert.equal(reception.emergencies.isEmpty(), true);
assert.equal(reception.general.isEmpty(), true);

// ----------------------------------
// 12. EMPTY WAITING-ROOM SAFETY TEST
// ----------------------------------

console.log("\nEMPTY WAITING-ROOM TEST");

const nextPatient = callNextSafely();

assert.equal(nextPatient, null);

console.log("\nAll v0.2 integration checks passed!");


const Reception = require("./Recepcion");

const reception = new Reception();

const CONSULTATION_DURATION = 20;

// ----------------------------------
// 1. PATIENT ARRIVALS
// ----------------------------------

const patients = [
    {
        mascota: "Toby",
        tipo: "General",
        horaLlegada: 8 * 60,
        motivo: "Vaccination check"
    },
    {
        mascota: "Max",
        tipo: "General",
        horaLlegada: 8 * 60 + 5,
        motivo: "Skin examination"
    },
    {
        mascota: "Luna",
        tipo: "Emergency",
        horaLlegada: 8 * 60 + 10,
        motivo: "Poisoning"
    },
    {
        mascota: "Simón",
        tipo: "General",
        horaLlegada: 8 * 60 + 20,
        motivo: "Nail trimming"
    },
    {
        mascota: "Kira",
        tipo: "Emergency",
        horaLlegada: 8 * 60 + 25,
        motivo: "Paw injury"
    },
    {
        mascota: "Nala",
        tipo: "General",
        horaLlegada: 8 * 60 + 40,
        motivo: "Deworming"
    },
    {
        mascota: "Rocky",
        tipo: "Emergency",
        horaLlegada: 9 * 60,
        motivo: "Difficulty breathing"
    }
];

// ----------------------------------
// 2. FORMAT MINUTES AS HH:MM
// ----------------------------------

function formatTime(totalMinutes) {
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;

    return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
}

// ----------------------------------
// 3. SIMULATION VARIABLES
// ----------------------------------

let currentTime = patients[0].horaLlegada;
let arrivalIndex = 0;

const results = [];

let emergencyWaitingTotal = 0;
let generalWaitingTotal = 0;

let emergencyCount = 0;
let generalCount = 0;

// ----------------------------------
// 4. EVENT-BASED SIMULATION
// ----------------------------------

while (results.length < patients.length) {

    // Register everyone who has arrived
    // by the time the room is available.

    while (
        arrivalIndex < patients.length &&
        patients[arrivalIndex].horaLlegada <= currentTime
    ) {
        reception.registerArrival(patients[arrivalIndex]);
        arrivalIndex++;
    }

    // If nobody is waiting, advance the clock
    // to the next patient's arrival.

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

    // Select the next patient by priority.
    const patient = reception.callNext();

    // Calculate consultation times.
    const startTime = currentTime;
    const waitingTime = startTime - patient.horaLlegada;
    const finishTime = startTime + CONSULTATION_DURATION;

    // Save the consultation result.
    results.push({
        mascota: patient.mascota,
        tipo: patient.tipo,
        arrival: formatTime(patient.horaLlegada),
        start: formatTime(startTime),
        finish: formatTime(finishTime),
        waitingTime
    });

    // Update waiting-time accumulators.
    if (patient.tipo === "Emergency") {
        emergencyWaitingTotal += waitingTime;
        emergencyCount++;
    } else {
        generalWaitingTotal += waitingTime;
        generalCount++;
    }

    // The examination room becomes available
    // when this consultation finishes.
    currentTime = finishTime;
}

// ----------------------------------
// 5. CALCULATE AVERAGE WAITING TIMES
// ----------------------------------

const emergencyAverage =
    emergencyCount > 0
        ? emergencyWaitingTotal / emergencyCount
        : 0;

const generalAverage =
    generalCount > 0
        ? generalWaitingTotal / generalCount
        : 0;

// ----------------------------------
// 6. PRINT THE REPORT
// ----------------------------------

console.log("\nPATITAS — SATURDAY MORNING REPORT\n");

console.table(results);

console.log("WAITING TIME SUMMARY\n");

console.log(`Emergency patients: ${emergencyCount}`);
console.log(`General patients: ${generalCount}`);

console.log(
    `Average emergency waiting time: ${emergencyAverage.toFixed(2)} minutes`
);

console.log(
    `Average general waiting time: ${generalAverage.toFixed(2)} minutes`
);

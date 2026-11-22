const Reception = require("./dominio/Reception");

const CONSULTATION_DURATION = 20;

const patients = [
    {
        pet: "Toby",
        type: "General",
        arrivalTime: 480,
        reason: "Vaccination check",
        cost: 60000
    },
    {
        pet: "Max",
        type: "General",
        arrivalTime: 485,
        reason: "Skin examination",
        cost: 110000
    },
    {
        pet: "Luna",
        type: "Emergency",
        arrivalTime: 490,
        reason: "Poisoning",
        cost: 180000
    },
    {
        pet: "Simón",
        type: "General",
        arrivalTime: 500,
        reason: "Nail trimming",
        cost: 30000
    },
    {
        pet: "Kira",
        type: "Emergency",
        arrivalTime: 505,
        reason: "Paw injury",
        cost: 120000
    },
    {
        pet: "Nala",
        type: "General",
        arrivalTime: 520,
        reason: "Deworming",
        cost: 45000
    },
    {
        pet: "Rocky",
        type: "Emergency",
        arrivalTime: 540,
        reason: "Difficulty breathing",
        cost: 160000
    }
];

function formatTime(totalMinutes) {
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;
    return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
}

function simulateMorning() {
    const reception = new Reception();
    const appointments = [];
    let currentTime = patients[0].arrivalTime;
    let arrivalIndex = 0;

    while (appointments.length < patients.length) {
        while (arrivalIndex < patients.length && patients[arrivalIndex].arrivalTime <= currentTime) {
            reception.registerArrival(patients[arrivalIndex]);
            arrivalIndex++;
        }

        const patient = reception.callNext();
        if (patient === null) {
            currentTime = patients[arrivalIndex].arrivalTime;
            continue;
        }

        const finishTime = currentTime + CONSULTATION_DURATION;
        appointments.push({
            id: `ATT-${appointments.length + 1}`,
            pet: patient.pet,
            type: patient.type,
            reason: patient.reason,
            cost: patient.cost,
            arrivalTime: formatTime(patient.arrivalTime),
            startTime: formatTime(currentTime),
            finishTime: formatTime(finishTime),
            waitingTime: currentTime - patient.arrivalTime
        });
        currentTime = finishTime;
    }

    return appointments;
}

function printMorningReport(appointments) {
    console.table(appointments.map(({ pet, type, arrivalTime, startTime, finishTime, waitingTime }) => ({
        pet, type, arrivalTime, startTime, finishTime, waitingTime
    })));

    for (const type of ["Emergency", "General"]) {
        const group = appointments.filter(appointment => appointment.type === type);
        const totalWait = group.reduce((total, appointment) => total + appointment.waitingTime, 0);
        const average = group.length === 0 ? 0 : totalWait / group.length;
        console.log(`${type} average wait is ${average.toFixed(2)} minutes.`);
    }
}

if (require.main === module) {
    printMorningReport(simulateMorning());
}

module.exports = { simulateMorning, printMorningReport };

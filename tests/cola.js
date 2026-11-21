
const assert = require("node:assert/strict");
const Queue = require("../src/cola");

// ----------------------------------
// CREATE FIVE PATIENT TURNS
// ----------------------------------

const patients = [
    {
        mascota: "Lola",
        tutor: "Carlos",
        horaLlegada: "08:00",
        motivo: "Vaccination"
    },
    {
        mascota: "Toby",
        tutor: "Ana",
        horaLlegada: "08:10",
        motivo: "Limping consultation"
    },
    {
        mascota: "Mía",
        tutor: "Sofia",
        horaLlegada: "08:20",
        motivo: "Post-surgical checkup"
    },
    {
        mascota: "Max",
        tutor: "Daniel",
        horaLlegada: "08:30",
        motivo: "General checkup"
    },
    {
        mascota: "Luna",
        tutor: "Valentina",
        horaLlegada: "08:40",
        motivo: "Dental cleaning"
    }
];

// ----------------------------------
// TEST 1: EMPTY QUEUE
// ----------------------------------

const queue = new Queue();

assert.equal(queue.isEmpty(), true);
assert.equal(queue.getSize(), 0);
assert.equal(queue.peek(), null);
assert.equal(queue.dequeue(), null);

console.log("✅ Test 1 passed: Empty queue");

// ----------------------------------
// TEST 2: ENQUEUE FIVE PATIENTS
// ----------------------------------

for (const patient of patients) {
    queue.enqueue(patient);
}

assert.equal(queue.getSize(), 5);
assert.equal(queue.isEmpty(), false);
assert.equal(queue.front.data.mascota, "Lola");
assert.equal(queue.rear.data.mascota, "Luna");

console.log("✅ Test 2 passed: Five patients enqueued");

// ----------------------------------
// TEST 3: PEEK WITHOUT REMOVING
// ----------------------------------

const nextPatient = queue.peek();

assert.deepEqual(nextPatient, patients[0]);
assert.equal(queue.getSize(), 5);
assert.equal(queue.front.data.mascota, "Lola");

console.log("✅ Test 3 passed: Peek preserves the queue");

// ----------------------------------
// TEST 4: VERIFY FIFO ORDER
// ----------------------------------

const servedPatients = [];

for (let i = 0; i < patients.length; i++) {
    const served = queue.dequeue();
    servedPatients.push(served);

    assert.deepEqual(served, patients[i]);
    assert.equal(queue.getSize(), patients.length - i - 1);

    console.log(`Attending: ${served.mascota}`);
}

assert.deepEqual(servedPatients, patients);

console.log("✅ Test 4 passed: FIFO order preserved");

// ----------------------------------
// TEST 5: QUEUE EMPTY AFTER SERVING
// ----------------------------------

assert.equal(queue.isEmpty(), true);
assert.equal(queue.getSize(), 0);
assert.equal(queue.front, null);
assert.equal(queue.rear, null);

console.log("✅ Test 5 passed: Queue references reset");

// ----------------------------------
// TEST 6: DEQUEUE EMPTY QUEUE AGAIN
// ----------------------------------

assert.equal(queue.dequeue(), null);
assert.equal(queue.peek(), null);
assert.equal(queue.getSize(), 0);
assert.equal(queue.front, null);
assert.equal(queue.rear, null);

console.log("✅ Test 6 passed: Empty dequeue handled");

console.log("\n🎉 All queue tests passed!");

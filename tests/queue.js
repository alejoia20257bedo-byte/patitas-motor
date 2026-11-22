
const assert = require("node:assert/strict");
const Queue = require("../src/estructuras/Queue");

// ----------------------------------
// CREATE FIVE PATIENT TURNS
// ----------------------------------

const patients = [
    {
        pet: "Lola",
        tutor: "Carlos",
        arrivalTime: "08:00",
        reason: "Vaccination"
    },
    {
        pet: "Toby",
        tutor: "Ana",
        arrivalTime: "08:10",
        reason: "Limping consultation"
    },
    {
        pet: "Mía",
        tutor: "Sofia",
        arrivalTime: "08:20",
        reason: "Post-surgical checkup"
    },
    {
        pet: "Max",
        tutor: "Daniel",
        arrivalTime: "08:30",
        reason: "General checkup"
    },
    {
        pet: "Luna",
        tutor: "Valentina",
        arrivalTime: "08:40",
        reason: "Dental cleaning"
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
assert.equal(queue.front.data.pet, "Lola");
assert.equal(queue.rear.data.pet, "Luna");

console.log("✅ Test 2 passed: Five patients enqueued");

// ----------------------------------
// TEST 3: PEEK WITHOUT REMOVING
// ----------------------------------

const nextPatient = queue.peek();

assert.deepEqual(nextPatient, patients[0]);
assert.equal(queue.getSize(), 5);
assert.equal(queue.front.data.pet, "Lola");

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

    console.log(`Attending: ${served.pet}`);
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

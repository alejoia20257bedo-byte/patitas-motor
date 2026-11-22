
const assert = require("node:assert/strict");
const Queue = require("../src/estructuras/Queue");

const TOTAL = 100000;

// Sample patient turn
const patient = {
    pet: "Lola",
    tutor: "Carlos",
    arrivalTime: "08:00",
    reason: "Vaccination"
};

// ----------------------------------
// 1. NODE-BASED QUEUE
// ----------------------------------

const queue = new Queue();

// Measure enqueue performance
console.time("Queue enqueue");

for (let i = 0; i < TOTAL; i++) {
    queue.enqueue(patient);
}

console.timeEnd("Queue enqueue");

// Verify that all patients were added
assert.equal(queue.getSize(), TOTAL);

// Measure dequeue performance
console.time("Queue dequeue");

for (let i = 0; i < TOTAL; i++) {
    queue.dequeue();
}

console.timeEnd("Queue dequeue");

// Verify that the queue is empty
assert.equal(queue.isEmpty(), true);
assert.equal(queue.getSize(), 0);
assert.equal(queue.front, null);
assert.equal(queue.rear, null);

// ----------------------------------
// 2. ARRAY-BASED QUEUE
// ----------------------------------

const arrayQueue = [];

// Measure push performance
console.time("Array push");

for (let i = 0; i < TOTAL; i++) {
    arrayQueue.push(patient);
}

console.timeEnd("Array push");

// Verify that all patients were added
assert.equal(arrayQueue.length, TOTAL);

// Measure shift performance
console.time("Array shift");

for (let i = 0; i < TOTAL; i++) {
    arrayQueue.shift();
}

console.timeEnd("Array shift");

// Verify that the array is empty
assert.equal(arrayQueue.length, 0);

console.log("\n✅ Benchmark completed successfully!");
console.log(`Total operations per implementation: ${TOTAL * 2}`);

const Nodo = require("../src/Nodo");

const appointment1 = {
    fecha: "02/02",
    otivo: "Vaccination",
    veterinario: "Dra. Ríos",
    costo: 85000
};

const appointment2 = {
    fecha: "15/03",
    motivo: "Weight check",
    veterinario: "Dr. Gómez",
    costo: 40000
};

const appointment3 = {
    fecha: "20/05",
    motivo: "Dental cleaning",
    veterinario: "Dra. Ríos",
    costo: 150000
};

const node1 = new Nodo(appointment1);
const node2 = new Nodo(appointment2);
const node3 = new Nodo(appointment3);

const head = node1
node1.next = node2;
node2.next = node3;

// print deeply nested nodes without [Object] truncation during testing, use console.dir() with depth: null
// console.dir(node1, { depth: null });

let current = head;
while (current !== null) {
    console.log(current.data);
    current = current.next;
}

let totalCost = 0;
current = head
while (current !== null) {
    totalCost += current.data.costo;
    current = current.next;
}
console.log(totalCost);

node1.next = null
current = head

while (current !== null) {
    console.log(current.data)
    current = current.next
}

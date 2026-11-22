const Node = require("../src/estructuras/Node");

const appointment1 = {
    date: "02/02",
    otivo: "Vaccination",
    veterinarian: "Dra. Ríos",
    cost: 85000
};

const appointment2 = {
    date: "15/03",
    reason: "Weight check",
    veterinarian: "Dr. Gómez",
    cost: 40000
};

const appointment3 = {
    date: "20/05",
    reason: "Dental cleaning",
    veterinarian: "Dra. Ríos",
    cost: 150000
};

const node1 = new Node(appointment1);
const node2 = new Node(appointment2);
const node3 = new Node(appointment3);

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
    totalCost += current.data.cost;
    current = current.next;
}
console.log(totalCost);

node1.next = null
current = head

while (current !== null) {
    console.log(current.data)
    current = current.next
}

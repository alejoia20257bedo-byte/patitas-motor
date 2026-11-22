const assert = require("node:assert/strict");
const Node = require("../src/estructuras/Node");
const LinkedList = require("../src/estructuras/LinkedList");
const Queue = require("../src/estructuras/Queue");
const Stack = require("../src/estructuras/Stack");
const ClinicalRegistry = require("../src/dominio/ClinicalRegistry");
const Reception = require("../src/dominio/Reception");
const Editor = require("../src/dominio/Editor");
const {
    catalog, countServices, getDepth, findService, getServicePath, getPackagePrice, getServicesInRange
} = require("../src/dominio/catalog");
const { simulateMorning } = require("../src/simulation");
const runDemo = require("../demo");

const cases = [
    ["Node links to the next node", () => {
        const first = new Node("A");
        first.next = new Node("B");
        assert.equal(first.next.data, "B");
    }],
    ["Unlinked node keeps falsy data", () => {
        const node = new Node(0);
        assert.equal(node.data, 0);
        assert.equal(node.next, null);
    }],
    ["Linked list inserts, searches, totals, and deletes appointments", () => {
        const list = new LinkedList();
        const first = { cost: 100 };
        const second = { cost: 200 };
        list.addAtTheEnd(second);
        list.addAtTheBeginning(first);
        const isSecond = appointment => appointment === second;
        assert.equal(list.search(isSecond), second);
        assert.equal(list.searchRecursive(isSecond), second);
        assert.equal(list.getSizeRecursive(), 2);
        assert.equal(list.getTotalCost(), 300);
        assert.equal(list.getTotalCostRecursive(), 300);
        assert.equal(list.delete(isSecond), second);
        assert.equal(list.tail, list.head);
        assert.equal(list.tail.next, null);
    }],
    ["Empty linked list handles missing records and invalid insertion", () => {
        const list = new LinkedList();
        assert.equal(list.search(() => true), null);
        assert.equal(list.delete(() => true), null);
        assert.equal(list.insertAt(1, "A"), false);
        assert.equal(list.getSize(), 0);
    }],
    ["Queue serves patients in FIFO order", () => {
        const queue = new Queue();
        queue.enqueue("A");
        queue.enqueue("B");
        assert.equal(queue.peek(), "A");
        assert.equal(queue.dequeue(), "A");
        assert.equal(queue.dequeue(), "B");
    }],
    ["Drained queue resets both endpoints", () => {
        const queue = new Queue();
        queue.enqueue("A");
        queue.dequeue();
        assert.equal(queue.peek(), null);
        assert.equal(queue.dequeue(), null);
        assert.equal(queue.front, null);
        assert.equal(queue.rear, null);
        assert.equal(queue.getSize(), 0);
        queue.enqueue("B");
        assert.equal(queue.dequeue(), "B");
    }],
    ["Stack returns actions in LIFO order", () => {
        const stack = new Stack();
        stack.push("A");
        stack.push("B");
        assert.equal(stack.peek(), "B");
        assert.equal(stack.pop(), "B");
        assert.equal(stack.pop(), "A");
    }],
    ["Empty stack handles peek and pop", () => {
        const stack = new Stack();
        assert.equal(stack.peek(), null);
        assert.equal(stack.pop(), null);
        assert.equal(stack.isEmpty(), true);
        assert.equal(stack.getSize(), 0);
    }],
    ["Registry keeps separate histories per pet", () => {
        const registry = new ClinicalRegistry();
        registry.registerAppointment("Lola", { id: "L1" });
        registry.registerAppointment("Mía", { id: "M1" });
        registry.registerAppointment("Lola", { id: "L2" });
        assert.deepEqual(registry.getHistory("Lola").toArray().map(item => item.id), ["L1", "L2"]);
        assert.equal(registry.getHistory("Mía").getSize(), 1);
    }],
    ["Registry returns null for an unknown pet", () => {
        assert.equal(new ClinicalRegistry().getHistory("Unknown"), null);
    }],
    ["Reception serves emergencies first and preserves FIFO within priority", () => {
        const reception = new Reception();
        const general = { pet: "Max", type: "General" };
        const firstEmergency = { pet: "Luna", type: "Emergency" };
        const secondEmergency = { pet: "Kira", type: "Emergency" };
        reception.registerArrival(general);
        reception.registerArrival(firstEmergency);
        reception.registerArrival(secondEmergency);
        assert.deepEqual(
            [reception.callNext(), reception.callNext(), reception.callNext()],
            [firstEmergency, secondEmergency, general]
        );
    }],
    ["Empty reception returns null", () => {
        assert.equal(new Reception().callNext(), null);
    }],
    ["Editor undoes and redoes a deletion in its original position", () => {
        const editor = new Editor();
        for (const id of ["A", "B", "C"]) {
            editor.add("Lola", { id });
        }
        const history = editor.registry.getHistory("Lola");
        const ids = () => history.toArray().map(item => item.id);
        assert.equal(editor.delete("Lola", item => item.id === "B").id, "B");
        assert.deepEqual(ids(), ["A", "C"]);
        assert.equal(editor.undo().type, "delete");
        assert.deepEqual(ids(), ["A", "B", "C"]);
        assert.equal(editor.redo().type, "delete");
        assert.deepEqual(ids(), ["A", "C"]);
    }],
    ["Editor handles empty actions and clears redo after a new edit", () => {
        const editor = new Editor();
        assert.equal(editor.undo(), null);
        assert.equal(editor.redo(), null);
        assert.equal(editor.delete("Unknown", () => true), null);
        editor.add("Lola", { id: "A" });
        editor.undo();
        editor.add("Lola", { id: "B" });
        assert.equal(editor.redo(), null);
    }],
    ["Catalog finds a nested service and discounts the package once", () => {
        assert.equal(countServices(catalog), 10);
        assert.equal(getDepth(catalog), 4);
        assert.equal(findService(catalog, "Cat spay").price, 280000);
        assert.deepEqual(getServicePath(catalog, "Cat spay"), ["Patitas", "Surgery", "Sterilization", "Cat spay"]);
        const surgery = catalog.subcategories.find(category => category.name === "Surgery");
        assert.equal(getPackagePrice(surgery), 702000);
        assert.deepEqual(getServicesInRange(catalog, 100000, 100000).map(service => service.name), ["Eye examination"]);
    }],
    ["Empty catalog handles lookup, filtering, and pricing", () => {
        const empty = { name: "Empty", services: [], subcategories: [] };
        assert.equal(countServices(empty), 0);
        assert.equal(getDepth(empty), 1);
        assert.equal(findService(empty, "Missing"), null);
        assert.equal(getServicePath(empty, "Missing"), null);
        assert.equal(getPackagePrice(empty), 0);
        assert.deepEqual(getServicesInRange(empty, 0, 100000), []);
    }],
    ["Morning simulation reproduces service order and waiting times", () => {
        const appointments = simulateMorning();
        assert.deepEqual(appointments.map(item => item.pet), ["Toby", "Luna", "Kira", "Rocky", "Max", "Simón", "Nala"]);
        assert.deepEqual(appointments.map(item => item.waitingTime), [0, 10, 15, 0, 75, 80, 80]);
        assert.equal(appointments.at(-1).finishTime, "10:20");
    }],
    ["Demo prints five sections and leaves all consultations under the correct pets", () => {
        const output = [];
        const originalLog = console.log;
        const originalTable = console.table;
        let registry;
        try {
            console.log = message => output.push(message);
            console.table = () => {};
            registry = runDemo();
        } finally {
            console.log = originalLog;
            console.table = originalTable;
        }
        const sections = output.map(line => line.match(/^\n([1-5])\. /)?.[1]).filter(Boolean);
        assert.deepEqual(sections, ["1", "2", "3", "4", "5"]);
        assert.ok(output.includes("Surgery package with a 10% discount is 702,000 COP."));
        const completed = [];
        for (const [pet, history] of registry.registry) {
            history.traverse(appointment => {
                if (appointment.id) {
                    assert.equal(appointment.pet, pet);
                    completed.push(appointment.id);
                }
            });
        }
        assert.equal(completed.length, 7);
        assert.equal(new Set(completed).size, 7);
        assert.equal(registry.getHistory("Toby").getSize(), 4);
        assert.equal(registry.getHistory("Luna").search(item => item.id === "ATT-2").pet, "Luna");
        assert.equal(registry.getHistory("Max").search(item => item.id === "ATT-2"), null);
    }]
];

let failures = 0;
for (const [name, test] of cases) {
    try {
        test();
        console.log(`OK   ${name}`);
    } catch (error) {
        failures++;
        console.error(`FALLA ${name}`);
        console.error(error);
    }
}

console.log(`\n${cases.length - failures}/${cases.length} checks passed.`);
process.exitCode = failures === 0 ? 0 : 1;

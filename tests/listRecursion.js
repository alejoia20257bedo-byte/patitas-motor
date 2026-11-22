const assert = require("node:assert/strict");
const LinkedList = require("../src/ListaEnlazada");
const clinic = require("../src/report");

function captureOutput(print) {
    const output = [];
    const originalLog = console.log;
    try {
        console.log = appointment => output.push(appointment);
        print();
    } finally {
        console.log = originalLog;
    }
    return output;
}

const vaccination = appointment => appointment.motivo === "Annual vaccination";
const absent = () => false;

for (const [pet, count, cost, vaccinationDate, reverseDates] of [
    ["Lola", 3, 275000, "02/02", ["20/05", "15/03", "02/02"]],
    ["Toby", 3, 265000, "05/04", ["05/04", "12/01", "10/01"]],
    ["Mía", 2, 280000, null, ["25/02", "18/02"]],
]) {
    const history = clinic.getHistory(pet);
    const original = history.toArray();

    assert.equal(history.tamanioRecursivo(), history.getSize());
    assert.equal(history.tamanioRecursivo(), count);
    assert.equal(history.costoTotalRecursivo(), history.costoTotal());
    assert.equal(history.costoTotalRecursivo(), cost);

    const match = history.buscarRecursivo(vaccination);
    assert.equal(match, history.search(vaccination));
    assert.equal(match?.fecha ?? null, vaccinationDate);
    assert.equal(history.buscarRecursivo(absent), history.search(absent));
    assert.equal(history.buscarRecursivo(() => true), original[0]);

    const reverseOutput = captureOutput(() => history.imprimirAlReves());
    assert.deepEqual(reverseOutput, captureOutput(() => history.printInReverse()));
    assert.deepEqual(reverseOutput.map(appointment => appointment.fecha), reverseDates);
    assert.deepEqual(history.toArray(), original);
    console.log(`${pet}: recursive and iterative results match`);
}

const empty = new LinkedList();
assert.equal(empty.tamanioRecursivo(), 0);
assert.equal(empty.costoTotalRecursivo(), 0);
assert.equal(empty.buscarRecursivo(() => assert.fail("Unexpected predicate call")), null);
assert.deepEqual(captureOutput(() => empty.imprimirAlReves()), []);

const largeHistory = new LinkedList();
const largeCount = 100_000;
for (let id = 1; id <= largeCount; id++) {
    largeHistory.addAtTheEnd({ id, costo: 1 });
}

assert.equal(largeHistory.getSize(), largeCount);
assert.equal(largeHistory.costoTotal(), largeCount);
assert.equal(largeHistory.search(appointment => appointment.id === largeCount)?.id, largeCount);
assert.throws(() => largeHistory.tamanioRecursivo(), error => {
    assert.equal(error.toString(), "RangeError: Maximum call stack size exceeded");
    console.log(`Node ${process.version}, ${largeCount} appointments: ${error}`);
    return true;
});
assert.equal(largeHistory.getSize(), largeCount);

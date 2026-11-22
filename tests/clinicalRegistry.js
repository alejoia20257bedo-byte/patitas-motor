const ClinicalRegistry = require("../src/dominio/ClinicalRegistry");

const registry = new ClinicalRegistry();

registry.registerAppointment("Lola", {
    id: "A",
    reason: "Vaccination"
});

const history = registry.getHistory("Lola");

console.log(history.toArray());
// [{ id: "A", reason: "Vaccination" }]

console.log(registry.getHistory("Unknown"));
// null
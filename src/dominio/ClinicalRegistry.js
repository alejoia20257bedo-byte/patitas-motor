const LinkedList = require('../estructuras/LinkedList');

class ClinicalRegistry {
    constructor() {
        this.registry = new Map();
    }
    registerAppointment(pet, appointment) {
        // Check if pet already has a registry
        if (!this.registry.has(pet)) {
            this.registry.set(pet, new LinkedList());
        }
        // Add appointment to the pet's registry
        const petHistory = this.registry.get(pet);
        petHistory.addAtTheEnd(appointment);
    }
    getHistory(pet) {
        return this.registry.get(pet) ?? null;
    }
}

module.exports = ClinicalRegistry;
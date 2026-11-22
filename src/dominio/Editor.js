const Stack = require("../estructuras/Stack");
const ClinicalRegistry = require("./ClinicalRegistry");

class Editor {
    constructor() {
        this.registry = new ClinicalRegistry();
        this.undoStack = new Stack()
        this.redoStack = new Stack()
    }
    add(pet, appointment) {
        this.registry.registerAppointment(pet, appointment);
        let action = {
            'type': "add",
            pet: pet,
            appointment: appointment
        }
        this.undoStack.push(action);
        this.redoStack = new Stack();
    }
    delete(pet, condition) {
        const history = this.registry.getHistory(pet);
        if (history === null) {
            return null;
        }
        const index = history.indexOf(condition);
        if (index === -1) {
            return null
        }
        const removedAppointment = history.delete(condition);
        let action = {
            type: 'delete',
            pet: pet,
            appointment: removedAppointment,
            index: index
        }
        this.undoStack.push(action)
        this.redoStack = new Stack();
        return removedAppointment
    }
    undo() {
        if (this.undoStack.isEmpty()) {
            return null;
        }
        const action = this.undoStack.pop();
        const history = this.registry.getHistory(action.pet);

        if (action.type === "add") {
            history.delete((item) => item === action.appointment);
        } else if (action.type === "delete") {
            history.insertAt(action.index, action.appointment);
        }
        this.redoStack.push(action);
        return action;
    }
    redo() {
        if (this.redoStack.isEmpty()) {
            return null;
        }
        const action = this.redoStack.pop();
        const history = this.registry.getHistory(action.pet);
        if (action.type === "add") {
            history.addAtTheEnd(action.appointment);
        } else if (action.type === "delete") {
            history.delete((item) => item === action.appointment);
        }
        this.undoStack.push(action);
        return action;
    }
}

module.exports = Editor;
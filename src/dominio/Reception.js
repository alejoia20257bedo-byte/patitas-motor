const Queue = require("../estructuras/Queue");

class Reception{
    constructor() {
        this.emergencies = new Queue()
        this.general = new Queue()
    }
    registerArrival(turn) {
        if (turn.type === "Emergency") {
            this.emergencies.enqueue(turn)
        } else if (turn.type === "General") {
            this.general.enqueue(turn)
        }
    }
    callNext() {
        if (!this.emergencies.isEmpty()) {
            return this.emergencies.dequeue()
        } else if (!this.general.isEmpty()) {
            return this.general.dequeue()
        } else {
            return null 
        }
    }
}

module.exports = Reception
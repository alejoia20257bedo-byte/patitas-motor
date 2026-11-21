const Queue = require("./cola");

class Reception{
    constructor() {
        this.emergencies = new Queue()
        this.general = new Queue()
    }
    registerArrival(turn) {
        if (turn.tipo === "Emergency") {
            this.emergencies.enqueue(turn)
        } else if (turn.tipo === "General") {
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
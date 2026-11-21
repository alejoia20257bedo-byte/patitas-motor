const Nodo = require("./Nodo");

class Stack {
    constructor() {
        // What properties should a stack have?
        this.top = null;
        this.size = 0;
    }
    push(data) {
        const nodo = new Nodo(data);
        nodo.next = this.top;
        this.top = nodo;
        this.size++;
    }
    pop() {
        if (!this.top) {
            return null;
        }
        const nodo = this.top;
        this.top = nodo.next;
        this.size--;
        return nodo.data;
    }
    // This method returns the data stored in the top node without removing it.
    peek() {
        if (this.isEmpty()) {
            return null
        }
        return this.top.data
    }
    // This method returns a Boolean (true or false) indicating whether the stack contains any elements.
    isEmpty() {
        return this.size === 0
    }

    getSize() {
        return this.size
    }
}

module.exports = Stack;
const Node = require("./Node");

class Stack {
    constructor() {
        // What properties should a stack have?
        this.top = null;
        this.size = 0;
    }
    push(data) {
        const node = new Node(data);
        node.next = this.top;
        this.top = node;
        this.size++;
    }
    pop() {
        if (!this.top) {
            return null;
        }
        const node = this.top;
        this.top = node.next;
        this.size--;
        return node.data;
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
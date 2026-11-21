const Nodo = require("../src/Nodo");

class LinkedList {
    constructor(){
        this.head = null;
        this.tail = null;
        this.size = 0;
    }
    addAtTheEnd(data) {
        const newNode = new Nodo(data);
        if (this.isEmpty()) {
            this.head = newNode;
            this.tail = newNode;
        } else {
            this.tail.next = newNode;
            this.tail = newNode;
        }
        this.size++;
    }
    addAtTheBeginning(data) {
        const newNode = new Nodo(data);
        if (this.isEmpty()) {
            this.head = newNode;
            this.tail = newNode;
        } else {
            newNode.next = this.head;
            this.head = newNode;
        }
        this.size++;
    }
    // 2. Exercise 6 — Implementing traverse(callback)
    traverse() {}
    toArray() {}
    isEmpty() {
        return this.size === 0;
    }
    getSize() {
        return this.size;
    }
}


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
    traverse(callback) {
        let currentNode = this.head;
        while(currentNode !== null){
            callback(currentNode.data);
            currentNode = currentNode.next;
        }
    }
    toArray() {
        let result = [];
        this.traverse((eachData) => {
            result.push(eachData)
        });
        return result
    }
    isEmpty() {
        return this.size === 0;
    }
    getSize() {
        return this.size;
    }
}

module.exports = LinkedList;
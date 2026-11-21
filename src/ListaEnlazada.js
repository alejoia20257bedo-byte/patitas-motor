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
    search(condition) {
        let current = this.head;
        while(current !== null){
            if(condition(current.data)){
                return current.data;
            }
            current = current.next;
        }
        return null;
    }
    insertAfter(condition, data) {
        let current = this.head;
        while(current !== null){
            if(condition(current.data)){
                const newNode = new Nodo(data);
                newNode.next = current.next;
                current.next = newNode;
                if(current === this.tail){
                    this.tail = newNode;
                }
                this.size++;
                return true;
            }
            current = current.next;
        }
    }
    delete(condition) {
        let previous = null
        let current = this.head
        while(current !== null){
            if(condition(current.data)){
                if(current === this.head){
                    this.head = current.next;
                }else{
                    previous.next = current.next;
                }
                if (current === this.tail) {
                    this.tail = previous;
                }
                this.size--;
                return current.data;
            }
            previous = current;
            current = current.next;
        }
        return null;
    }
}

module.exports = LinkedList;
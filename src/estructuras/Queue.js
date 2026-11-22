const Node = require("./Node")

class Queue {
    constructor() {
        this.front = null;
        this.rear = null;
        this.size = 0;
    }
    // Add a patient to the end
    enqueue(data) {
        const newNode = new Node(data);
        if (this.isEmpty()) {
            this.front = newNode;
            this.rear = newNode;
        } else {
            this.rear.next = newNode;
            this.rear = newNode;
        }
        this.size++;
    }
    // Remove and return the first patient
    dequeue() {
        if (this.isEmpty()) {
            return null;
        }
        const patient = this.front.data;
        this.front = this.front.next;
        this.size--;
        if (this.isEmpty()) {
            this.rear = null;
        }
        return patient;
    }
    // View the next patient without removing them
    peek() {
        if (this.isEmpty()) {
            return null;
        }
        return this.front.data;
    }
    // Check whether the queue is empty
    isEmpty() {
        return this.size === 0
    }
    // Return the number of patients waiting
    getSize() {
        return this.size
    }
}

module.exports = Queue;
const Nodo = require("../src/Nodo");

class LinkedList {
    constructor() {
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
        while (currentNode !== null) {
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
    tamanioRecursivo() {
        function contar(nodo) {
            if (nodo === null) {
                return 0;
            }
            return 1 + contar(nodo.next);
        }

        return contar(this.head);
    }
    costoTotal() {
        let total = 0;
        this.traverse(atencion => {
            total += atencion.costo;
        });
        return total;
    }
    costoTotalRecursivo() {
        function sumar(nodo, total) {
            if (nodo === null) {
                return total;
            }
            return sumar(nodo.next, total + nodo.data.costo);
        }

        return sumar(this.head, 0);
    }
    buscarRecursivo(condicion) {
        function buscar(nodo) {
            if (nodo === null) {
                return null;
            }
            if (condicion(nodo.data)) {
                return nodo.data;
            }
            return buscar(nodo.next);
        }

        return buscar(this.head);
    }
    imprimirAlReves() {
        function imprimir(nodo) {
            if (nodo === null) {
                return;
            }
            imprimir(nodo.next);
            console.log(nodo.data);
        }

        imprimir(this.head);
    }
    printInReverse() {
        const appointments = this.toArray();
        for (let index = appointments.length - 1; index >= 0; index--) {
            console.log(appointments[index]);
        }
    }
    search(condition) {
        let current = this.head;
        while (current !== null) {
            if (condition(current.data)) {
                return current.data;
            }
            current = current.next;
        }
        return null;
    }
    insertAfter(condition, data) {
        let current = this.head;
        while (current !== null) {
            if (condition(current.data)) {
                const newNode = new Nodo(data);
                newNode.next = current.next;
                current.next = newNode;
                if (current === this.tail) {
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
        while (current !== null) {
            if (condition(current.data)) {
                if (current === this.head) {
                    this.head = current.next;
                } else {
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
    indexOf(condition) {
        let current = this.head;
        let index = 0;
        while (current !== null) {
            if (condition(current.data)) {
                return index;
            }
            current = current.next;
            index++;
        }
        return -1;
    }
    insertAt(index, data) {
        if (!Number.isInteger(index) || index < 0 || index > this.size) {
            return false;
        }
        if (index === 0) {
            this.addAtTheBeginning(data);
            return true;
        }
        if (index === this.size) {
            this.addAtTheEnd(data);
            return true;
        }
        let previous = this.head;
        for (let i = 0; i < index - 1; i++) {
            previous = previous.next;
        }
        const newNode = new Nodo(data);
        newNode.next = previous.next;
        previous.next = newNode;
        this.size++;
        return true;
    }
}

module.exports = LinkedList;

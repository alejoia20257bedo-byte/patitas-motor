class Node {
    constructor(data) {
        this.data = data;
        // null means the node doesn't point to another node yet.
        this.next = null;
    }
}

module.exports = Node;
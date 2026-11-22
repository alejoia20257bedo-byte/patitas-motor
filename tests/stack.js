const assert = require("node:assert/strict");
const Stack = require("../src/estructuras/Stack");

const stack = new Stack();
assert.equal(stack.isEmpty(), true);
assert.equal(stack.getSize(), 0);
stack.push("Add A");
stack.push("Add B");
stack.push("Add C");
console.log("All stack tests passed!")
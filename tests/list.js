
const assert = require("node:assert/strict");
const LinkedList = require("../src/ListaEnlazada");

// Helper function to verify the list's state
function checkList(list, expectedData, expectedHead, expectedTail) {
    assert.deepEqual(list.toArray(), expectedData);
    assert.equal(list.getSize(), expectedData.length);
    assert.equal(list.head?.data, expectedHead);
    assert.equal(list.tail?.data, expectedTail);
}

// TEST 1: Add to the end of an empty list
{
    const list = new LinkedList();

    assert.equal(list.isEmpty(), true);

    list.addAtTheEnd("A");

    checkList(list, ["A"], "A", "A");
    assert.equal(list.head, list.tail);

    console.log("✅ Test 1 passed");
}

// TEST 2: Add to the end of a list with one node
{
    const list = new LinkedList();

    list.addAtTheEnd("A");
    list.addAtTheEnd("B");

    checkList(list, ["A", "B"], "A", "B");

    console.log("✅ Test 2 passed");
}

// TEST 3: Add to the end of a list with multiple nodes
{
    const list = new LinkedList();

    list.addAtTheEnd("A");
    list.addAtTheEnd("B");
    list.addAtTheEnd("C");
    list.addAtTheEnd("D");

    checkList(list, ["A", "B", "C", "D"], "A", "D");

    console.log("✅ Test 3 passed");
}

// TEST 4: Add to the beginning of an empty list
{
    const list = new LinkedList();

    assert.equal(list.isEmpty(), true);

    list.addAtTheBeginning("A");

    checkList(list, ["A"], "A", "A");
    assert.equal(list.head, list.tail);

    console.log("✅ Test 4 passed");
}

// TEST 5: Add to the beginning of a list with one node
{
    const list = new LinkedList();

    list.addAtTheBeginning("A");
    list.addAtTheBeginning("B");

    checkList(list, ["B", "A"], "B", "A");

    console.log("✅ Test 5 passed");
}

// TEST 6: Add to the beginning of a list with multiple nodes
{
    const list = new LinkedList();

    list.addAtTheEnd("A");
    list.addAtTheEnd("B");
    list.addAtTheEnd("C");
    list.addAtTheBeginning("D");

    checkList(list, ["D", "A", "B", "C"], "D", "C");

    console.log("✅ Test 6 passed");
}

console.log("\n🎉 All six linked list tests passed!");


const assert = require("node:assert/strict");
const LinkedList = require("../src/estructuras/LinkedList");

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



/*
 * MINI-CHALLENGE 3
 * Testing linked list edge cases
 */

// Helper function to check the list's state
function verifyList(list, expectedData) {
    assert.deepEqual(list.toArray(), expectedData);
    assert.equal(list.getSize(), expectedData.length);
    // ?. (optional chaining): Accesses data only when head isn't null or undefined.
    // ?? (nullish coalescing): Uses the value on the right when the value on the left is null or undefined.
    assert.equal(list.head?.data ?? null, expectedData[0] ?? null);
    assert.equal(
        list.tail?.data ?? null,
        expectedData.at(-1) ?? null
    );

    // An empty list must have no head or tail.
    if (expectedData.length === 0) {
        assert.equal(list.head, null);
        assert.equal(list.tail, null);
        assert.equal(list.isEmpty(), true);
    } else {
        assert.equal(list.isEmpty(), false);
        assert.equal(list.tail.next, null);
    }
}

// TEST 1: Delete from an empty list
{
    const list = new LinkedList();

    const deleted = list.delete(data => data === "A");

    assert.equal(deleted, null);
    verifyList(list, []);

    console.log("✅ Test 1 passed: Delete from empty list");
}

// TEST 2: Delete the only node
{
    const list = new LinkedList();
    list.addAtTheEnd("A");

    const deleted = list.delete(data => data === "A");

    assert.equal(deleted, "A");
    verifyList(list, []);

    console.log("✅ Test 2 passed: Delete the only node");
}

// TEST 3: Delete the head
{
    const list = new LinkedList();

    list.addAtTheEnd("A");
    list.addAtTheEnd("B");
    list.addAtTheEnd("C");

    const deleted = list.delete(data => data === "A");

    assert.equal(deleted, "A");
    verifyList(list, ["B", "C"]);

    console.log("✅ Test 3 passed: Delete the head");
}

// TEST 4: Delete the tail
{
    const list = new LinkedList();

    list.addAtTheEnd("A");
    list.addAtTheEnd("B");
    list.addAtTheEnd("C");

    const deleted = list.delete(data => data === "C");

    assert.equal(deleted, "C");
    verifyList(list, ["A", "B"]);

    // The previous node must become the new tail.
    assert.equal(list.tail.data, "B");
    assert.equal(list.tail.next, null);

    console.log("✅ Test 4 passed: Delete the tail");
}

// TEST 5: Delete nonexistent data
{
    const list = new LinkedList();

    list.addAtTheEnd("A");
    list.addAtTheEnd("B");

    const originalHead = list.head;
    const originalTail = list.tail;

    const deleted = list.delete(data => data === "Z");

    assert.equal(deleted, null);
    verifyList(list, ["A", "B"]);

    // Head and tail must remain unchanged.
    assert.equal(list.head, originalHead);
    assert.equal(list.tail, originalTail);

    console.log("✅ Test 5 passed: Delete nonexistent data");
}

// TEST 6: Insert after the tail
{
    const list = new LinkedList();

    list.addAtTheEnd("A");
    list.addAtTheEnd("B");

    list.insertAfter(data => data === "B", "C");

    verifyList(list, ["A", "B", "C"]);

    // The newly inserted node must become the tail.
    assert.equal(list.tail.data, "C");
    assert.equal(list.tail.next, null);

    console.log("✅ Test 6 passed: Insert after the tail");
}

console.log("\n🎉 All six Mini-Challenge 3 tests passed!");

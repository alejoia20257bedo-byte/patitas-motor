
const assert = require("node:assert/strict");
const Editor = require("../src/dominio/Editor");

const editor = new Editor();
const PET = "Lola";

// ----------------------------------
// TEST APPOINTMENTS
// ----------------------------------

const A = { id: "A", reason: "Vaccination" };
const B = { id: "B", reason: "Skin examination" };
const C = { id: "C", reason: "Dental cleaning" };

// ----------------------------------
// HELPER FUNCTIONS
// ----------------------------------

// Get the current clinical history as IDs.
function getHistory() {
    const history = editor.registry.getHistory(PET);

    if (history === null) {
        return [];
    }

    return history.toArray().map(item => item.id);
}

// Read the actions in a stack without modifying it.
// The first action in the array is the TOP.
function getStackActions(stack) {
    const actions = [];
    let current = stack.top;

    while (current !== null) {
        actions.push(
            `${current.data.type} ${current.data.appointment.id}`
        );
        current = current.next;
    }

    return actions;
}

// Verify the history and both stacks after each step.
function checkState(step, expectedHistory, expectedUndo, expectedRedo) {
    const actualHistory = getHistory();
    const actualUndo = getStackActions(editor.undoStack);
    const actualRedo = getStackActions(editor.redoStack);

    assert.deepEqual(actualHistory, expectedHistory);
    assert.deepEqual(actualUndo, expectedUndo);
    assert.deepEqual(actualRedo, expectedRedo);

    console.log(`\n✅ ${step}`);
    console.log("History:", actualHistory.join(" → ") || "Empty");
    console.log("Undo stack (top first):", actualUndo);
    console.log("Redo stack (top first):", actualRedo);
}

// ----------------------------------
// STEP 1: ADD A
// ----------------------------------

editor.add(PET, A);

checkState(
    "Step 1: Add A",
    ["A"],
    ["add A"],
    []
);

// ----------------------------------
// STEP 2: ADD B
// ----------------------------------

editor.add(PET, B);

checkState(
    "Step 2: Add B",
    ["A", "B"],
    ["add B", "add A"],
    []
);

// ----------------------------------
// STEP 3: DELETE A
// ----------------------------------

const deleted = editor.delete(
    PET,
    appointment => appointment.id === "A"
);

assert.strictEqual(deleted, A);

checkState(
    "Step 3: Delete A",
    ["B"],
    ["delete A", "add B", "add A"],
    []
);

// ----------------------------------
// STEP 4: UNDO
// ----------------------------------

editor.undo();

checkState(
    "Step 4: Undo deletion of A",
    ["A", "B"],
    ["add B", "add A"],
    ["delete A"]
);

// ----------------------------------
// STEP 5: UNDO
// ----------------------------------

editor.undo();

checkState(
    "Step 5: Undo addition of B",
    ["A"],
    ["add A"],
    ["add B", "delete A"]
);

// ----------------------------------
// STEP 6: REDO
// ----------------------------------

editor.redo();

checkState(
    "Step 6: Redo addition of B",
    ["A", "B"],
    ["add B", "add A"],
    ["delete A"]
);

// ----------------------------------
// STEP 7: ADD C
// ----------------------------------

editor.add(PET, C);

checkState(
    "Step 7: Add C (clear redo)",
    ["A", "B", "C"],
    ["add C", "add B", "add A"],
    []
);

// ----------------------------------
// STEP 8: REDO
// ----------------------------------

const redoResult = editor.redo();

// Redo must do nothing because the stack is empty.
assert.equal(redoResult, null);

checkState(
    "Step 8: Redo does nothing",
    ["A", "B", "C"],
    ["add C", "add B", "add A"],
    []
);

// ----------------------------------
// EXTRA EDGE-CASE TESTS
// ----------------------------------

// Test invalid deletion: it must not alter the history
// or either stack.
const missingDeletion = editor.delete(
    PET,
    appointment => appointment.id === "D"
);

assert.equal(missingDeletion, null);

checkState(
    "Extra: Delete nonexistent appointment",
    ["A", "B", "C"],
    ["add C", "add B", "add A"],
    []
);

// Test Undo and Redo on a fresh empty editor.
const emptyEditor = new Editor();

assert.equal(emptyEditor.undo(), null);
assert.equal(emptyEditor.redo(), null);

console.log("\n✅ Empty Undo/Redo handled correctly");
console.log("\n🎉 All Editor tests passed!");

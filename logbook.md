# Development Logbook — Patitas

## 1. Project Overview

The goal of this project is to understand the basic structure of a singly linked list in JavaScript.

The project represents the medical history of Lola, a four-year-old cat, using nodes. Each node contains information about a veterinary appointment and a reference to the next node.

## 2. Node Structure

I created a `Nodo` class in `src/Nodo.js`.

Each node contains two properties:

- **`data`:** Stores the veterinary appointment information.
- **`next`:** Stores a reference to the next node. Its initial value is `null`.

Each appointment contains a date (`fecha`), reason (`motivo`), veterinarian (`veterinario`), and cost (`costo`).

## 3. Linking the Nodes

I created three nodes containing Lola's appointments and connected them manually in chronological order.

The variable `head` references the first node, which is the starting point for traversing the linked list.

### Node Diagram

```text
       head
        |
        v
+-------------------+
| Node 1            |
| Vaccination       |
| 02/02             |
| Cost: $85,000     |
+-------------------+
        |
        | next
        v
+-------------------+
| Node 2            |
| Weight check      |
| 15/03             |
| Cost: $40,000     |
+-------------------+
        |
        | next
        v
+-------------------+
| Node 3            |
| Dental cleaning   |
| 20/05             |
| Cost: $150,000    |
+-------------------+
        |
        | next
        v
       null
```

## 4. Traversing the Linked List

I used a `while` loop to visit each node, starting from `head`.

During each iteration, the program:

1. Checks whether the current node is different from `null`.
2. Prints the appointment information stored in `current.data`.
3. Moves to the next node using `current.next`.

The traversal stops when `current` becomes `null`.

This approach does not require arrays or indexes because each node stores a reference to the next node.

## 5. Calculating the Total Cost

I implemented a second traversal to calculate the total cost of Lola's medical history.

I used an accumulator called `totalCost`, initialized to `0`. During each iteration, the current appointment's cost is added to the accumulator.

| Appointment | Cost |
|---|---:|
| Vaccination | $85,000 |
| Weight check | $40,000 |
| Dental cleaning | $150,000 |
| **Total** | **$275,000** |

The final result is **$275,000 COP**.

## 6. Experiment: Breaking a Connection

To understand the importance of object references, the next experiment is to intentionally break the connection between the first and second nodes.

The experiment changes the first node's `next` property to `null`.

### Diagram After Breaking the Link

```text
       head
        |
        v
+-------------------+
| Node 1            |
| Vaccination       |
+-------------------+
        |
        v
       null


+-------------------+       +-------------------+
| Node 2            | ----> | Node 3            |
| Weight check      |       | Dental cleaning   |
+-------------------+       +-------------------+
                                     |
                                     v
                                    null
```

### Expected Behavior

Starting from `head`, the traversal should only visit the first appointment.

This happens because `node1.next` no longer references `node2`. Instead, it contains `null`, which causes the `while` loop to stop.

The second and third nodes are no longer reachable from `head`, although they may still be accessible through other variables.

### Experiment Result

**To complete after testing:**

- Number of appointments printed:
- Observed output:
- Did the result match the prediction?

## 7. What I Learned

Through this project, I practiced:

- Creating JavaScript classes and objects.
- Using constructors and the `this` keyword.
- Exporting and importing modules with `module.exports` and `require()`.
- Connecting objects through references.
- Understanding the role of the head in a linked list.
- Traversing nodes using a `while` loop.
- Using an accumulator to calculate a total.
- Understanding how breaking a reference affects traversal.

The most important concept is that **linked lists depend on references between nodes**. If a connection is broken, the traversal can no longer reach the nodes beyond that point.


# Mini-Challenge 2 — Linked List Insertion

## 1. Objective

The goal of this challenge is to implement a singly linked list that allows inserting nodes at the beginning and at the end in constant time, **O(1)**.

To achieve this, the list maintains three properties:

- **`head`**: A reference to the first node.
- **`tail`**: A reference to the last node.
- **`size`**: The total number of nodes.

Each node contains `data` and `next`.

## 2. Inserting at the End

### Case 1: Empty List

**Before:**

```text
head → null
tail → null
size = 0
```

**After inserting A:**

```text
head ─┐
      v
      A → null
      ^
tail ─┘

size = 1
```

**Reference changes:**
- `head` points to A.
- `tail` points to A.
- A's `next` remains `null`.
- `size` increases from 0 to 1.

### Case 2: List with One Node

**Before:**

```text
head → A → null
        ↑
       tail

size = 1
```

**After inserting B:**

```text
head → A → B → null
            ↑
           tail

size = 2
```

**Reference changes:**
- A's `next` now points to B.
- `tail` changes from A to B.
- `head` remains A.
- `size` increases from 1 to 2.

### Case 3: List with Multiple Nodes

**Before:**

```text
head → A → B → C → null
                ↑
               tail

size = 3
```

**After inserting D:**

```text
head → A → B → C → D → null
                    ↑
                   tail

size = 4
```

**Reference changes:**
- C's `next` now points to D.
- `tail` changes from C to D.
- `head` remains A.
- `size` increases from 3 to 4.

## 3. Inserting at the Beginning

### Case 4: Empty List

**Before:**

```text
head → null
tail → null
size = 0
```

**After inserting A:**

```text
head ─┐
      v
      A → null
      ^
tail ─┘

size = 1
```

**Reference changes:**
- `head` points to A.
- `tail` points to A.
- A's `next` remains `null`.
- `size` increases from 0 to 1.

### Case 5: List with One Node

**Before:**

```text
head → A → null
        ↑
       tail

size = 1
```

**After inserting B at the beginning:**

```text
head → B → A → null
            ↑
           tail

size = 2
```

**Reference changes:**
- B's `next` points to A.
- `head` changes from A to B.
- `tail` remains A.
- `size` increases from 1 to 2.

### Case 6: List with Multiple Nodes

**Before:**

```text
head → A → B → C → null
                ↑
               tail

size = 3
```

**After inserting D at the beginning:**

```text
head → D → A → B → C → null
                    ↑
                   tail

size = 4
```

**Reference changes:**
- D's `next` points to A.
- `head` changes from A to D.
- `tail` remains C.
- `size` increases from 3 to 4.

## 4. Time Complexity Analysis

Both insertion methods must run in **O(1)** time.

| Method | Time complexity | Explanation |
|---|---|---|
| `agregarAlFinal(data)` | O(1) | Uses the tail reference to insert without traversing the list. |
| `agregarAlInicio(data)` | O(1) | Uses the head reference to insert without traversing the list. |
| `recorrer(callback)` | O(n) | Visits every node once. |
| `aArreglo()` | O(n) | Visits all nodes and copies their data into an array. |
| `estaVacia()` | O(1) | Checks whether the list is empty. |
| `obtenerTamanio()` | O(1) | Returns the stored size without counting nodes. |

Here, **n** represents the number of nodes in the linked list.

## 5. Key Observations

1. When the list is empty, the first inserted node becomes both the head and the tail.
2. When inserting at the end, only the previous tail's `next` reference and the list's tail reference need to change.
3. When inserting at the beginning, the new node points to the previous head, and the head reference is updated.
4. Every insertion increases the size by one.
5. Maintaining both head and tail references allows insertion at either end in constant time, regardless of the number of existing nodes.

## 6. Conclusion

A linked list can efficiently insert elements at either end by maintaining direct references to its first and last nodes.

Unlike traversal, insertion at the beginning or end does not require visiting existing nodes. This makes both operations O(1), even when the list contains many medical appointments.

# Mini-Challenge 2 — Implementation and Test Results

## 1. Implementation Overview

In this challenge, I implemented a singly linked list in JavaScript using the `LinkedList` class and the `Nodo` class from Mini-Challenge 1.

The main objective was to automate the insertion of nodes at the beginning and end of a linked list without traversing existing nodes.

The `LinkedList` class maintains three properties:

- **`head`:** References the first node in the list.
- **`tail`:** References the last node in the list.
- **`size`:** Keeps track of the total number of nodes.

When a new linked list is created, both `head` and `tail` are initialized to `null`, and `size` is initialized to `0`.

## 2. Implemented Methods

### `addAtTheEnd(data)`

Creates a new node and inserts it at the end of the list.

If the list is empty, both `head` and `tail` reference the new node.

Otherwise, the previous tail's `next` property is updated to reference the new node, and `tail` is updated.

Finally, `size` increases by one.

**Time complexity: O(1)** because no traversal is required.

### `addAtTheBeginning(data)`

Creates a new node and inserts it at the beginning of the list.

If the list is empty, both `head` and `tail` reference the new node.

Otherwise, the new node's `next` property references the previous head, and `head` is updated to the new node.

Finally, `size` increases by one.

**Time complexity: O(1)** because only a fixed number of references are updated.

### `traverse(callback)`

Visits every node in the linked list, starting from `head`.

During each iteration, the method executes the provided callback with the current node's data and moves to the next node.

The traversal stops when the current node becomes `null`.

**Time complexity: O(n)** because every node must be visited.

### `toArray()`

Converts the linked list into a JavaScript array containing the data stored in each node.

This method reuses `traverse(callback)` and uses `push()` to collect the elements in their original order.

**Time complexity: O(n)** because all nodes must be visited.

### `isEmpty()`

Returns `true` when the list contains zero nodes and `false` otherwise.

**Time complexity: O(1)** because it only checks the `size` property.

### `getSize()`

Returns the number of nodes currently stored in the list.

**Time complexity: O(1)** because the size is maintained during insertion.

## 3. Time Complexity Analysis

| Method | Time Complexity | Extra Space |
|---|---|---|
| `addAtTheEnd(data)` | O(1) | O(1) |
| `addAtTheBeginning(data)` | O(1) | O(1) |
| `traverse(callback)` | O(n) | O(1)* |
| `toArray()` | O(n) | O(n) |
| `isEmpty()` | O(1) | O(1) |
| `getSize()` | O(1) | O(1) |

*n represents the number of nodes. The traversal complexity assumes the callback performs constant-time work and uses constant additional space.*

Both insertion methods have O(1) complexity because the list stores direct references to its first and last nodes.

## 4. Test Cases

I created six test scenarios in `tests/list.js` using Node.js's built-in `assert` module.

Each test checks the list's expected data order, head value, tail value, and size.

### Test Results

| Test | Scenario | Expected Order | Result |
|---|---|---|---|
| 1 | Insert at end of empty list | A | Passed |
| 2 | Insert at end of one-node list | A → B | Passed |
| 3 | Insert at end of multi-node list | A → B → C → D | Passed |
| 4 | Insert at beginning of empty list | A | Passed |
| 5 | Insert at beginning of one-node list | B → A | Passed |
| 6 | Insert at beginning of multi-node list | D → A → B → C | Passed |

### Console Output

```text
✅ Test 1 passed
✅ Test 2 passed
✅ Test 3 passed
✅ Test 4 passed
✅ Test 5 passed
✅ Test 6 passed

🎉 All six linked list tests passed!
```

**Result: 6 out of 6 tests passed (100%).**

The tests completed without assertion errors, confirming that the checked operations produced the expected results.

## 5. Key Observations

1. Maintaining both `head` and `tail` allows efficient insertion at either end of the linked list.
2. Inserting the first node requires updating both references because the node is simultaneously the first and last element.
3. Inserting at the beginning does not change the tail when the list is nonempty.
4. Inserting at the end does not change the head when the list is nonempty.
5. Updating `size` after each insertion allows the list's length to be retrieved without traversal.
6. Using callbacks makes the traversal method reusable for different operations.
7. The `toArray()` method demonstrates how an existing traversal method can be reused instead of duplicating code.

## 6. What I Learned

During this challenge, I practiced:

- Creating and managing a linked list using JavaScript classes.
- Understanding object references and how nodes connect.
- Implementing constant-time insertion operations.
- Using `head` and `tail` to manage the first and last nodes.
- Passing arrow functions as callbacks.
- Reusing methods to avoid unnecessary code duplication.
- Converting linked-list data into arrays.
- Testing data structures using assertions.
- Analyzing algorithmic time and space complexity.

## 7. Conclusion

This challenge helped me understand how a linked list can efficiently manage elements without requiring manual connections.

By maintaining references to both the head and tail, I implemented insertion at either end in O(1) time.

All six required test scenarios passed, confirming the expected insertion order and the tested head, tail, and size values.

The next challenge will extend this data structure by implementing searching, insertion in the middle, and deletion operations.

# Mini-Challenge 3 — Deletion Diagrams

## 1. Objective

The goal of this challenge is to extend the existing singly linked list by implementing three new operations:

- **`search(condition)`**: Find the first element that satisfies a condition.
- **`insertAfter(condition, data)`**: Insert a new node after the first node that satisfies a condition.
- **`delete(condition)`**: Remove the first node that satisfies a condition.

Before implementing deletion, I will analyze how node references must change to avoid breaking the linked list.

## 2. Understanding Node Deletion

In a singly linked list, each node contains:

- `data`: The information stored in the node.
- `next`: A reference to the next node.

Deleting a node requires updating the appropriate references so that the remaining nodes stay connected.

During traversal, two variables are useful:

- **`current`**: References the node being examined.
- **`previous`**: References the node immediately before `current`.

The following diagrams illustrate the three main deletion scenarios.

## 3. Case 1 — Deleting the Head

### Before deletion

```text
head
 |
 v
[A] → [B] → [C] → null
              ^
              |
             tail

size = 3
```

### After deleting A

```text
head
 |
 v
[B] → [C] → null
       ^
       |
      tail

size = 2
```

### Reference changes

1. The `head` reference changes from A to B.
2. The `tail` reference remains C.
3. The `size` decreases from 3 to 2.
4. Node A is no longer part of the linked list.

**Explanation:** Since A is the first node, there is no previous node to update. The head must point directly to A's successor.

## 4. Case 2 — Deleting a Middle Node

### Before deletion

```text
head
 |
 v
[A] → [B] → [C] → null
              ^
              |
             tail

previous = A
current  = B

size = 3
```

### After deleting B

```text
head
 |
 v
[A] ──────→ [C] → null
             ^
             |
            tail

size = 2
```

### Reference changes

1. A's `next` reference changes from B to C.
2. The `head` remains A.
3. The `tail` remains C.
4. The `size` decreases from 3 to 2.
5. Node B is no longer reachable through the list.

**Explanation:** The previous node must point to the node after the one being deleted. This allows the traversal to skip B without losing access to C.

## 5. Case 3 — Deleting the Tail

### Before deletion

```text
head
 |
 v
[A] → [B] → [C] → null
              ^
              |
             tail

previous = B
current  = C

size = 3
```

### After deleting C

```text
head
 |
 v
[A] → [B] → null
       ^
       |
      tail

size = 2
```

### Reference changes

1. B's `next` reference becomes `null`.
2. The `tail` reference changes from C to B.
3. The `head` remains A.
4. The `size` decreases from 3 to 2.
5. Node C is no longer part of the linked list.

**Explanation:** Since this is a singly linked list, the tail does not contain a reference to the previous node. Therefore, the list must be traversed to locate the node before the tail.

## 6. Special Case — Deleting the Only Node

### Before deletion

```text
head ─┐
      v
     [A] → null
      ^
tail ─┘

size = 1
```

### After deleting A

```text
head → null
tail → null

size = 0
```

### Reference changes

1. Both `head` and `tail` become `null`.
2. `size` decreases from 1 to 0.
3. The linked list becomes empty.

**Explanation:** A single node represents both the beginning and the end of the list. Removing it must reset both references.

## 7. Expected Edge-Case Behavior

| Scenario | Expected behavior |
|---|---|
| Delete from an empty list | Return `null`; list remains empty |
| Delete the only node | Both `head` and `tail` become `null` |
| Delete the head | Move `head` to the next node |
| Delete a middle node | Connect the previous node to the following node |
| Delete the tail | Update `tail` to the previous node |
| Delete nonexistent data | Return `null`; leave the list unchanged |
| Insert after the tail | Update `tail` to the newly inserted node |

## 8. Preliminary Complexity Analysis

| Operation | Expected time complexity | Explanation |
|---|---|---|
| `search(condition)` | O(n) | May need to examine every node |
| `insertAfter(condition, data)` | O(n) | Must search for a matching node before insertion |
| `delete(condition)` | O(n) | May need to traverse the list to find the node and its predecessor |

Although inserting a node after a known node takes O(1), locating that node using a condition requires O(n) time in the worst case.

Similarly, removing a known head node takes O(1), but deleting the tail requires locating its predecessor, which takes O(n) time in a singly linked list.

These complexities assume the condition functions execute in O(1) time.

## 9. Conclusion

The main challenge of deleting nodes is maintaining the correct references between the remaining elements.

Before implementing deletion, I identified three essential rules:

1. If the head is deleted, update `head`.
2. If a middle node is deleted, reconnect the previous and following nodes.
3. If the tail is deleted, update `tail` and ensure the new tail's `next` is `null`.

The implementation must also update `size` correctly and handle empty lists and lists with only one node.

These diagrams will serve as a reference when implementing and testing the deletion method.

# Mini-Challenge 3 — Implementation and Test Results

## 1. Project Overview

In this challenge, I extended the `LinkedList` class from Mini-Challenge 2 by implementing three new methods:

- `search(condition)`
- `insertAfter(condition, data)`
- `delete(condition)`

The objective was to allow searching, inserting, and deleting elements in a singly linked list while maintaining correct references between nodes.

These operations are useful for managing veterinary medical records when appointments need to be found, added between existing appointments, or removed due to registration errors.

## 2. Implementation Details

### 2.1. `search(condition)`

This method searches for the first node whose data satisfies a given condition.

**How it works:**

1. Starts at the head of the linked list.
2. Traverses the nodes using a `while` loop.
3. Evaluates the provided condition against each node's data.
4. Returns the first matching data item.
5. Returns `null` if no matching element exists.

This method does not modify the linked list.

**Time complexity:** O(n) in the worst case.

### 2.2. `insertAfter(condition, data)`

This method inserts a new node after the first node whose data satisfies a condition.

**How it works:**

1. Traverses the list looking for the first matching node.
2. Creates a new node containing the provided data.
3. Connects the new node to the matching node's successor.
4. Updates the matching node's `next` reference to point to the new node.
5. Updates `tail` if insertion occurs after the last node.
6. Increases `size` by one.

If no matching node exists, the list remains unchanged.

**Time complexity:** O(n) in the worst case.

Although updating the references takes O(1), finding the insertion position may require traversing the entire list.

### 2.3. `delete(condition)`

This method removes the first node whose data satisfies a condition and returns the deleted data.

**How it works:**

1. Initializes two references: `previous` and `current`.
2. Traverses the list until a matching node is found.
3. If the matching node is the head, updates `head` to reference the following node.
4. Otherwise, updates `previous.next` to skip the matching node.
5. If the deleted node is the tail, updates `tail` to reference `previous`.
6. Decreases `size` by one.
7. Returns the deleted node's data.

If the list is empty or no matching node exists, the method returns `null` without modifying the list.

**Time complexity:** O(n) in the worst case.

## 3. Reference Management

Correct reference management is essential when modifying a singly linked list.

The deletion method handles the following situations:

| Situation | Reference update |
|---|---|
| Delete the head | `head` moves to the next node |
| Delete a middle node | `previous.next` skips the deleted node |
| Delete the tail | `tail` becomes `previous` |
| Delete the only node | Both `head` and `tail` become `null` |
| Delete nonexistent data | No changes |

After successful deletion, the list's size decreases by one.

### Why does deleting the tail require traversal?

In a singly linked list, each node contains a reference to the next node, but not to the previous node.

Although the `tail` property allows direct access to the last node, it does not provide access to the node immediately before it.

Therefore, deleting the tail requires traversing the list from the head to locate its predecessor.

This operation takes **O(n) time**, where n represents the number of nodes.

## 4. Time Complexity Analysis

| Method | Best Case | Worst Case | Extra Space |
|---|---|---|---|
| `search(condition)` | O(1) | O(n) | O(1) |
| `insertAfter(condition, data)` | O(1) | O(n) | O(1) |
| `delete(condition)` | O(1) | O(n) | O(1) |

These complexities assume that evaluating the condition function takes O(1) time.

### Key observations

- Searching requires visiting nodes until a match is found.
- Inserting after a known node only requires updating references, but locating that node may take O(n).
- Deleting the head takes O(1) because its successor is directly accessible.
- Deleting the tail takes O(n) because the previous node must be located.
- All three methods use O(1) additional space because they maintain only a fixed number of references.

## 5. Test Cases

I tested the new operations using Node.js's built-in `assert` module.

Six edge-case scenarios were tested to verify that the list maintains its structure correctly.

| Test | Scenario | Result |
|---|---|---|
| 1 | Delete from an empty list | Passed |
| 2 | Delete the only node | Passed |
| 3 | Delete the head | Passed |
| 4 | Delete the tail | Passed |
| 5 | Delete nonexistent data | Passed |
| 6 | Insert after the tail | Passed |

### Test Results

All six required edge-case tests passed successfully.

**Total: 6/6 tests passed (100%).**

The tests verified:

- Correct data ordering after operations.
- Correct head and tail values.
- Correct list size.
- Correct return values for deletion.
- Proper handling of empty lists.
- Preservation of the original list when deleting a nonexistent element.
- Correct tail updates after deletion and insertion.
- The new tail's `next` reference remains `null`.

## 6. Key Learnings

During this challenge, I learned how to:

1. Search a linked list using predicate functions.
2. Insert nodes between existing nodes without breaking their connections.
3. Use `previous` and `current` references to delete nodes.
4. Handle edge cases involving the head, tail, and empty lists.
5. Maintain accurate list size after modifications.
6. Compare time complexity between searching, insertion, and deletion.
7. Verify linked-list operations using automated assertions.

## 7. Conclusion

Mini-Challenge 3 allowed me to extend my singly linked list with operations for searching, inserting, and deleting data.

The most important lesson was understanding how to update node references correctly so that the remaining elements stay connected.

All six required edge-case tests passed, confirming the expected behavior of the implemented operations.

The next challenge will focus on using this linked list to manage veterinary medical histories for multiple pets at Patitas.

# Mini-Challenge 4 — Clinical Registry and Data Structure Comparison

## 1. Objective

The goal of this challenge was to integrate multiple pets' medical histories into a clinical registry using linked lists.

Each pet has an independent linked list containing their medical appointments. The system uses a JavaScript `Map` to associate each pet's name with their medical history.

## 2. Implementation

Three main classes work together:

- **`Nodo`**: Represents a single medical appointment and stores a reference to the next node.
- **`LinkedList`**: Manages the sequence of medical appointments using head and tail references.
- **`ClinicalRegistry`**: Stores and manages a linked list for each pet using a `Map`.

The `registerAppointment(pet, appointment)` method checks whether a pet already has a medical history. If not, it creates a new linked list. It then adds the appointment to the end of that list.

This is an example of **class composition**, where one class uses instances of another class.

## 3. Linked List vs. Array — Complexity Comparison

Both linked lists and arrays can store sequences of data, but they have different performance characteristics.

The following table compares five common operations.

| Operation | Singly Linked List | JavaScript Array |
|---|---|---|
| Add at the end | O(1) | O(1) amortized |
| Add at the beginning | O(1) | O(n) |
| Access element at position k | O(n) | O(1) |
| Search for an element | O(n) | O(n) |
| Delete the first element | O(1) | O(n) |

**Note:** The linked-list complexities assume the implementation maintains head, tail, and size references. Array complexities describe standard JavaScript array operations.

### 3.1. Adding at the End

**Linked List: O(1)**

Since the linked list maintains a tail reference, a new node can be added directly without traversing the list.

**Array: O(1) amortized**

JavaScript arrays use `push()` to add elements at the end. This operation is usually constant time, although occasional resizing may require additional work.

### 3.2. Adding at the Beginning

**Linked List: O(1)**

A new node can be inserted by making it point to the current head and updating the head reference.

**Array: O(n)**

JavaScript arrays use `unshift()` to insert an element at the beginning. Existing elements may need to be shifted to new positions.

### 3.3. Accessing Element at Position k

**Linked List: O(n)**

A singly linked list does not support direct access by index. To reach position k, the program must follow references starting from the head.

**Array: O(1)**

Arrays allow direct access using an index, such as `appointments[2]`.

### 3.4. Searching for an Element

**Linked List: O(n)**

The program traverses nodes until it finds a matching element or reaches the end.

**Array: O(n)**

Searching by a condition using methods such as `find()` may also require checking every element.

For both structures, searching can take O(1) in the best case if the first element matches.

### 3.5. Deleting the First Element

**Linked List: O(1)**

Deleting the head requires updating the head reference to point to the next node. If the list becomes empty, the tail is also updated to `null`.

**Array: O(n)**

JavaScript arrays use `shift()` to remove the first element. The remaining elements may need to be repositioned.

## 4. When Should Each Structure Be Used?

### Linked Lists

Linked lists are useful when:

- Elements are frequently inserted or removed at the beginning.
- Insertion at the end must be efficient using a tail reference.
- Direct access by index is not a priority.

### Arrays

Arrays are useful when:

- Frequent access to elements by index is required.
- Data needs to be processed using built-in array methods.
- A compact, commonly used sequential collection is preferred.

For the Patitas project, the linked list provides an opportunity to manage medical appointments through node references and practice operations such as insertion, searching, and deletion.

## 5. Clinical Report Results

The clinical report was executed using:

`node src/report.js`

The results were:

| Pet | Appointments | Total Cost |
|---|---:|---:|
| Lola | 3 | $275.000 |
| Toby | 3 | $265.000 |
| Mía | 2 | $280.000 |
| **Total** | **8** | **$820.000** |

### Latest Vaccination Records

- **Lola:** 02/02 — Annual vaccination
- **Toby:** 05/04 — Annual vaccination
- **Mía:** No record

The report uses the linked list's `traverse()` method to display appointments and calculate expenses.

The `search()` method is used to find vaccination records. For the current dataset, each vaccinated pet has only one vaccination entry, so the first match is also the latest.

All three medical histories were displayed in chronological order, and their totals matched the expected results.

## 6. What I Learned

During Mini-Challenge 4, I practiced:

1. Applying class composition to organize multiple data structures.
2. Using JavaScript `Map` to associate pets with medical histories.
3. Reusing linked-list methods inside a larger application.
4. Generating reports using callbacks and accumulators.
5. Searching medical histories using condition functions.
6. Comparing time complexity between linked lists and arrays.
7. Organizing a JavaScript project into reusable modules.

## 7. Conclusion

Mini-Challenge 4 completed the first version of the Patitas Clinical Engine.

The application can now manage the medical histories of multiple pets, register appointments, display chronological histories, calculate total medical expenses, and search for vaccination records.

The results confirm that all eight provided appointments were correctly registered and reported.

This completes **Patitas Engine v0.1**, which provides the foundation for future features such as appointment queues and additional clinical management operations.

# Day 2 — Mini-Challenge 5: Queue Diagrams

## 1. Objective

The goal of this challenge is to implement a queue using nodes in JavaScript.

A queue follows the **FIFO (First In, First Out)** principle, meaning that the first element added is also the first element removed.

In the Patitas veterinary clinic, patients must be attended to in the same order they arrive.

The queue will reuse the existing `Nodo` class and maintain three properties:

- **`front`**: References the first patient waiting.
- **`rear`**: References the last patient waiting.
- **`size`**: Stores the number of patients in the queue.

The main objective is to implement enqueue and dequeue operations in **O(1) time complexity** without traversing the queue.

## 2. Initial State — Empty Queue

Before registering any patients, the queue is empty.

```text
front → null
rear  → null

size = 0
```

Both `front` and `rear` are `null` because there are no nodes in the queue.

## 3. Enqueue Lola

Lola is the first patient to arrive.

### Queue Diagram

```text
front ─┐
       v
     [Lola] → null
       ^
rear ──┘

size = 1
```

### Reference Changes

1. A new node containing Lola's information is created.
2. `front` references Lola.
3. `rear` also references Lola.
4. Lola's `next` remains `null`.
5. `size` increases from 0 to 1.

**Explanation:** When the first patient arrives, that patient is simultaneously at the front and rear of the queue.

## 4. Enqueue Toby

Toby arrives after Lola.

### Queue Diagram

```text
front
  |
  v
[Lola] → [Toby] → null
           ^
           |
          rear

size = 2
```

### Reference Changes

1. A new node containing Toby's information is created.
2. Lola's `next` reference is updated to point to Toby.
3. `rear` changes from Lola to Toby.
4. `front` remains Lola.
5. `size` increases from 1 to 2.

**Explanation:** New patients are always added at the rear of the queue. Lola remains at the front because she arrived first.

## 5. Enqueue Mía

Mía arrives after Toby.

### Queue Diagram

```text
front
  |
  v
[Lola] → [Toby] → [Mía] → null
                    ^
                    |
                   rear

size = 3
```

### Reference Changes

1. A new node containing Mía's information is created.
2. Toby's `next` reference is updated to point to Mía.
3. `rear` changes from Toby to Mía.
4. `front` remains Lola.
5. `size` increases from 2 to 3.

**Explanation:** The queue preserves arrival order. Lola will be served first, followed by Toby and then Mía.

## 6. Dequeue Once — Attend to Lola

The veterinarian is ready to attend to the next patient.

Since Lola arrived first, she must be removed from the front of the queue.

### Before Dequeue

```text
front
  |
  v
[Lola] → [Toby] → [Mía] → null
                    ^
                    |
                   rear

size = 3
```

### After Dequeue

```text
front
  |
  v
[Toby] → [Mía] → null
           ^
           |
          rear

size = 2

Removed patient: Lola
```

### Reference Changes

1. The data stored in the front node (Lola) is retrieved.
2. `front` changes from Lola to Toby.
3. `rear` remains Mía.
4. `size` decreases from 3 to 2.
5. Lola is no longer part of the queue.

### Why Doesn't `rear` Change?

The `rear` reference always points to the last patient waiting in the queue.

When Lola is removed, only the first node changes. Mía is still the last patient, so `rear` must continue pointing to her.

The rear reference only needs to change when:

- A new patient is enqueued.
- The last remaining patient is dequeued, making the queue empty.

## 7. Special Case — Dequeuing the Last Patient

A queue must correctly handle the situation where only one patient remains.

### Before Dequeue

```text
front ─┐
       v
      [Mía] → null
       ^
rear ──┘

size = 1
```

### After Dequeue

```text
front → null
rear  → null

size = 0
```

### Reference Changes

1. The final patient's data is retrieved.
2. `front` becomes `null`.
3. `rear` also becomes `null`.
4. `size` decreases to 0.

**Explanation:** When the queue becomes empty, both references must be reset to prevent the rear from pointing to a patient who is no longer waiting.

## 8. Special Case — Dequeuing an Empty Queue

If the receptionist attempts to call the next patient when nobody is waiting, the operation must return `null` without producing an error.

### Queue State

```text
front → null
rear  → null

size = 0

dequeue() → null
```

The queue must remain empty and valid after the operation.

## 9. Preliminary Time Complexity Analysis

| Operation | Expected Complexity | Explanation |
|---|---|---|
| `enqueue(data)` | O(1) | Uses the rear reference to add a new node directly |
| `dequeue()` | O(1) | Removes the front node without traversal |
| `peek()` | O(1) | Reads the front node's data without removing it |
| `isEmpty()` | O(1) | Checks whether the queue contains any nodes |
| `getSize()` | O(1) | Returns the stored number of nodes |

All five methods are expected to run in constant time because they only access or update a fixed number of references.

These complexities will be verified through code review after implementation.

## 10. Key Observations

1. A queue follows FIFO: the first patient to arrive is the first to be attended to.
2. New patients are always added at the rear.
3. Patients are always removed from the front.
4. When the queue contains one node, both `front` and `rear` reference that node.
5. When the final patient is removed, both references must become `null`.
6. Maintaining direct front and rear references makes enqueue and dequeue operations O(1).
7. The existing `Nodo` class can be reused to build the queue.

## 11. Conclusion

A node-based queue provides an efficient way to manage patients in arrival order.

By maintaining references to the first and last nodes, the clinic can register arriving patients and call the next patient without traversing the entire waiting line.

These diagrams establish the expected behavior before implementing the queue in JavaScript.

The next step is to create `src/Cola.js` and implement the FIFO operations.

# Day 2 — Mini-Challenge 5: Queue Implementation and Benchmark Results

## 1. Implementation Overview

In this challenge, I implemented a node-based queue using JavaScript.

The queue follows the **FIFO (First In, First Out)** principle, meaning that patients are attended to in the same order they arrive.

I reused the existing `Nodo` class from Day 1 and created a new `Queue` class in `src/Cola.js`.

The queue maintains three properties:

- **`front`**: References the first node in the queue.
- **`rear`**: References the last node in the queue.
- **`size`**: Stores the number of patients waiting.

## 2. Implemented Methods

### `enqueue(data)`

Adds a new patient to the rear of the queue.

If the queue is empty, both `front` and `rear` point to the new node. Otherwise, the current rear node is connected to the new node, and `rear` is updated.

**Time complexity: O(1)**

### `dequeue()`

Removes and returns the patient at the front.

If the queue is empty, the method returns `null`.

After removing the last patient, both `front` and `rear` become `null`.

**Time complexity: O(1)**

### `peek()`

Returns the first patient's information without removing the patient from the queue.

Returns `null` if the queue is empty.

**Time complexity: O(1)**

### `isEmpty()`

Checks whether the queue contains any patients by comparing `size` with zero.

**Time complexity: O(1)**

### `getSize()`

Returns the current number of patients waiting without traversing the queue.

**Time complexity: O(1)**

## 3. Functional Testing

I created five patient turns to test the queue's FIFO behavior.

The expected service order was:

```text
Front
  |
  v
Lola → Toby → Mía → Max → Luna → null
                              ^
                              |
                             Rear
```

The tests verify:

- The queue starts empty.
- Five patients can be enqueued.
- `peek()` returns the first patient without removing them.
- Patients are dequeued in arrival order.
- Both references become `null` after removing the final patient.
- Dequeuing an empty queue returns `null`.

These checks are implemented using Node.js's built-in `assert` module.

## 4. Performance Benchmark

To compare the performance of a node-based queue with a JavaScript array, I used `console.time()` and `console.timeEnd()`.

Both implementations processed 100,000 insertions and 100,000 removals.

The node-based queue used `enqueue()` and `dequeue()`, while the array used `push()` and `shift()`.

### Benchmark Results

| Operation | Number of Operations | Execution Time |
|---|---:|---:|
| Queue enqueue | 100,000 | 9.421 ms |
| Queue dequeue | 100,000 | 1.334 ms |
| Array push | 100,000 | 1.718 ms |
| Array shift | 100,000 | 655.229 ms |

### Analysis

**Insertion performance**

The array's `push()` operation was faster than the linked queue's `enqueue()` in this benchmark.

One possible explanation is that JavaScript arrays are highly optimized, while the node-based queue creates a new node object for every insertion.

**Removal performance**

The node-based queue performed significantly better when removing elements.

- Queue dequeue: 1.334 ms
- Array shift: 655.229 ms

In this run, `Array.shift()` took approximately **491 times as long** as `Queue.dequeue()`.

The linked queue only needs to update its front reference when removing an element.

By comparison, removing an element from the beginning of a conventional array can require shifting or reindexing the remaining elements.

These timings represent one execution on my development environment and may vary between runs and JavaScript engines.

## 5. Time Complexity Comparison

| Operation | Node-Based Queue | JavaScript Array |
|---|---|---|
| Enqueue / push | O(1) | O(1) amortized |
| Dequeue / shift | O(1) | O(n) |
| Peek / access first | O(1) | O(1) |
| Check empty | O(1) | O(1) |
| Get size | O(1) | O(1) |

Here, **n** represents the number of elements in the queue.

### Why Is Node-Based Dequeue O(1)?

The queue maintains a direct reference to its first node.

Removing an element only requires advancing `front` to the following node and updating `size`.

No traversal is necessary.

### Why Is Array Shift O(n)?

In the standard array complexity model, removing the first element may require repositioning the remaining elements.

As the array grows, the amount of work can increase with its size.

Therefore, `shift()` has O(n) worst-case complexity, while the linked queue's `dequeue()` remains O(1).

## 6. What I Learned

During this challenge, I learned how to:

1. Implement a FIFO queue using linked nodes.
2. Reuse the existing `Nodo` class.
3. Maintain front and rear references.
4. Handle empty-queue edge cases.
5. Implement constant-time enqueue and dequeue operations.
6. Use Node.js assertions to verify correctness.
7. Measure execution times using `console.time()`.
8. Compare theoretical algorithmic complexity with actual performance.

## 7. Conclusion

The queue successfully demonstrates how linked nodes can be used to implement FIFO behavior.

The benchmark showed that JavaScript arrays can be faster for insertion, while the node-based queue performed much better for repeated removal from the front in this test.

The main lesson is that **the choice of data structure can significantly affect performance depending on the operations being performed**.

This queue will serve as the foundation for the next challenge, where emergency patients will receive priority over regular appointments.

# Day 2 — Mini-Challenge 6: Manual Priority Simulation

## 1. Objective

The goal of this challenge is to implement a priority-based waiting room for the Patitas veterinary clinic.

The system will use two queues:

- **Emergency queue:** Patients requiring urgent medical attention.
- **General queue:** Patients attending regular consultations.

Emergency patients have priority over general patients. However, the **FIFO (First In, First Out)** principle must be respected within each queue.

The simulation will calculate the actual service order and waiting time of each patient.

## 2. Simulation Rules

The clinic follows these rules:

1. There is only one examination room.
2. Each consultation lasts exactly 20 minutes.
3. Emergency patients are attended to before general patients who are waiting.
4. Patients within the same category are served in arrival order.
5. A consultation already in progress cannot be interrupted.
6. No patient can receive medical attention before arriving.
7. At each consultation start time, all patients who have already arrived must be considered.

This is an example of **non-preemptive priority scheduling**.

## 3. Patient Arrival Data

The following patients arrived at the clinic on Saturday morning:

| Arrival Time | Pet | Type | Reason |
|---|---|---|---|
| 8:00 | Toby | General | Vaccination check |
| 8:05 | Max | General | Skin examination |
| 8:10 | Luna | Emergency | Poisoning |
| 8:20 | Simón | General | Nail trimming |
| 8:25 | Kira | Emergency | Paw injury |
| 8:40 | Nala | General | Deworming |
| 9:00 | Rocky | Emergency | Difficulty breathing |

## 4. Manual Simulation

Before implementing the program, I calculated the expected service order manually.

### Step-by-Step Timeline

**8:00 — Toby begins his consultation**

Toby is the first patient to arrive. Since the examination room is available, he begins immediately.

His consultation finishes at 8:20.

**8:20 — Luna begins her consultation**

While Toby is being attended to, Max arrives at 8:05 and Luna arrives at 8:10.

Simón also arrives at 8:20.

Because Luna is an emergency patient, she is selected before Max and Simón.

Luna finishes at 8:40.

**8:40 — Kira begins her consultation**

Kira arrived at 8:25 with an emergency.

At 8:40, Nala also arrives for a general consultation.

Kira has priority over the general patients.

Her consultation finishes at 9:00.

**9:00 — Rocky begins his consultation**

Rocky arrives at exactly 9:00 with an emergency.

Because he is already present when the examination room becomes available, he is selected before the general patients.

Rocky finishes at 9:20.

**9:20 — Max begins his consultation**

There are no emergency patients waiting.

Max is the first patient in the general queue, having arrived at 8:05.

His consultation finishes at 9:40.

**9:40 — Simón begins his consultation**

Simón is next in the general queue.

His consultation finishes at 10:00.

**10:00 — Nala begins her consultation**

Nala is the last patient waiting.

Her consultation finishes at 10:20.

## 5. Expected Service Order

| Order | Pet | Type | Arrival | Start | Finish | Wait |
|---|---|---|---|---|---|---|
| 1 | Toby | General | 8:00 | 8:00 | 8:20 | 0 min |
| 2 | Luna | Emergency | 8:10 | 8:20 | 8:40 | 10 min |
| 3 | Kira | Emergency | 8:25 | 8:40 | 9:00 | 15 min |
| 4 | Rocky | Emergency | 9:00 | 9:00 | 9:20 | 0 min |
| 5 | Max | General | 8:05 | 9:20 | 9:40 | 75 min |
| 6 | Simón | General | 8:20 | 9:40 | 10:00 | 80 min |
| 7 | Nala | General | 8:40 | 10:00 | 10:20 | 80 min |

### Final Service Order

```text
Toby
  |
  v
Luna
  |
  v
Kira
  |
  v
Rocky
  |
  v
Max
  |
  v
Simón
  |
  v
Nala
  |
  v
End of simulation
```

## 6. Waiting Time Calculations

Waiting time is calculated using:

**Waiting Time = Consultation Start Time − Arrival Time**

To simplify calculations, times can be converted into minutes after midnight.

For example:

- 8:05 = 485 minutes
- 9:20 = 560 minutes

Max's waiting time is:

560 − 485 = **75 minutes**

The same calculation is applied to every patient.

## 7. Average Waiting Time

### Emergency Patients

| Pet | Waiting Time |
|---|---:|
| Luna | 10 min |
| Kira | 15 min |
| Rocky | 0 min |
| **Total** | **25 min** |

Average emergency waiting time:

(10 + 15 + 0) / 3 = **8.33 minutes**

### General Patients

| Pet | Waiting Time |
|---|---:|
| Toby | 0 min |
| Max | 75 min |
| Simón | 80 min |
| Nala | 80 min |
| **Total** | **235 min** |

Average general waiting time:

(0 + 75 + 80 + 80) / 4 = **58.75 minutes**

### Summary

| Category | Patients | Total Waiting Time | Average |
|---|---:|---:|---:|
| Emergency | 3 | 25 min | 8.33 min |
| General | 4 | 235 min | 58.75 min |

## 8. Preliminary Analysis

The simulation demonstrates how priority scheduling affects waiting times.

Emergency patients generally experience shorter waiting times because they are selected before general patients whenever the examination room becomes available.

However, priority does not interrupt an ongoing consultation.

For example, Luna arrives at 8:10 but must wait until Toby finishes at 8:20.

Similarly, Rocky arrives at exactly 9:00 and is selected before Max, even though Max has been waiting since 8:05.

The general queue experiences longer waiting times because emergency patients are attended to first.

## 9. Expected Program Behavior

The JavaScript simulation must reproduce the manually calculated results.

It must verify that:

- No patient begins a consultation before arriving.
- Emergency patients receive priority whenever the examination room becomes available.
- FIFO order is preserved within both queues.
- Every consultation lasts 20 minutes.
- All seven patients are attended to.
- Waiting times and averages match the manual calculations.

The expected average waiting times are:

- **Emergency patients: 8.33 minutes**
- **General patients: 58.75 minutes**

## 10. Implementation and Verification

*To be completed after implementing and running `src/simulacion.js`.*

### Actual Program Results

- Actual service order:
- Actual emergency average:
- Actual general average:
- Does the program match the manual calculation?

### Debugging Record (If Needed)

If the program produces different results, document:

- **Symptom:** What result was incorrect?
- **Hypothesis:** What might have caused the difference?
- **Correction:** What change fixed the problem?

If all results match, record that no discrepancies were found.

## 11. Conclusion

The manual simulation establishes the expected behavior of the priority-based waiting room.

Using two FIFO queues allows the clinic to prioritize emergencies while preserving arrival order within each category.

The next step is to implement `Reception` and the event-based simulation in JavaScript, then compare the program's results against these calculations.

# Day 2 — Mini-Challenge 6: Implementation and Verification

## 1. Implementation Overview

In this challenge, I developed a priority-based patient reception system for the Patitas veterinary clinic.

The objective was to simulate a Saturday morning with seven patients, where emergency consultations take priority over general consultations.

The system uses two JavaScript classes:

- **`Queue` (`src/Cola.js`):** The FIFO queue implemented in the previous challenge.
- **`Reception` (`src/Recepcion.js`):** Manages two independent queues and determines which patient should be attended next.

I also created `src/simulacion.js` to simulate patient arrivals, consultation scheduling, and waiting times.

## 2. Reception Class

The `Reception` class uses **composition** to manage two separate `Queue` instances:

- `emergencies`: Stores emergency patients.
- `general`: Stores patients attending general consultations.

### `registerArrival(turn)`

This method receives a patient object and adds it to the corresponding queue based on the `tipo` property.

- `"Emergency"` → Emergency queue.
- `"General"` → General queue.

Both queues preserve FIFO order.

**Time complexity: O(1)**, assuming a valid consultation type.

### `callNext()`

This method determines which patient should receive attention next.

The selection follows three rules:

1. If the emergency queue is not empty, remove and return its first patient.
2. Otherwise, if the general queue is not empty, remove and return its first patient.
3. If both queues are empty, return `null`.

**Time complexity: O(1).**

The implementation does not interrupt ongoing consultations. Emergency priority applies only when the examination room becomes available.

## 3. Event-Based Simulation

The simulation is implemented in `src/simulacion.js`.

The program stores patient arrivals in chronological order and represents time as the number of minutes after midnight.

For example:

- 08:00 = 480 minutes
- 08:10 = 490 minutes
- 09:00 = 540 minutes

Each consultation lasts exactly **20 minutes**.

### Main Simulation Variables

| Variable | Purpose |
|---|---|
| `currentTime` | Tracks when the examination room becomes available |
| `arrivalIndex` | Identifies the next patient who has not yet been registered |
| `results` | Stores consultation results |
| `CONSULTATION_DURATION` | Defines the duration of each consultation |
| `emergencyWaitingTotal` | Accumulates emergency waiting times |
| `generalWaitingTotal` | Accumulates general waiting times |
| `emergencyCount` | Counts attended emergency patients |
| `generalCount` | Counts attended general patients |

### Simulation Algorithm

The simulation follows these steps:

1. Start the simulation clock at the first patient's arrival.
2. Register all patients whose arrival time is less than or equal to the current time.
3. If both queues are empty, advance the clock to the next arrival.
4. Otherwise, call `reception.callNext()` to select the next patient.
5. Calculate the consultation start time, finish time, and waiting time.
6. Store the result and update the appropriate accumulators.
7. Advance the clock by 20 minutes.
8. Repeat until all patients have been attended.

### Important Edge Case: Rocky at 09:00

Kira finishes her consultation at exactly 09:00, which is also Rocky's arrival time.

The simulation must register Rocky before selecting the next patient.

Because Rocky is an emergency patient, he must be selected before the general patients already waiting.

This illustrates why the order of operations in the simulation matters.

## 4. Expected Simulation Results

The following results were calculated manually before implementing the program.

| Order | Pet | Type | Arrival | Start | Finish | Wait |
|---|---|---|---|---|---|---|
| 1 | Toby | General | 08:00 | 08:00 | 08:20 | 0 min |
| 2 | Luna | Emergency | 08:10 | 08:20 | 08:40 | 10 min |
| 3 | Kira | Emergency | 08:25 | 08:40 | 09:00 | 15 min |
| 4 | Rocky | Emergency | 09:00 | 09:00 | 09:20 | 0 min |
| 5 | Max | General | 08:05 | 09:20 | 09:40 | 75 min |
| 6 | Simón | General | 08:20 | 09:40 | 10:00 | 80 min |
| 7 | Nala | General | 08:40 | 10:00 | 10:20 | 80 min |

### Expected Service Order

```text
Toby → Luna → Kira → Rocky → Max → Simón → Nala
```

All seven consultations should finish by **10:20 AM**.

## 5. Waiting Time Calculations

Waiting time is calculated using:

**Waiting Time = Consultation Start Time − Arrival Time**

### Emergency Patients

| Pet | Waiting Time |
|---|---:|
| Luna | 10 min |
| Kira | 15 min |
| Rocky | 0 min |
| **Total** | **25 min** |

Average emergency waiting time:

(10 + 15 + 0) / 3 = **8.33 minutes**

### General Patients

| Pet | Waiting Time |
|---|---:|
| Toby | 0 min |
| Max | 75 min |
| Simón | 80 min |
| Nala | 80 min |
| **Total** | **235 min** |

Average general waiting time:

(0 + 75 + 80 + 80) / 4 = **58.75 minutes**

### Expected Averages

| Category | Patients | Average Waiting Time |
|---|---:|---:|
| Emergency | 3 | 8.33 min |
| General | 4 | 58.75 min |

## 6. Manual Calculation vs. Program Verification

The final verification must compare the console output from `src/simulacion.js` with the manual calculations.

The following conditions should be checked:

- [ ] All seven patients appear in the report.
- [ ] The service order matches the manual calculation.
- [ ] No patient starts a consultation before arriving.
- [ ] Emergency patients receive priority over waiting general patients.
- [ ] FIFO is preserved within each category.
- [ ] Each consultation lasts 20 minutes.
- [ ] Emergency average equals 8.33 minutes (rounded).
- [ ] General average equals 58.75 minutes.
- [ ] The final consultation ends at 10:20 AM.

### Actual Program Results

**Execution command:**

```bash
node src/simulacion.js
```

**Verification status:** Pending execution and comparison.

**Observed service order:** To be completed.

**Observed emergency average:** To be completed.

**Observed general average:** To be completed.

### Debugging Record

If the program does not match the expected results, record the discrepancy using:

**Symptom:** Describe the incorrect output.

**Hypothesis:** Explain the possible cause.

**Correction:** Describe the change made to fix the problem.

If the results match, record that no discrepancies were detected during verification.

## 7. Time Complexity Analysis

| Operation | Complexity |
|---|---|
| Register patient arrival | O(1) |
| Select next patient | O(1) |
| Enqueue emergency | O(1) |
| Enqueue general patient | O(1) |
| Dequeue patient | O(1) |
| Calculate waiting time | O(1) |

For **n patients**, the complete simulation has **O(n) time complexity**, assuming patient arrivals are already sorted chronologically.

Each patient is registered once and attended once.

The space complexity is **O(n)** because the queues and results array store patient information.

## 8. What I Learned

During this challenge, I learned how to:

1. Use composition to build a class containing multiple queue objects.
2. Implement priority scheduling with two FIFO queues.
3. Apply non-preemptive scheduling rules.
4. Convert clock times into minutes for arithmetic operations.
5. Simulate events in chronological order.
6. Track the availability of a shared resource.
7. Calculate individual waiting times using subtraction.
8. Use accumulators to calculate separate averages.
9. Compare an algorithm's output against manually calculated expectations.
10. Analyze the time and space complexity of a simulation.

## 9. Conclusion

The priority-based reception system demonstrates how multiple FIFO queues can be combined to implement different levels of service priority.

The design separates queue operations, reception decisions, and time simulation into independent responsibilities.

The manual calculations show that emergency patients have an expected average waiting time of **8.33 minutes**, compared with **58.75 minutes** for general patients.

The final verification step is to execute the JavaScript simulation and confirm that its actual output matches these expected results.

# Day 2 — Mini-Challenge 7: Stack and Undo/Redo System

## 1. Objective

The objective of this challenge was to implement a Stack data structure using the LIFO (Last In, First Out) principle and use two stacks to build an Undo/Redo system for the Patitas veterinary clinic.

The system allows the receptionist to:

- Add medical appointments to a pet's clinical history.
- Delete existing appointments.
- Undo the most recent change.
- Redo an action that was previously undone.

An important rule is that performing a new action after an undo must clear the redo history.

## 2. Stack Implementation

**File:** `src/Pila.js`

I implemented the `Stack` class using linked nodes and reused the existing `Nodo` class from previous challenges.

### Why I Chose Linked Nodes

I chose a node-based implementation because:

1. It reuses the existing `Nodo` class.
2. It reinforces my understanding of linked structures and references.
3. It provides O(1) worst-case time complexity for all five required stack operations.
4. It allows insertion and removal directly at the top without traversing the structure.

The stack uses two properties:

- `top`: References the most recently added node.
- `size`: Tracks the number of elements.

### Implemented Methods

| Method | Description | Complexity |
|---|---|---|
| `push(data)` | Adds an element to the top | O(1) |
| `pop()` | Removes and returns the top element | O(1) |
| `peek()` | Returns the top element without removing it | O(1) |
| `isEmpty()` | Checks whether the stack is empty | O(1) |
| `getSize()` | Returns the number of elements | O(1) |

### LIFO Example

After pushing A, B, and C:

```text
TOP
 |
 v
[C] → [B] → [A] → null
```

Calling `pop()` removes C first.

The resulting stack is:

```text
TOP
 |
 v
[B] → [A] → null
```

This demonstrates the LIFO principle: the last element inserted is the first one removed.

## 3. Stack Testing

**File:** `tests/pila.js`

The stack tests cover:

- Empty-stack behavior.
- Inserting elements using `push()`.
- Removing elements in LIFO order.
- Reading the top element using `peek()`.
- Updating the size correctly.
- Returning `null` when popping or peeking at an empty stack.

Node.js's built-in `assert` module is used to compare actual values against expected values.

The test command is:

```bash
node tests/pila.js
```

## 4. Linked List Improvements

**File:** `src/ListaEnlazada.js`

To support reversible changes, I extended my existing linked list with two methods.

### `indexOf(condition)`

Searches the list for the first element matching a condition and returns its index.

If no element matches, the method returns `-1`.

**Time complexity: O(n)**

Example:

```text
Index:    0     1     2
          A  →  B  →  C

indexOf(B) = 1
```

### `insertAt(index, data)`

Inserts an element at a specified position.

It handles:

- Insertion at the beginning.
- Insertion in the middle.
- Insertion at the end.
- Invalid indexes.

This method is essential for restoring deleted appointments to their original positions.

**Time complexity: O(n) in the worst case**, with O(1) insertion at the beginning or end.

## 5. Clinical Registry Improvements

**File:** `src/RegistroClinico.js`

I added the `getHistory(pet)` method to retrieve the linked list containing a pet's medical appointments.

If the pet has no registered clinical history, the method returns `null`.

This allows the Editor to reuse existing linked-list methods instead of implementing another storage structure.

## 6. Editor Implementation

**File:** `src/Editor.js`

The `Editor` class uses composition to combine three objects:

- `registry`: An instance of `ClinicalRegistry`.
- `undoStack`: Stores actions that can be reversed.
- `redoStack`: Stores undone actions that can be reapplied.

### `add(pet, appointment)`

Adds a new appointment to a pet's clinical history.

It then creates an action object describing the addition and pushes that action onto the undo stack.

Finally, it clears the redo stack because a new action has occurred.

### `delete(pet, condition)`

Finds an appointment matching the supplied condition.

Before deleting it, the editor records its original index.

After deletion, it stores an action containing:

- The action type.
- The pet.
- The deleted appointment.
- The original index.

This information allows the appointment to be restored accurately.

### `undo()`

Removes the most recent action from the undo stack and reverses its effect.

- If the action was an addition, the appointment is removed.
- If the action was a deletion, the appointment is restored at its original index.

After reversing the action, it is pushed onto the redo stack.

If the undo stack is empty, the method returns `null`.

### `redo()`

Removes the most recent action from the redo stack and reapplies it.

- If the action was an addition, the appointment is added again.
- If the action was a deletion, the appointment is removed again.

After reapplying the action, it is pushed back onto the undo stack.

If the redo stack is empty, the method returns `null`.

## 7. Reversible Action Objects

Each action is stored as a JavaScript object containing the information necessary to reverse it.

An addition is represented by:

```javascript
{
    type: "add",
    pet: "Lola",
    appointment: appointmentA
}
```

A deletion also includes the original position:

```javascript
{
    type: "delete",
    pet: "Lola",
    appointment: appointmentA,
    index: 0
}
```

The editor uses the appointment's object reference to identify the exact appointment when removing it.

The original index is important when undoing deletions because appointments must return to their original positions rather than being appended to the end.

## 8. Required Eight-Step Test Sequence

**Test file:** `tests/editor.js`

The assignment requires the following sequence:

1. Add A.
2. Add B.
3. Delete A.
4. Undo.
5. Undo.
6. Redo.
7. Add C.
8. Redo.

All appointments belong to Lola.

### Expected Trace

The stack contents below are displayed from **top to bottom**.

| Step | Action | Clinical History | Undo Stack | Redo Stack |
|---|---|---|---|---|
| 1 | Add A | A | Add A | Empty |
| 2 | Add B | A → B | Add B, Add A | Empty |
| 3 | Delete A | B | Delete A, Add B, Add A | Empty |
| 4 | Undo | A → B | Add B, Add A | Delete A |
| 5 | Undo | A | Add A | Add B, Delete A |
| 6 | Redo | A → B | Add B, Add A | Delete A |
| 7 | Add C | A → B → C | Add C, Add B, Add A | Empty |
| 8 | Redo | A → B → C | Add C, Add B, Add A | Empty |

### Explanation of the Sequence

**Step 1 — Add A**

Appointment A is added to Lola's history and recorded in the undo stack.

**Step 2 — Add B**

Appointment B is appended after A. Its addition becomes the most recent undoable action.

**Step 3 — Delete A**

Appointment A is removed. Its original index, 0, is saved in the action object.

**Step 4 — Undo**

The deletion of A is reversed. A returns to index 0, restoring the history to A → B.

The deletion action moves to the redo stack.

**Step 5 — Undo**

The addition of B is reversed. B is removed, leaving only A.

The addition of B moves to the top of the redo stack.

**Step 6 — Redo**

The addition of B is reapplied. Lola's history becomes A → B.

The action moves back to the undo stack.

**Step 7 — Add C**

Appointment C is added to Lola's history.

Because this is a new action, the redo stack is cleared.

The history becomes A → B → C.

**Step 8 — Redo**

The redo stack is empty, so `redo()` returns `null`.

No appointments are added or removed.

The clinical history remains A → B → C.

## 9. Expected Final State

At the end of the test sequence:

**Clinical history:**

```text
A → B → C
```

**Undo stack (top first):**

```text
Add C
Add B
Add A
```

**Redo stack:**

```text
Empty
```

The last Redo operation must not change the history.

## 10. Verification Checklist

The following criteria must be checked against the actual program output:

- [ ] All five Stack operations behave correctly.
- [ ] Stack operations have O(1) time complexity.
- [ ] Undo reverses the most recent action.
- [ ] Undoing a deletion restores the original position.
- [ ] Redo reapplies the most recently undone action.
- [ ] New actions clear the redo stack.
- [ ] The clinical history matches the expected state after every step.
- [ ] Empty undo and redo operations return `null`.
- [ ] The final history is A → B → C.
- [ ] The final Redo operation makes no changes.

### Execution

```bash
node tests/pila.js
node tests/editor.js
```

**Verification status:** To be confirmed against test execution.

## 11. Challenges and Lessons Learned

During this challenge, I learned several important concepts.

### Stack vs. Queue

A queue uses FIFO, while a stack uses LIFO.

This makes stacks particularly useful when the most recent action must be processed first.

### Composition

The Editor contains a clinical registry and two stack instances.

This design allows each class to focus on its own responsibilities.

### Reversible Actions

Reversing an operation requires storing enough information to restore the previous state.

For deletions, saving the appointment alone is not enough. Its original index must also be preserved.

### Object Identity

Two appointments may contain identical information while representing different objects.

Comparing object references helps distinguish the exact appointment involved in an action.

### Clearing Redo History

A new action after an undo creates a different editing sequence.

Therefore, previously undone actions must no longer be available for Redo.

## 12. Conclusion

In Mini-Challenge 7, I implemented a node-based Stack and designed an Undo/Redo system using two independent stacks.

The Editor combines the existing clinical registry, linked lists, and reversible action objects to support adding, deleting, undoing, and redoing appointments.

The expected eight-step sequence ends with the clinical history A → B → C and an empty redo stack.

This challenge demonstrates how multiple data structures can work together to implement a familiar feature used in text editors and other applications.

The next challenge will integrate reception management, clinical histories, and Undo/Redo functionality into a complete veterinary clinic simulation.

# Day 2 — Mini-Challenge 8: Patitas Motor v0.2

## 1. Objective

The objective of this challenge is to integrate all previously developed data structures into a complete veterinary clinic simulation.

Patitas Motor v0.2 combines patient reception, emergency priority, clinical-history registration, and Undo/Redo functionality.

The integration uses:

- `Cola.js` — FIFO queue
- `Pila.js` — LIFO stack
- `ListaEnlazada.js` — Singly linked list
- `RegistroClinico.js` — Clinical registry
- `Recepcion.js` — Priority-based reception
- `Editor.js` — Reversible clinical-history operations
- `simulacion.js` — Event-based simulation

## 2. System Architecture

The simulation coordinates two main components.

**Reception**

Manages patient arrivals using two FIFO queues: one for emergencies and one for general consultations.

Whenever the examination room becomes available, emergency patients have priority over general patients.

**Editor**

Manages completed medical appointments using a clinical registry and two stacks.

The undo stack stores reversible actions. The redo stack stores previously undone actions.

**Clinical Registry**

Uses a JavaScript `Map` to associate each pet with a linked list containing its medical history.

Each component has a separate responsibility, reducing code duplication and making the system easier to maintain.

## 3. Saturday Morning Simulation

The simulation processes seven patients. Every consultation lasts 20 minutes, and the clinic has only one examination room.

### Expected Attendance Report

| Order | Pet | Type | Arrival | Start | Finish | Wait |
|---|---|---|---|---|---|---|
| 1 | Toby | General | 08:00 | 08:00 | 08:20 | 0 min |
| 2 | Luna | Emergency | 08:10 | 08:20 | 08:40 | 10 min |
| 3 | Kira | Emergency | 08:25 | 08:40 | 09:00 | 15 min |
| 4 | Rocky | Emergency | 09:00 | 09:00 | 09:20 | 0 min |
| 5 | Max | General | 08:05 | 09:20 | 09:40 | 75 min |
| 6 | Simón | General | 08:20 | 09:40 | 10:00 | 80 min |
| 7 | Nala | General | 08:40 | 10:00 | 10:20 | 80 min |

### Expected Average Waiting Times

| Category | Patients | Total Waiting | Average |
|---|---:|---:|---:|
| Emergency | 3 | 25 min | 8.33 min |
| General | 4 | 235 min | 58.75 min |

The simulation must match the manual calculations from Mini-Challenge 6.

## 4. Clinical History Integration

In previous challenges, completed consultations were stored only in a report array.

In version v0.2, every completed consultation is also registered through `Editor.add()`.

Each appointment stores:

- A unique appointment ID
- The pet's name
- The consultation type
- The reason for the consultation
- Arrival time
- Start time
- Finish time
- Waiting time

Each pet should have exactly one completed appointment at the end of the morning.

## 5. Simulated Registration Error

The simulation deliberately introduces an error during Luna's consultation.

### Step 1 — Incorrect Registration

Luna's completed consultation is registered under Max.

The incorrect addition is stored in the undo stack.

### Step 2 — Undo

The receptionist detects the mistake and calls `editor.undo()`.

This removes Luna's appointment from Max's history.

The reversed action moves to the redo stack.

### Step 3 — Correct Registration

The receptionist calls `editor.add()` again, this time using Luna's name.

Luna's appointment is now stored in her correct history.

Because this is a new action, the redo stack is cleared.

### Expected Final State

- Luna has her completed consultation.
- Max does not contain Luna's consultation.
- Max retains his own completed consultation after being attended.
- The redo stack is empty.
- The consultation schedule remains unchanged.

This demonstrates that Undo/Redo can correct data-entry mistakes without changing the actual attendance order.

## 6. Empty Waiting-Room Safety

The `Reception.callNext()` method returns `null` when both queues are empty.

The simulation checks this result before accessing patient information.

If someone requests the next patient after the waiting room is empty, the system displays:

`Waiting room is empty. No patient to attend.`

The program must not crash or create a nonexistent consultation.

## 7. Data Structures and Complexity Comparison

| Structure | Principle | Use in Patitas | Main Operations | Complexity |
|---|---|---|---|---|
| `Nodo` | Linked reference | Stores data and a `next` reference | Create node, access data or next | O(1) |
| `ListaEnlazada` | Sequential, linked | Stores each pet's clinical history | Insert at beginning/end | O(1) |
| `ListaEnlazada` | Sequential, linked | Searches and modifies histories | Search, delete, indexOf, insertAt | O(n) worst case |
| `Cola` | FIFO | Manages waiting patients | Enqueue, dequeue, peek | O(1) |
| `Pila` | LIFO | Stores Undo/Redo actions | Push, pop, peek | O(1) |
| `RegistroClinico` | Map of linked lists | Associates pets with histories | Get history, register appointment | O(1) average for Map lookup and tail insertion |
| `Recepcion` | Priority + FIFO | Selects emergency patients before general patients | Register arrival, call next | O(1) |
| `Editor` | Reversible actions | Adds, deletes, undoes, and redoes consultations | Add | O(1) on average |
| `Editor` | Reversible actions | Restores or removes exact appointments | Delete, Undo, Redo | O(n) worst case |

**Notes:** `n` represents the number of appointments in the relevant linked list. The stack and queue operations are O(1). Editor operations that search or restore appointments can require linked-list traversal. JavaScript `Map` operations are treated as O(1) on average.

## 8. Integration Verification

The following checks are required for v0.2:

- [ ] The simulation runs without errors.
- [ ] All seven patients are attended.
- [ ] Emergency priority is respected.
- [ ] No consultation starts before arrival.
- [ ] Every completed consultation is registered.
- [ ] Each pet has exactly one correct appointment.
- [ ] Luna's incorrect registration under Max is undone.
- [ ] Registering the corrected appointment clears the redo stack.
- [ ] The final waiting-room safety test returns `null`.
- [ ] The attendance report matches the manual schedule.
- [ ] The emergency average is 8.33 minutes.
- [ ] The general average is 58.75 minutes.

### Test Command

```bash
node src/simulacion.js
```

**Verification status:** Pending local execution.

## 9. Lessons Learned

This final challenge demonstrates how different data structures can be combined into a complete system.

The queue manages the order of waiting patients.

The stack makes recent changes reversible.

The linked list stores medical appointments in sequence.

The clinical registry organizes patient histories.

The reception class applies the emergency-priority policy.

The editor coordinates modifications to medical records.

The simulation brings these components together and verifies their combined behavior.

A major lesson is that each structure solves a different problem. Choosing and combining them correctly is more useful than trying to make one structure handle every responsibility.

## 10. Conclusion

Patitas Motor v0.2 integrates patient reception, emergency scheduling, clinical-history management, and Undo/Redo functionality.

The expected simulation attends seven patients, calculates individual and average waiting times, and maintains accurate clinical histories even after a simulated receptionist mistake.

The next development milestone is Day 3, Mini-Challenge 9, which will introduce recursion to organize nested categories in the veterinary service catalog.

# Day 3 — Mini-Challenge 9: Recursive Service Catalog

## 1. Objective

The objective of this challenge is to understand and implement recursion using the Patitas veterinary service catalog.

The catalog contains categories, services, and nested subcategories. Each subcategory follows the same structure as its parent.

The challenge requires three recursive functions:

- `countServices(category)`: Count all services in a category and its descendants.
- `listCatalog(category, level)`: Display the catalog hierarchy with indentation and prices.
- `getDepth(category)`: Calculate the maximum category depth.

## 2. Catalog Structure

The original catalog contains three main categories:

- **Consultas:** General consultation, home consultation, and an `Especializada` subcategory containing Dermatology and Cardiology.
- **Cirugías:** `Esterilización` and `Limpieza dental`, containing three services in total.
- **Vacunas:** Rabies and triple feline vaccines.

The complete catalog contains **9 services**.

Its maximum depth is **3 category levels**, counting `Patitas` as the first level.

## 3. Understanding Recursion

Recursion is a programming technique in which a function calls itself to solve smaller versions of the same problem.

Every recursive function must have:

1. **Base case:** The situation in which no further recursive calls are required.
2. **Reduction:** How the function moves to a smaller subproblem.
3. **Combination:** How the current result is combined with the results of recursive calls.

In this challenge, recursion is appropriate because every category contains subcategories with the same structure as the parent.

## 4. Recursive Design — countServices(category)

**Purpose:** Count the services directly inside a category and in all its nested subcategories.

### Base Case

When a category has no subcategories, return the number of services directly contained in that category.

No further recursive calls are required.

Example:

`Esterilización` contains two services and no subcategories.

Result: `2`

### Reduction

Iterate through the current category's `subcategorias` array.

For each subcategory, recursively call `countServices()`.

Each call processes a smaller section of the catalog.

### Combination

Start with the number of services in the current category.

Add the results returned by every recursive call.

Return the accumulated total.

### Expected Result

For the original catalog:

`countServices(catalogo) = 9`

For `Cirugías`:

`0 + 2 + 1 = 3 services`

## 5. Recursive Design — listCatalog(category, level)

**Purpose:** Display all categories and services with indentation based on their position in the hierarchy.

### Base Case

When a category contains no subcategories, print the category name and its services.

No additional recursive calls are made.

### Reduction

For every subcategory, call `listCatalog()` recursively with an increased level.

Each recursive call processes one lower level of the catalog.

### Combination

Print the current category and its services, then display each nested subcategory in order.

Use indentation based on `level` to represent the hierarchy.

Services must include their names and prices.

### Expected Result

The function must display all categories and services without requiring hardcoded logic for each nesting level.

## 6. Recursive Design — getDepth(category)

**Purpose:** Calculate the maximum number of category levels in the catalog.

### Base Case

If a category has no subcategories, its depth is `1`.

### Reduction

Calculate the depth of every subcategory using recursive calls.

### Combination

Find the largest depth among the subcategories and add `1` for the current category.

This produces the maximum depth rather than the sum of all branch depths.

### Expected Result

Original catalog:

`getDepth(catalogo) = 3`

After adding a new category inside `Especializada`:

`getDepth(catalogo) = 4`

## 7. Recursive Design Summary

| Function | Base Case | Reduction | Combination |
|---|---|---|---|
| `countServices()` | No subcategories: return own service count | Count each subcategory recursively | Sum own services and subcategory totals |
| `listCatalog()` | No subcategories: print current category and services | List each subcategory with `level + 1` | Print the complete hierarchy in order |
| `getDepth()` | No subcategories: return 1 | Calculate each subcategory's depth | Return 1 + maximum child depth |

## 8. Expected Behavior After Extending the Catalog

A new subcategory named `Oftalmología` will be added inside `Especializada`.

It will contain one additional service.

The recursive functions should automatically handle the new structure without changing their implementation.

Expected results:

| Measurement | Original Catalog | Extended Catalog |
|---|---:|---:|
| Total services | 9 | 10 |
| Maximum depth | 3 | 4 |

The listing function should also display the new category at the correct indentation level.

## 9. Implementation and Verification

*To be completed after implementing and testing the three recursive functions.*

The implementation must verify that:

- [ ] `countServices(catalogo)` returns 9.
- [ ] `listCatalog()` displays all categories and prices.
- [ ] `getDepth(catalogo)` returns 3.
- [ ] Adding `Oftalmología` increases the total service count to 10.
- [ ] The maximum depth increases to 4.
- [ ] All three functions handle the new category without modifying their logic.
- [ ] The call-stack trace for `Cirugías` is documented.

## 10. Conclusion

The recursive design demonstrates how a function can process arbitrarily nested structures by repeatedly applying the same logic to smaller subcategories.

The main advantage is that the implementation does not need to know the number of category levels in advance.

The next step is to implement and test each recursive function separately.


## Recursive Call Stack Trace — Cirugías

The function `countServices()` was traced using the `Cirugías` category.

`Cirugías` contains no direct services and has two subcategories:

- `Esterilización`, with 2 services.
- `Limpieza dental`, with 1 service.

### Execution Trace

| Step | Function call or return | Active call stack (bottom → top) | Result |
|---|---|---|---|
| 1 | Call `countServices(Cirugías)` | Cirugías | Initial total = 0 |
| 2 | Call `countServices(Esterilización)` | Cirugías → Esterilización | Child total = 2 |
| 3 | Return from Esterilización | Cirugías | Cirugías total = 2 |
| 4 | Call `countServices(Limpieza dental)` | Cirugías → Limpieza dental | Child total = 1 |
| 5 | Return from Limpieza dental | Cirugías | Cirugías total = 3 |
| 6 | Return from Cirugías | Empty | Final result = 3 |

### Explanation

JavaScript first calls `countServices(Cirugías)`.

Since Cirugías has no direct services, its initial total is zero.

The function then recursively calls `countServices(Esterilización)`. This subcategory has two services and no further subcategories, so it returns 2.

Execution returns to Cirugías, which updates its total to 2.

Next, the function calls `countServices(Limpieza dental)`. This category contains one service and no further subcategories, so it returns 1.

Cirugías adds the returned value to its total:

`0 + 2 + 1 = 3`

Finally, `countServices(Cirugías)` returns 3.

### Connection to LIFO

The recursive call stack follows the Last In, First Out principle.

When a child function is called, the parent pauses. The child must finish before the parent continues.

This resembles the `Stack` class implemented in Mini-Challenge 7.

### Conclusion

The trace demonstrates how recursion breaks a larger problem into smaller subproblems, processes them using the call stack, and combines their return values.

The result for Cirugías is **3 services**.

# Day 3 — Mini-Challenge 10: Recursive Search, Paths, and Package Pricing

## 1. Objective

The objective of this challenge was to extend the recursive service catalog by implementing functions that can:

- Search for a service in any category.
- Return the complete hierarchical path to a service.
- Calculate package prices with a 10% discount.
- Find all services within a specified price range.

The implementation uses recursion to process categories and subcategories without requiring a fixed number of hierarchy levels.

## 2. Implemented Functions

### findService(category, name)

Searches for a service by name in the current category and its subcategories.

Returns the service object if found, or `null` if it does not exist.

Uses early returns to stop searching immediately after finding a match.

### getServicePath(category, name)

Returns an array containing the complete path from the starting category to the requested service.

Example:

`["Patitas", "Cirugías", "Esterilización", "Gata"]`

Returns `null` if the service does not exist.

### sumServicePrices(category)

Recursively adds the prices of all services belonging to a category and its descendants.

This function does not apply discounts.

It is used as a helper for package pricing.

### getPackagePrice(category)

Calls `sumServicePrices()` to obtain the total price and then applies a 10% discount exactly once.

Formula:

`packagePrice = totalPrice * 0.90`

### getServicesInRange(category, min, max)

Recursively searches the catalog and returns an array containing every service whose price is between `min` and `max`, inclusive.

Unlike `findService()`, this function continues searching after finding a match because it must collect all qualifying services.

## 3. Common Mistake: Applying the Discount in Every Recursive Call

The most important error to avoid in this challenge is applying the package discount inside every recursive call.

If each category discounts its subtotal before returning it to its parent, services in nested categories receive multiple discounts.

This produces an incorrect final package price.

### Example: Cirugías

The `Cirugías` category contains:

| Category | Service | Price (COP) |
|---|---|---:|
| Esterilización | Gata | $280,000 |
| Esterilización | Perra | $350,000 |
| Limpieza dental | Con anestesia | $150,000 |
| **Total** | | **$780,000** |

### Correct Calculation

First, calculate the total price of all services:

`280000 + 350000 + 150000 = 780000`

Then apply the 10% discount once:

`780000 * 0.90 = 702000`

**Correct package price: $702,000 COP**

### Incorrect Calculation

Suppose the recursive function applies the discount at every category level.

Step 1 — Esterilización:

`(280000 + 350000) * 0.90 = 567000`

Step 2 — Limpieza dental:

`150000 * 0.90 = 135000`

Step 3 — Cirugías:

The parent receives already-discounted values:

`567000 + 135000 = 702000`

It then incorrectly applies another discount:

`702000 * 0.90 = 631800`

**Incorrect package price: $631,800 COP**

### Comparison

| Calculation | Price (COP) |
|---|---:|
| Original subtotal | $780,000 |
| Correct price with one 10% discount | $702,000 |
| Incorrect price with repeated discounts | $631,800 |
| Difference | $70,200 |

### Why Is It Incorrect?

Each service in the `Cirugías` package receives a discount at its own subcategory level and another discount at the parent category level.

This is equivalent to multiplying the original total by `0.90` twice:

`780000 * 0.90 * 0.90 = 631800`

That produces an effective discount of 19%, rather than the required 10%.

For categories nested even more deeply, the problem becomes worse because the discount can be applied additional times.

## 4. Solution: Separate Recursion From the Discount

The correct implementation separates the calculation into two functions.

**Recursive helper — sumServicePrices():**

- Visits all services and subcategories.
- Adds their original prices.
- Returns the subtotal without applying discounts.

**Main function — getPackagePrice():**

- Calls the recursive helper.
- Receives the complete subtotal.
- Applies the 10% discount once.
- Returns the final package price.

This separation ensures that the discount is independent of the number of category levels.

It also makes the code easier to test, maintain, and understand.

## 5. Testing and Edge Cases

The test file `tests/catalogo.js` covers:

- Finding services directly inside main categories.
- Finding services inside deeply nested categories.
- Returning `null` for nonexistent services.
- Returning complete service paths.
- Stopping a recursive search immediately after finding a match.
- Calculating package prices using a single discount.
- Returning services within an inclusive price range.
- Returning an empty array when no services match.
- Handling categories with no services or subcategories.

Important expected results:

| Test | Expected |
|---|---|
| Search for Gata | Service object with price 280000 |
| Search for Peluquería | `null` |
| Path to Gata | `["Patitas", "Cirugías", "Esterilización", "Gata"]` |
| Cirugías subtotal | 780000 |
| Cirugías package price | 702000 |
| Empty-category package price | 0 |
| No services in price range | `[]` |

For the price range from 80000 to 150000, the original catalog contains five matching services. The extended catalog may contain additional matches depending on the price of the newly added ophthalmology service.

## 6. Conclusion

This challenge demonstrated how recursion can be used not only to traverse hierarchical structures but also to search, construct paths, filter results, and combine numerical values.

The most important lessons were:

- Use early returns when searching for a single result.
- Use arrays and the spread operator to construct hierarchical paths.
- Combine recursive results when calculating totals or filtering services.
- Keep business rules such as discounts separate from recursive aggregation.
- Test nonexistent elements and empty categories.

Separating `sumServicePrices()` from `getPackagePrice()` prevents the repeated-discount error and guarantees that the final discount is applied exactly once.

# Day 3 — Mini-Challenge 11. Recursion in Clinical Histories

Each recursive helper receives a node. A `null` node represents the empty list and stops the traversal. `getSizeRecursive()` adds one to the size of the remaining list. `getTotalCostRecursive()` accumulates appointment costs from head to tail in the same order as the iterative method. `searchRecursive(condition)` returns the first match or `null` when it reaches the end.

`printInReverseRecursive()` calls its helper on `node.next` before printing the current appointment. Each call keeps its node on the call stack. After reaching `null`, the calls return in LIFO order and print their pending appointments. The tail prints first and the head prints last, without an array or an explicit stack. This gives newest-first output when appointments were registered chronologically. The list keeps its original links.

## Results

| Patient | Size | Total cost (COP) | First vaccination | Appointment dates in reverse order |
|---|---:|---:|---|---|
| Lola | 3 | 275,000 | 02/02 | 20/05, 15/03, 02/02 |
| Toby | 3 | 265,000 | 05/04 | 05/04, 12/01, 10/01 |
| Mía | 2 | 280,000 | No record | 25/02, 18/02 |

`node tests/listRecursion.js` compares both versions using the histories from the clinical report. It also checks missing matches, an empty list, and whether reverse printing preserves the history.

With 100,000 generated appointments, `getSize()` returned 100,000 and `getSizeRecursive()` produced `RangeError: Maximum call stack size exceeded` in Node.js v22.20.0 and v26.5.0 with default settings. Completing the recursive count would require one pending call per node before reaching `null`. That depth requires O(n) auxiliary call-stack memory and exceeds the runtime's stack limit. The exact limit depends on the runtime and the function.

## Complexity and Production Choices

Here `n` is the number of appointments and `k` is the number of nodes examined before a match or the end of the list. Auxiliary memory excludes existing nodes and the output destination.

| Operation | Iterative or nonrecursive time | Iterative or nonrecursive memory | Recursive time | Recursive memory | Production choice |
|---|---|---|---|---|---|
| Size | O(1) with the stored count, O(n) with a traversal | O(1) in either case | O(n) | O(n) | `getSize()` reads the count maintained by insertions and deletions. |
| Total cost | O(n) | O(1) | O(n) | O(n) | The report uses `getTotalCost()`, which traverses the nodes with a single accumulator. |
| Search | O(k), O(n) worst case | O(1) | O(k), O(n) worst case | O(k), O(n) worst case | `search()` stops at the first match and examines long histories with constant auxiliary memory. |
| Reverse printing | O(n) | O(n) for the array of references | O(n) | O(n) on the call stack | `printInReverse()` walks an array from the end and avoids the call-stack depth limit. `printInReverseRecursive()` demonstrates how returning from calls produces the same order. |

# Day 3 — Mini-Challenge 12. Patitas Motor v1.0

The release connects the catalog, reception, editor, and registry through `node demo.js`. The five sections show the service hierarchy, an emergency-priority morning schedule, a record correction with undo and redo, the resulting histories, and a service path with a discounted package price. The final runner exercises each structure with ordinary and edge inputs, including an end-to-end check that all seven new consultations appear exactly once under the correct pets.

The engine modules now live in `src/estructuras/` and `src/dominio/`. The release uses English module names, appointment fields, and catalog labels. The catalog's placeholder was replaced with an eye examination under Ophthalmology, bringing the catalog to ten services and four category levels. The simulated consultation costs are sample data for the demo.

## Twelve-challenge build map

The commit column identifies each challenge's implementation milestone. Earlier preparatory changes and later corrections remain in the Git history. The `v1.0` tag identifies the release commit for challenge 12.

| Challenge | Result | Structure and reason | Milestone |
|---|---|---|---|
| 1. The first consultation | Linked individual appointments and walked the resulting chain. | A node holds the appointment and its next pointer. The same node model supports the list, queue, and stack. | `b3602c7` |
| 2. Clinical history as a list | Added appointments at either end and traversed the history. | A singly linked list with head and tail pointers supports constant-time insertion at both ends. | `4a112fe` |
| 3. Correcting a history | Added search, insertion after a match, and deletion with endpoint handling. | Predicate-based traversal locates a record. Adjusting links preserves the remaining sequence for the registry and editor. | `f6882af` |
| 4. Patitas v0.1 | Created independent histories and generated a clinical report. | A Map provides direct access to a pet's linked list, which later receives completed reception appointments. | `da6dd72` |
| 5. The waiting room | Built and benchmarked the FIFO queue. | A linked queue uses front and rear pointers to serve arrivals in order without shifting entries. | `a4f4388` |
| 6. Emergencies first | Added priority dispatch and simulated appointments using arrival times. | Two FIFO queues preserve order within each priority and allow reception to check for emergencies in constant time. | `9757358` |
| 7. Undo and redo | Implemented reversible adds and deletes, including restoration at the original index. | Two LIFO stacks expose the most recent action first. The saved list index preserves appointment order after undo. | `f068fc4` |
| 8. Patitas v0.2 | Connected completed consultations to histories and corrected a registration error. | The queues feed the simulation, linked histories keep the results, and the editor's stacks reverse the mistaken action. | `6382744` |
| 9. The nested catalog | Implemented listing, counting, and depth measurement for service categories. | A category tree represents arbitrary nesting. Recursive traversal visits children with the same rule at each level. | `7ca5ad6` |
| 10. Paths and packages | Added service lookup, full paths, price filtering, and package totals. | Depth-first search follows each category branch. Summing descendants before discounting applies the package discount once. | `b1fefaf` |
| 11. Recursive history | Compared recursive and iterative operations and reproduced the 100,000-node stack overflow. | Recursion makes the node-plus-rest model explicit. The stored count and iterative operations avoid one call frame per record in routine engine use. | `1df2b00` |
| 12. Patitas v1.0 | Delivered the unified demo, final tests, module layout, and product documentation. | The demo composes the registry, queues, stacks, and catalog tree through their existing domain operations. | `v1.0` |

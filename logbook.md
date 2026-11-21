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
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
# Patitas Motor — Development Logbook Summary

This logbook summarizes the 3-day, 12-challenge development of **Patitas Motor**, a JavaScript veterinary clinic management engine built to learn and apply core data structures and recursion.

---

## Big Picture: What Patitas Motor Does

The system models a veterinary clinic (**Patitas**) by using a different data structure for each real-world problem:

- **Singly Linked Lists** store each pet's chronological medical history.
- **FIFO Queues** manage the waiting room (with a separate priority queue for emergencies).
- **LIFO Stacks** power an **Undo / Redo** editor to fix appointment entry mistakes.
- **Recursion (Trees)** organizes nested veterinary service categories and package pricing.

---

## Day-by-Day Breakdown

### Day 1 (Challenges 1–4): Linked Lists & Clinical Registry (`v0.1`)

- **Nodes & Linked Lists:** Built a `Nodo` class (`data`, `next`) and a `LinkedList` tracking `head`, `tail`, and `size`. Maintaining `head` and `tail` allows **O(1)** (constant-time) insertions at both the beginning and the end.
- **Searching & Deleting:** Added `search`, `insertAfter`, and `delete` (**O(n)**), carefully handling edge cases like deleting the head, middle node, tail, or the only node in a list.
- **Clinical Registry (`v0.1`):** Used a JavaScript `Map` in `ClinicalRegistry` to give each pet (Lola, Toby, Mía) their own independent linked list of appointments and generate total-cost and vaccination reports.

### Day 2 (Challenges 5–8): Queues, Priority Scheduling, Stacks & Undo/Redo (`v0.2`)

- **Waiting Room Queue (FIFO):** Built a node-based `Queue` (`front`, `rear`, `size`) where patients are served in arrival order.
  - *Benchmark insight:* For 100,000 removals, `Queue.dequeue()` took **1.334 ms** compared to **655.229 ms** for `Array.shift()` (about 491× faster) because arrays must shift elements while linked queues only update `front`.
- **Emergency Priority (`Reception`):** Combined two FIFO queues (Emergency and General) using non-preemptive scheduling (20-minute consultations; ongoing visits aren't interrupted, but emergencies jump ahead of general patients once the room is free). In the 7-patient Saturday simulation, average wait times were **8.33 min** for emergencies vs. **58.75 min** for general visits.
- **Undo / Redo (`Stack` & `Editor`):** Built a node-based `Stack` (LIFO) and used two stacks (`undoStack`, `redoStack`) to reverse or reapply appointment additions and deletions. Deletions save the original list index so `undo()` restores the appointment in its exact chronological spot, and any new action clears `redoStack`.
- **Integration (`v0.2`):** Connected reception, simulation, registry, and editor—demonstrating how a mistaken registration (e.g., logging Luna's visit under Max) can be undone and corrected without affecting the waiting room schedule.

### Day 3 (Challenges 9–12): Recursion & Final Release (`v1.0`)

- **Recursive Service Catalog:** Modeled a nested tree of veterinary services (e.g., `Patitas → Cirugías → Esterilización → Gata`) and wrote recursive functions to count services, print indented menus, measure depth, find service paths, and filter by price range.
  - *Key design lesson:* Separated recursive price summing (`sumServicePrices`) from the 10% package discount (`getPackagePrice`) so nested subcategories don't get discounted multiple times.
- **Recursion on Linked Lists & Stack Limits:** Implemented recursive size, total cost, search, and reverse printing (using the call stack's LIFO behavior to print newest-first).
  - *Production takeaway:* Testing 100,000 nodes caused `RangeError: Maximum call stack size exceeded` in the recursive version, confirming why production code keeps iterative loops and a stored `size` counter.
- **Patitas Motor `v1.0`:** Unified all modules (under `src/estructuras/` and `src/dominio/`) into a single end-to-end `demo.js` with tests, an expanded 10-service / 4-level catalog, and complete documentation.

---

## Core Takeaways

1. **Pick the right structure for the job:** Queues for fair waiting lines, stacks for reversible history, linked lists for sequential records, `Map` for fast pet lookups, and trees/recursion for nested categories.
2. **Complexity matters in practice:** Theoretical **O(1)** vs. **O(n)** differences show up dramatically at scale (e.g., `Queue.dequeue()` vs. `Array.shift()`).
3. **Know when *not* to use recursion:** Recursion is clean for shallow, nested trees (like a service catalog), but iterative approaches are safer for long linked lists that could overflow the call stack.

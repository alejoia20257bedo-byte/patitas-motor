# Patitas Motor v1.0

Patitas Motor is a command-line veterinary clinic engine. It keeps a clinical history for each pet, prioritizes emergencies in the waiting room, supports undo and redo for history edits, and calculates prices from a nested service catalog. The demonstration uses fictional clinic records and sample prices in Colombian pesos (COP).

## Run the demo and tests

Use Node.js 22 or newer and Git. The engine uses CommonJS and has no dependencies to install.

```sh
git clone https://github.com/alejoia20257bedo-byte/patitas-motor.git
cd patitas-motor
git checkout v1.0
node demo.js
node pruebas/todo.js
```

If GitHub asks you to authenticate, use an account with access to the repository. The test runner prints `OK` or `FALLA` (failure) for each check and exits with status 1 if any check fails. For the linked-list recursion experiment run `node tests/listRecursion.js`. The expected stack overflow at 100,000 nodes is verified as part of that experiment.

### What the demo shows

1. **Service catalog** — An indented tree with 10 services and four category levels.
2. **Morning reception** — Seven 20-minute consultations, with emergency priority applied when the current consultation ends. The expected service order is Toby, Luna, Kira, Rocky, Max, Simón, Nala. Average wait is 8.33 minutes for emergencies and 58.75 minutes for general patients.
3. **Undo and redo** — Undo removes Luna's consultation from Max's history. After the entry is made under Luna, undo and redo show that the corrected entry can be removed and restored.
4. **Final histories** — Each pet's appointments and total costs. The records retain insertion order.
5. **Service lookup and package pricing** — Cat spay costs 280,000 COP at `Patitas > Surgery > Sterilization > Cat spay`. The Surgery package costs 702,000 COP after one 10% discount on the 780,000 COP subtotal.

## Source layout

| Location | Responsibility |
|---|---|
| `demo.js` | Runs the five sections and connects the domain modules. |
| `src/estructuras/` | `Node`, `LinkedList`, `Queue`, and `Stack` implement the reusable data structures. |
| `src/dominio/` | `ClinicalRegistry`, `Reception`, `Editor`, and `catalog.js` implement clinic operations. |
| `src/simulation.js` | Runs the morning schedule and formats its report. |
| `src/report.js` | Provides the sample histories and a standalone clinical report. |
| `pruebas/todo.js` | Runs normal, edge, and integration checks for the release. |
| `tests/` | Holds focused checks, the queue benchmark, and the stack-overflow experiment. |
| `logbook.md` | Records design diagrams, execution traces, trade-offs, and the 12 challenge milestones. |

### How the structures fit together

- **Node and singly linked list.** A node stores a value and a pointer to the next node. Each pet history keeps head and tail pointers so it can append appointments in constant time. A stored size counter gives an immediate count.
- **Map.** The clinical registry uses the pet's name as a key and gives each pet a separate linked list. Appointments used for totals supply a numeric `cost` in COP.
- **FIFO queues.** Reception puts emergency and general arrivals into separate queues. It checks the emergency queue first and serves each queue in arrival order. A consultation already in progress finishes before another patient is called.
- **LIFO stacks.** The editor places each successful edit on the undo stack. Undo transfers it to the redo stack and redo transfers it back. A new edit clears the redo stack. A deletion stores the original list index so undo can restore the appointment to the same position.
- **Category tree.** A category has a `name`, a `services` array, and a `subcategories` array. Each service has a `name` and a `price`. Depth-first traversal lists the tree, finds the first exact service name and its path, filters by inclusive price range, and totals a package before applying the discount.

Records and edits live in memory for the duration of the process. Pet names are unique keys in this model. The registry appends records in the order received. Reverse printing presents that order from last to first.

## Operation complexity

The table gives worst-case costs unless noted. Space is auxiliary and excludes previously stored records and emitted output. In the table, `n` is the history length, `c` is the number of categories, `s` is the number of services, `h` is the maximum category depth, `r` is the number of matching services, and `b` is the number of characters printed by the catalog listing. Callback and predicate costs are assumed constant. Array appends are amortized.

| Structure | Operations | Time | Auxiliary or result space |
|---|---|---|---|
| Node | Construct, read or update the value, follow or link the next pointer | O(1) | O(1) |
| Linked list | `addAtTheBeginning`, `addAtTheEnd`, `getSize`, `isEmpty` | O(1) | O(1) |
| Linked list | `search`, `indexOf`, `insertAfter`, `delete` | O(n), with early exit on a match | O(1) |
| Linked list | `insertAt` | O(1) at either end or for an invalid index, O(n) worst case for an interior index | O(1) |
| Linked list | `traverse`, `getTotalCost` | O(n) | O(1) |
| Linked list | `toArray`, `printInReverse` | O(n) | O(n) references |
| Linked list | `getSizeRecursive`, `getTotalCostRecursive`, `printInReverseRecursive` | O(n) | O(n) call stack |
| Linked list | `searchRecursive` | O(n), with early exit on a match | O(n) call stack in the worst case |
| Queue | `enqueue`, `dequeue`, `peek`, `getSize`, `isEmpty` | O(1) | O(1) |
| Stack | `push`, `pop`, `peek`, `getSize`, `isEmpty` | O(1) | O(1) |
| Map of histories | `registerAppointment`, `getHistory` | O(1) average in Node.js for map access, plus O(1) to append | O(1) per call |
| Two FIFO queues | `registerArrival`, `callNext` | O(1) | O(1) |
| Two stacks and a linked list | Editor `add` | O(1) average, including the map lookup and resetting the redo stack reference | O(1) |
| Two stacks and a linked list | Editor `delete`, `undo`, `redo` | O(n) worst case when an appointment must be found or its position restored. Empty undo and redo and redoing an append take O(1) on average. | O(1) |
| Category tree | `countServices`, `getDepth` | O(c) | O(h) call stack |
| Category tree | `listCatalog` | O(c + s + b), including formatting and emitting the listing | O(h) call stack plus indentation strings, up to O(h²) characters if retained in all active calls |
| Category tree | `findService`, `getServicePath` | O(c + s), with early exit on a match | O(h) including recursion and any returned path |
| Category tree | `sumServicePrices`, `getPackagePrice` | O(c + s) | O(h) call stack |
| Category tree | `getServicesInRange` | O(c + s) | O(h + r) including the result |

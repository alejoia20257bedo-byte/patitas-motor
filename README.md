# 🐾 Patitas — Clinical Record Engine v0.1

A veterinary clinical record management system built with JavaScript and Node.js.

This project was developed to practice fundamental data structures, particularly singly linked lists, and apply them to managing veterinary medical histories.

## Features

The application currently supports:

- Creating independent medical histories for multiple pets.
- Registering new medical appointments.
- Adding appointments at the beginning or end of a linked list.
- Searching for appointments using condition functions.
- Inserting appointments after matching records.
- Deleting appointments while preserving the list's connections.
- Displaying medical histories in chronological order.
- Calculating total medical expenses for each pet.
- Finding recorded vaccinations.

## Technologies

- **JavaScript:** Application logic and data structures.
- **Node.js:** JavaScript runtime.
- **Git:** Version control.
- **GitHub:** Source code repository.

No external dependencies are required.

## Project Structure

```text
patitas-motor/
├── src/
│   ├── Nodo.js
│   ├── ListaEnlazada.js
│   ├── RegistroClinico.js
│   └── report.js
├── tests/
│   ├── nodos.js
│   └── list.js
├── logbook.md
└── README.md
```

### Main Components

**`Nodo.js`**

Defines the basic node structure. Each node stores data and a reference to the next node.

**`ListaEnlazada.js`**

Implements a singly linked list with references to the head and tail.

Supported methods include:

- `addAtTheEnd(data)`
- `addAtTheBeginning(data)`
- `traverse(callback)`
- `toArray()`
- `isEmpty()`
- `getSize()`
- `search(condition)`
- `insertAfter(condition, data)`
- `delete(condition)`

**`RegistroClinico.js`**

Implements the `ClinicalRegistry` class, which manages a linked list for each pet using a JavaScript `Map`.

**`report.js`**

Loads the clinic's sample medical records and generates a report containing appointment details, total expenses, and vaccination information.

## How to Run

### Prerequisites

Make sure Node.js and Git are installed.

Check your Node.js installation:

```bash
node --version
```

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/patitas-motor.git
```

Replace `YOUR_USERNAME` with your GitHub username.

### 2. Navigate to the Project

```bash
cd patitas-motor
```

### 3. Generate the Clinical Report

```bash
node src/report.js
```

The program displays the medical histories of Lola, Toby, and Mía.

### 4. Run the Tests

```bash
node tests/list.js
```

The test suite verifies linked-list insertion, searching, deletion, and important edge cases.

## Sample Clinical Report

| Pet | Appointments | Total Cost | Vaccination |
|---|---:|---:|---|
| Lola | 3 | $275.000 | 02/02 |
| Toby | 3 | $265.000 | 05/04 |
| Mía | 2 | $280.000 | No record |

**Total:** 8 appointments across 3 pets, representing $820.000 COP in medical expenses.

## Data Structures

### Singly Linked List

Each node contains:

- `data`: The stored medical appointment.
- `next`: A reference to the next node.

The list maintains:

- `head`: First node.
- `tail`: Last node.
- `size`: Number of nodes.

Maintaining both head and tail references allows inserting nodes at either end in O(1) time.

### Map

The clinical registry uses a JavaScript `Map` to associate pet names with their corresponding linked lists.

This allows the system to organize multiple independent medical histories.

## Development Progress

- **Mini-Challenge 1:** Nodes and manual connections.
- **Mini-Challenge 2:** Linked-list insertion and traversal.
- **Mini-Challenge 3:** Searching, insertion after a node, and deletion.
- **Mini-Challenge 4:** Clinical registry and reporting.

## Current Limitations

- Medical records are stored in memory and disappear when the program ends.
- Appointment dates do not include a year.
- Appointments are displayed in insertion order, so records must be registered chronologically.
- Vaccination searching returns the first matching record, which may not be the latest if multiple vaccinations exist.
- Pet names are used as identifiers, so pets sharing a name cannot yet be distinguished.

## Future Improvements

- Persistent data storage.
- Unique identifiers for pets.
- Automatic chronological ordering.
- More advanced vaccination searches.
- Appointment scheduling and waiting-room management.

## Version

**v0.1 — Initial Clinical Record Engine**

Developed as a JavaScript data structures learning project.
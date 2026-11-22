
const assert = require("node:assert/strict");

const {
    catalogo,
    findService,
    getServicePath,
    sumServicePrices,
    getPackagePrice,
    getServicesInRange
} = require("../src/catalogo");

// -----------------------------------------
// 1. Test findService()
// -----------------------------------------

console.log("Testing findService()...");

// Service in a main category
assert.deepEqual(findService(catalogo, "Rabia"), {
    nombre: "Rabia",
    precio: 45000
});

// Service in a nested category
assert.deepEqual(findService(catalogo, "Gata"), {
    nombre: "Gata",
    precio: 280000
});

// Nonexistent service
assert.equal(findService(catalogo, "Peluquería"), null);

console.log("✓ findService() passed");

// -----------------------------------------
// 2. Test getServicePath()
// -----------------------------------------

console.log("Testing getServicePath()...");

// Service in a main category
assert.deepEqual(
    getServicePath(catalogo, "Rabia"),
    ["Patitas", "Vacunas", "Rabia"]
);

// Service in a nested category
assert.deepEqual(
    getServicePath(catalogo, "Gata"),
    ["Patitas", "Cirugías", "Esterilización", "Gata"]
);

// Nonexistent service
assert.equal(
    getServicePath(catalogo, "Peluquería"),
    null
);

console.log("✓ getServicePath() passed");

// -----------------------------------------
// 3. Test sumServicePrices()
// -----------------------------------------

console.log("Testing sumServicePrices()...");

const cirugias = catalogo.subcategorias.find(
    category => category.nombre === "Cirugías"
);

const esterilizacion = cirugias.subcategorias.find(
    category => category.nombre === "Esterilización"
);

const limpiezaDental = cirugias.subcategorias.find(
    category => category.nombre === "Limpieza dental"
);

assert.equal(sumServicePrices(esterilizacion), 630000);
assert.equal(sumServicePrices(limpiezaDental), 150000);
assert.equal(sumServicePrices(cirugias), 780000);

console.log("✓ sumServicePrices() passed");

// -----------------------------------------
// 4. Test getPackagePrice()
// -----------------------------------------

console.log("Testing getPackagePrice()...");

const vacunas = catalogo.subcategorias.find(
    category => category.nombre === "Vacunas"
);

assert.equal(getPackagePrice(esterilizacion), 567000);
assert.equal(getPackagePrice(limpiezaDental), 135000);
assert.equal(getPackagePrice(cirugias), 702000);
assert.equal(getPackagePrice(vacunas), 117000);

// Check that the discount is applied only once
assert.equal(
    getPackagePrice(cirugias),
    sumServicePrices(cirugias) * 0.90
);

console.log("✓ getPackagePrice() passed");

// -----------------------------------------
// 5. Test getServicesInRange()
// -----------------------------------------

console.log("Testing getServicesInRange()...");

const min = 80000;
const max = 150000;

const results = getServicesInRange(catalogo, min, max);

const expectedNames = [
    "Consulta a domicilio",
    "Dermatología",
    "Cardiología",
    "Con anestesia",
    "Triple felina"
];

// Account for the optional Oftalmología service
// added during Mini-Challenge 9.
const consultas = catalogo.subcategorias.find(
    category => category.nombre === "Consultas"
);

const especializada = consultas.subcategorias.find(
    category => category.nombre === "Especializada"
);

const oftalmologia = especializada.subcategorias.find(
    category => category.nombre === "Oftalmología"
);

if (oftalmologia) {
    for (const service of oftalmologia.servicios) {
        if (service.precio >= min && service.precio <= max) {
            expectedNames.push(service.nombre);
        }
    }
}

// Verify the exact matching service names
assert.deepEqual(
    results.map(service => service.nombre).sort(),
    expectedNames.sort()
);

// Verify that every price is inside the range
for (const service of results) {
    assert.ok(service.precio >= min);
    assert.ok(service.precio <= max);
}

// No matching services
assert.deepEqual(
    getServicesInRange(catalogo, 500000, 600000),
    []
);

console.log("✓ getServicesInRange() passed");

// -----------------------------------------
// 6. Test empty category
// -----------------------------------------

console.log("Testing empty category...");

const emptyCategory = {
    nombre: "Empty",
    servicios: [],
    subcategorias: []
};

assert.equal(findService(emptyCategory, "Gata"), null);
assert.equal(getServicePath(emptyCategory, "Gata"), null);
assert.equal(sumServicePrices(emptyCategory), 0);
assert.equal(getPackagePrice(emptyCategory), 0);

assert.deepEqual(
    getServicesInRange(emptyCategory, 80000, 150000),
    []
);

console.log("✓ Empty category tests passed");

// -----------------------------------------
// 7. Test early return
// -----------------------------------------

console.log("Testing early return...");

const earlyReturnCategory = {
    nombre: "Test",
    servicios: [
        { nombre: "Target", precio: 10000 }
    ],
    subcategorias: [
        {
            get servicios() {
                throw new Error(
                    "Search continued after finding Target!"
                );
            },
            nombre: "Should not be visited",
            subcategorias: []
        }
    ]
};

// Both functions must stop before visiting
// the subcategory that throws an error.
assert.deepEqual(
    findService(earlyReturnCategory, "Target"),
    { nombre: "Target", precio: 10000 }
);

assert.deepEqual(
    getServicePath(earlyReturnCategory, "Target"),
    ["Test", "Target"]
);

console.log("✓ Early return tests passed");

// -----------------------------------------
// Final result
// -----------------------------------------

console.log("\nAll Mini-Challenge 10 tests passed!");

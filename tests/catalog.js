
const assert = require("node:assert/strict");

const {
    catalog,
    findService,
    getServicePath,
    sumServicePrices,
    getPackagePrice,
    getServicesInRange
} = require("../src/dominio/catalog");

// -----------------------------------------
// 1. Test findService()
// -----------------------------------------

console.log("Testing findService()...");

// Service in a main category
assert.deepEqual(findService(catalog, "Rabies"), {
    name: "Rabies",
    price: 45000
});

// Service in a nested category
assert.deepEqual(findService(catalog, "Cat spay"), {
    name: "Cat spay",
    price: 280000
});

// Nonexistent service
assert.equal(findService(catalog, "Grooming"), null);

console.log("✓ findService() passed");

// -----------------------------------------
// 2. Test getServicePath()
// -----------------------------------------

console.log("Testing getServicePath()...");

// Service in a main category
assert.deepEqual(
    getServicePath(catalog, "Rabies"),
    ["Patitas", "Vaccines", "Rabies"]
);

// Service in a nested category
assert.deepEqual(
    getServicePath(catalog, "Cat spay"),
    ["Patitas", "Surgery", "Sterilization", "Cat spay"]
);

// Nonexistent service
assert.equal(
    getServicePath(catalog, "Grooming"),
    null
);

console.log("✓ getServicePath() passed");

// -----------------------------------------
// 3. Test sumServicePrices()
// -----------------------------------------

console.log("Testing sumServicePrices()...");

const surgery = catalog.subcategories.find(
    category => category.name === "Surgery"
);

const sterilization = surgery.subcategories.find(
    category => category.name === "Sterilization"
);

const dentalCleaning = surgery.subcategories.find(
    category => category.name === "Dental cleaning"
);

assert.equal(sumServicePrices(sterilization), 630000);
assert.equal(sumServicePrices(dentalCleaning), 150000);
assert.equal(sumServicePrices(surgery), 780000);

console.log("✓ sumServicePrices() passed");

// -----------------------------------------
// 4. Test getPackagePrice()
// -----------------------------------------

console.log("Testing getPackagePrice()...");

const vaccines = catalog.subcategories.find(
    category => category.name === "Vaccines"
);

assert.equal(getPackagePrice(sterilization), 567000);
assert.equal(getPackagePrice(dentalCleaning), 135000);
assert.equal(getPackagePrice(surgery), 702000);
assert.equal(getPackagePrice(vaccines), 117000);

// Check that the discount is applied only once
assert.equal(
    getPackagePrice(surgery),
    sumServicePrices(surgery) * 0.90
);

console.log("✓ getPackagePrice() passed");

// -----------------------------------------
// 5. Test getServicesInRange()
// -----------------------------------------

console.log("Testing getServicesInRange()...");

const min = 80000;
const max = 150000;

const results = getServicesInRange(catalog, min, max);

const expectedNames = [
    "Home consultation",
    "Dermatology",
    "Cardiology",
    "Dental cleaning with anesthesia",
    "Feline triple vaccine"
];

// Account for the optional Ophthalmology service
// added during Mini-Challenge 9.
const consultations = catalog.subcategories.find(
    category => category.name === "Consultations"
);

const specialist = consultations.subcategories.find(
    category => category.name === "Specialist care"
);

const ophthalmology = specialist.subcategories.find(
    category => category.name === "Ophthalmology"
);

if (ophthalmology) {
    for (const service of ophthalmology.services) {
        if (service.price >= min && service.price <= max) {
            expectedNames.push(service.name);
        }
    }
}

// Verify the exact matching service names
assert.deepEqual(
    results.map(service => service.name).sort(),
    expectedNames.sort()
);

// Verify that every price is inside the range
for (const service of results) {
    assert.ok(service.price >= min);
    assert.ok(service.price <= max);
}

// No matching services
assert.deepEqual(
    getServicesInRange(catalog, 500000, 600000),
    []
);

console.log("✓ getServicesInRange() passed");

// -----------------------------------------
// 6. Test empty category
// -----------------------------------------

console.log("Testing empty category...");

const emptyCategory = {
    name: "Empty",
    services: [],
    subcategories: []
};

assert.equal(findService(emptyCategory, "Cat spay"), null);
assert.equal(getServicePath(emptyCategory, "Cat spay"), null);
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
    name: "Test",
    services: [
        { name: "Target", price: 10000 }
    ],
    subcategories: [
        {
            get services() {
                throw new Error(
                    "Search continued after finding Target!"
                );
            },
            name: "Should not be visited",
            subcategories: []
        }
    ]
};

// Both functions must stop before visiting
// the subcategory that throws an error.
assert.deepEqual(
    findService(earlyReturnCategory, "Target"),
    { name: "Target", price: 10000 }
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

const catalog = {
    name: "Patitas",
    services: [],
    subcategories: [
        {
            name: "Consultations",
            services: [
                { name: "General consultation", price: 60000 },
                { name: "Home consultation", price: 90000 }
            ],
            subcategories: [
                {
                    name: "Specialist care",
                    services: [
                        { name: "Dermatology", price: 110000 },
                        { name: "Cardiology", price: 130000 }
                    ],
                    subcategories: [{
                        name: "Ophthalmology",
                        services: [
                            { name: "Eye examination", price: 100000 }
                        ],
                        subcategories: []
                    }]
                }
            ]
        },
        {
            name: "Surgery",
            services: [],
            subcategories: [
                {
                    name: "Sterilization",
                    services: [
                        { name: "Cat spay", price: 280000 },
                        { name: "Dog spay", price: 350000 }
                    ],
                    subcategories: []
                },
                {
                    name: "Dental cleaning",
                    services: [
                        { name: "Dental cleaning with anesthesia", price: 150000 }
                    ],
                    subcategories: []
                }
            ]
        },
        {
            name: "Vaccines",
            services: [
                { name: "Rabies", price: 45000 },
                { name: "Feline triple vaccine", price: 85000 }
            ],
            subcategories: []
        }
    ]
};

// Count every service belonging to the current category and all its descendants
function countServices(category) {
    let total = category.services.length;
    for (const subcategory of category.subcategories) {
        total += countServices(subcategory);
    }
    return total;
}

// Print the entire catalog with indentation that reflects its hierarchy.
function listCatalog(category, level = 0) {
    const indent = ' '.repeat(level * 4);
    console.log(`${indent}- ${category.name}`);
    const serviceIndent = ' '.repeat((level + 1) * 4);
    for (const service of category.services) {
        console.log(`${serviceIndent}* ${service.name} — ${service.price.toLocaleString("en-US")} COP`);
    }
    for (const subcategory of category.subcategories) {
        listCatalog(subcategory, level + 1);
    }
}

// Find the maximum number of category levels
function getDepth(category) {
    let maxDepth = 0;
    for (const subcategory of category.subcategories) {
        const currentSubDepth = getDepth(subcategory);
        maxDepth = Math.max(maxDepth, currentSubDepth);
    }
    return maxDepth + 1;
}

// Find a service or return null
function findService(category, name) {
    for (const service of category.services) {
        if (service.name === name) {
            return service;
        }
    }
    for (const subcategory of category.subcategories) {
        const result = findService(subcategory, name);
        if (result !== null) {
            return result;
        }
    }
    return null;
}

// Return the full path to a service
function getServicePath(category, name) {
    const path = [];

    function findPath(current) {
        path.push(current.name);
        for (const service of current.services) {
            if (service.name === name) {
                path.push(service.name);
                return true;
            }
        }
        for (const subcategory of current.subcategories) {
            if (findPath(subcategory)) {
                return true;
            }
        }
        path.pop();
        return false;
    }

    return findPath(category) ? path : null;
}

// A recursive helper that calculates the total price without discounts.
function sumServicePrices(category) {
    let total = 0;
    for (const service of category.services) {
        total += service.price
    }
    for (const subcategory of category.subcategories) {
        total += sumServicePrices(subcategory);
    }
    return total
}

// Calculate a package with a single 10% discount
function getPackagePrice(category) {
    let total = sumServicePrices(category);
    let discountPrice = total * 0.90;
    return discountPrice;
}

// Return services within a price range
function getServicesInRange(category, min, max) {
    const results = [];

    function collect(current) {
        for (const service of current.services) {
            if (service.price >= min && service.price <= max) {
                results.push(service);
            }
        }
        for (const subcategory of current.subcategories) {
            collect(subcategory);
        }
    }

    collect(category);
    return results;
}

module.exports = {
    catalog,
    countServices,
    listCatalog,
    getDepth,
    findService,
    getServicePath,
    sumServicePrices,
    getPackagePrice,
    getServicesInRange
};

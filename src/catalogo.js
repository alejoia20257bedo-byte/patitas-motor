const catalogo = {
    nombre: "Patitas",
    servicios: [],
    subcategorias: [
        {
            nombre: "Consultas",
            servicios: [
                { nombre: "Consulta general", precio: 60000 },
                { nombre: "Consulta a domicilio", precio: 90000 }
            ],
            subcategorias: [
                {
                    nombre: "Especializada",
                    servicios: [
                        { nombre: "Dermatología", precio: 110000 },
                        { nombre: "Cardiología", precio: 130000 }
                    ],
                    subcategorias: [{
                        nombre: "...",
                        servicios: [
                            { nombre: "...", precio: 0 }
                        ],
                        subcategorias: []
                    }]
                }
            ]
        },
        {
            nombre: "Cirugías",
            servicios: [],
            subcategorias: [
                {
                    nombre: "Esterilización",
                    servicios: [
                        { nombre: "Gata", precio: 280000 },
                        { nombre: "Perra", precio: 350000 }
                    ],
                    subcategorias: []
                },
                {
                    nombre: "Limpieza dental",
                    servicios: [
                        { nombre: "Con anestesia", precio: 150000 }
                    ],
                    subcategorias: []
                }
            ]
        },
        {
            nombre: "Vacunas",
            servicios: [
                { nombre: "Rabia", precio: 45000 },
                { nombre: "Triple felina", precio: 85000 }
            ],
            subcategorias: []
        }
    ]
};

// Count every service belonging to the current category and all its descendants
function countServices(category) {
    let total = category.servicios.length;
    for (const subcategory of category.subcategorias) {
        total += countServices(subcategory);
    }
    return total;
}

// Print the entire catalog with indentation that reflects its hierarchy.
function listCatalog(category, level = 0) {
    const indent = ' '.repeat(level * 4);
    console.log(`${indent}- ${category.nombre}`);
    const serviceIndent = ' '.repeat((level + 1) * 4);
    for (const service of category.servicios) {
        console.log(`${serviceIndent}* ${service.nombre} — $${service.precio.toLocaleString("es-CO")}`);
    }
    for (const subcategory of category.subcategorias) {
        listCatalog(subcategory, level + 1);
    }
}

// Find the maximum number of category levels
function getDepth(category) {
    let maxDepth = 0;
    for (const subcategory of category.subcategorias) {
        const currentSubDepth = getDepth(subcategory);
        maxDepth = Math.max(maxDepth, currentSubDepth);
    }
    return maxDepth + 1;
}

// Find a service or return null
function findService(category, name) {
    for (const service of category.servicios) {
        if (service.nombre === name) {
            return service;
        }
    } 
    for (const subcategory of category.subcategorias) {
        const result = findService(subcategory, name);
        if (result !== null) {
            return result;
        }
    }
    return null;
}

// Return the full path to a service
function getServicePath(category, name) {
    for (const service of category.servicios) {
        if (service.nombre === name) {
            return [
                category.nombre,
                service.nombre
            ];
        }
    }
    for (const subcategory of category.subcategorias) {
        const path = getServicePath(subcategory, name);
        if (path !== null) {
            return [
                category.nombre,
                ...path
            ];
        }
    }
    return null;
}

// A recursive helper that calculates the total price without discounts.
function sumServicePrices(category) {
    let total = 0;
    for (const service of category.servicios) {
        total += service.precio
    }
    for (const subcategory of category.subcategorias) {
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
    const results = []
    for (const service of category.servicios) {
        if (service.precio >= min && service.precio <= max) {
            results.push(service);
        }
    }
    for (const subcategory of category.subcategorias) {
        const subResults = getServicesInRange(subcategory, min, max);
        results.push(...subResults)
    }
    return results
}

module.exports = {
    catalogo,
    findService,
    getServicePath,
    sumServicePrices,
    getPackagePrice,
    getServicesInRange
};
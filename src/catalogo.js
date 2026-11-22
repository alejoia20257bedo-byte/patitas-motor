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
console.log("Total services:", countServices(catalogo));
console.log("Maximum depth:", getDepth(catalogo));

listCatalog(catalogo);

module.exports = catalogo;
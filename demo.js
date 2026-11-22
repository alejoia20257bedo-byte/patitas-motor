const Editor = require("./src/dominio/Editor");
const {
    catalog,
    countServices,
    listCatalog,
    getDepth,
    findService,
    getServicePath,
    sumServicePrices,
    getPackagePrice
} = require("./src/dominio/catalog");
const sampleClinic = require("./src/report");
const { simulateMorning, printMorningReport } = require("./src/simulation");

function formatPrice(amount) {
    return `${amount.toLocaleString("en-US")} COP`;
}

function runDemo() {
    const editor = new Editor();
    for (const [pet, history] of sampleClinic.registry) {
        history.traverse(appointment => editor.registry.registerAppointment(pet, appointment));
    }

    console.log("PATITAS MOTOR v1.0");

    console.log("\n1. Service catalog");
    listCatalog(catalog);
    console.log(`${countServices(catalog)} services across ${getDepth(catalog)} category levels.`);

    console.log("\n2. Morning reception and emergency priority");
    const appointments = simulateMorning();
    printMorningReport(appointments);

    console.log("\n3. Correcting a record with undo and redo");
    const misplaced = appointments.find(appointment => appointment.pet === "Luna");
    for (const appointment of appointments) {
        if (appointment !== misplaced) {
            editor.add(appointment.pet, appointment);
        }
    }

    editor.add("Max", misplaced);
    console.log(`Data entry mistake placed Luna's consultation (${misplaced.id}) under Max.`);
    const undone = editor.undo();
    console.log(`Undo removed ${undone.appointment.id} from ${undone.pet}'s history.`);

    editor.add(misplaced.pet, misplaced);
    console.log(`The corrected entry placed ${misplaced.id} under ${misplaced.pet}.`);
    editor.undo();
    console.log("Undo temporarily removed the corrected entry.");
    const redone = editor.redo();
    console.log(`Redo restored ${redone.appointment.id} to ${redone.pet}'s history.`);

    console.log("\n4. Final clinical histories");
    for (const [pet, history] of editor.registry.registry) {
        console.log(`${pet} | ${history.getSize()} appointment(s) | ${formatPrice(history.getTotalCost())}`);
        history.traverse(appointment => {
            const when = appointment.date ?? `${appointment.startTime}–${appointment.finishTime}`;
            console.log(`  ${when} | ${appointment.reason} | ${formatPrice(appointment.cost)}`);
        });
    }

    console.log("\n5. Service lookup and package pricing");
    const service = findService(catalog, "Cat spay");
    const path = getServicePath(catalog, service.name);
    const surgery = catalog.subcategories.find(category => category.name === path[1]);
    console.log(path.join(" > "));
    console.log(`Service price is ${formatPrice(service.price)}.`);
    console.log(`Surgery subtotal is ${formatPrice(sumServicePrices(surgery))}.`);
    console.log(`Surgery package with a 10% discount is ${formatPrice(getPackagePrice(surgery))}.`);

    return editor.registry;
}

if (require.main === module) {
    runDemo();
}

module.exports = runDemo;

import { Product } from "./models/Product.js";
import { PhysicalProduct } from "./models/PhysicalProduct.js";
import { DigitalProduct } from "./models/DigitalProduct.js";
import { calculateTax } from "./utils/taxCalculator.js";
// One array holds both product types (this is polymorphism)
const products = [
    new PhysicalProduct("P100", "Laptop", 1200, 2.5),
    new PhysicalProduct("P200", "T-Shirt", 20, 0.2),
    new DigitalProduct("D100", "E-Book", 15, 5),
    new DigitalProduct("D200", "Software License", 99, 250),
];
// Each product uses its own "displayDetails()"" and "getPriceWithTax()
for (const product of products) {
    console.log(product.displayDetails());
    console.log(`Price with tax: $${calculateTax(product).toFixed(2)}`);
    console.log("---");
}
//# sourceMappingURL=main.js.map
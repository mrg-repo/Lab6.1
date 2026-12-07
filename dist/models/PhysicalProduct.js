import { Product } from "./Product.js";
// Physical products, weight and a 10% tax
export class PhysicalProduct extends Product {
    weight;
    constructor(sku, name, price, weight) {
        super(sku, name, price);
        this.weight = weight;
    }
    get formattedWeight() {
        return `${this.weight} kg`;
    }
    displayDetails() {
        return super.displayDetails() + ` It weighs ${this.formattedWeight}.`;
    }
    getPriceWithTax() {
        return this.price * 1.1;
    }
}
//# sourceMappingURL=PhysicalProduct.js.map
import { Product } from "./Product.js";
// Digital products have a file size and no tax
export class DigitalProduct extends Product {
    fileSize;
    constructor(sku, name, price, fileSize) {
        super(sku, name, price);
        this.fileSize = fileSize;
    }
    get formattedFileSize() {
        return `${this.fileSize} MB`;
    }
    displayDetails() {
        return super.displayDetails() + ` File size: ${this.formattedFileSize}.`;
    }
    getPriceWithTax() {
        return this.price;
    }
}
//# sourceMappingURL=DigitalProduct.js.map
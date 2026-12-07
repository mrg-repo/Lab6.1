import { Product } from "./Product.js";
export declare class DigitalProduct extends Product {
    fileSize: number;
    constructor(sku: string, name: string, price: number, fileSize: number);
    get formattedFileSize(): string;
    displayDetails(): string;
    getPriceWithTax(): number;
}
//# sourceMappingURL=DigitalProduct.d.ts.map
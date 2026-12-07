import { Product } from "./Product.js";

// Digital products have a file size and no tax
export class DigitalProduct extends Product {
  fileSize: number;

  constructor(sku: string, name: string, price: number, fileSize: number) {
    super(sku, name, price);
    this.fileSize = fileSize;
  }

  get formattedFileSize(): string {
    return `${this.fileSize} MB`;
  }

  displayDetails(): string {
    return super.displayDetails() + ` File size: ${this.formattedFileSize}.`;
  }

  getPriceWithTax(): number {
    return this.price;
  }
}
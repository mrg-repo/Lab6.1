import { Product } from "./Product.js";

// Physical products, weight and a 10% tax
export class PhysicalProduct extends Product {
  weight: number;

  constructor(sku: string, name: string, price: number, weight: number) {
    super(sku, name, price);
    this.weight = weight;
  }

  get formattedWeight(): string {
    return `${this.weight} kg`;
  }

  displayDetails(): string {
    return super.displayDetails() + ` It weighs ${this.formattedWeight}.`;
  }

  getPriceWithTax(): number {
    return this.price * 1.1;
  }
}
import { Product } from "../models/Product.js";

// Returns the price with tax for any product type
export function calculateTax(product: Product): number {
  return product.getPriceWithTax();
}


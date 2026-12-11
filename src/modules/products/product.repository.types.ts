import type { CreateProductInput, Product } from "./product.types.js";

export interface ProductRepository {
  create(input: CreateProductInput): Product;

  findAll(): Product[];

  findById(productId: number): Product | undefined;
}

import type { CreateProductInput, Product } from "./product.types.js";

// Temporary in-memory storage
const products: Product[] = [];

let nextProductId = 1;

// Create a new product
export const createProductRepository = (input: CreateProductInput): Product => {
  const product: Product = {
    id: nextProductId++,
    name: input.name,
    price: input.price,
    ...(input.description !== undefined
      ? { description: input.description }
      : {}),
  };
  products.push(product);
  return product;
};


// Find all products
export const findAllProductsRepository = (): Product[] => {
  return [...products];
};


// Find a product by ID
export const findProductByIdRepository = (productId: number): Product | undefined => {
  return products.find((product) => product.id === productId);
};
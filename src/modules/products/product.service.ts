import type { CreateProductInput, Product } from "./product.types.js";

const products: Product[] = [];

let nextProductId = 1;
export const createProduct = (input: CreateProductInput): Product => {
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

export const getAllProducts = (): Product[] => {
  return [...products];
};

export const getProductById = (productId: number): Product | undefined => {
  return products.find((product) => product.id === productId);
};

import type {
  CreateProductInput,
  Product,
  ProductQuery,
} from "./product.types.js";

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

export const getProducts = (
  query: ProductQuery,
): {
  products: Product[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
} => {
  const filteredProducts = query.search
    ? products.filter((product) =>
        product.name.toLowerCase().includes(query.search!.toLowerCase()),
      )
    : products;

  const total = filteredProducts.length;
  const startIndex = (query.page - 1) * query.limit;

  const paginatedProducts = filteredProducts.slice(
    startIndex,
    startIndex + query.limit,
  );

  return {
    products: paginatedProducts,
    meta: {
      page: query.page,
      limit: query.limit,
      total,
      totalPages: Math.ceil(total / query.limit),
    },
  };
};

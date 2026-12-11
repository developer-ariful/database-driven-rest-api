import {
  createProductRepository,
  findAllProductsRepository,
  findProductByIdRepository,
} from "./product.repository.js";
import type {
  CreateProductInput,
  Product,
  ProductQuery,
} from "./product.types.js";

// Create a new product
export const createProduct = (input: CreateProductInput): Product => {
  return createProductRepository(input);
};

// Get all products with Search and Pagination
export const getAllProducts = (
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
  const allProducts = findAllProductsRepository();

  const filteredProducts = query.search
    ? allProducts.filter((product) =>
        product.name.toLowerCase().includes(query.search!.toLowerCase()),
      )
    : allProducts;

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

// Get a product by ID

export const getProductById = (productId: number): Product | undefined => {
  return findProductByIdRepository(productId);
};


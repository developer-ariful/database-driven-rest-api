import type { z } from "zod";
import type {
  createProductSchema,
  productParamsSchema,
  productQuerySchema,
} from "./product.validation.js";

// Request Body Type
export type CreateProductInput = z.output<typeof createProductSchema>;

// Query Parameters Type
export type ProductQuery = z.output<typeof productQuerySchema>;

// Router Parameters type
export type ProductParams = z.output<typeof productParamsSchema>;


export type ProductValidatedLocals = {
    validated: {
        body?: CreateProductInput;
        query?: ProductQuery;
        params?: ProductParams;
    }
}


export interface Product {
    id: number;
    name: string;
    price: number;
    description?: string;
}
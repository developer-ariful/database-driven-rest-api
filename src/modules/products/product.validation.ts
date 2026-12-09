import { z } from "zod";

// 1. Request body validation

export const createProductSchema = z.object({
  name: z.string().trim().min(2).max(100),
  price: z.coerce.number().positive(),
  description: z.string().trim().max(500).optional(),
});

// 2. Query Parameter Validation
export const productQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  search: z.string().trim().optional(),
});

//  3. Route Parameter Validation
export const productParamsSchema = z.object({
  productId: z.coerce.number().int().positive(),
});

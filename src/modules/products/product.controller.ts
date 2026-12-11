import type { Request, RequestHandler, Response } from "express";
import type { ProductValidatedLocals } from "./product.types.js";
import { RESPONSE_MESSAGE } from "../../shared/responses/response-messages.js";
import { sendSuccess } from "../../shared/responses/api-response.js";
import { getProductById, getProducts } from "./product.service.js";
import { ApiError } from "../../shared/errors/api-error.js";

export const crateProductController: RequestHandler<
  Record<string, string>,
  unknown,
  unknown,
  Record<string, string>,
  ProductValidatedLocals
> = (_req: Request, res: Response) => {
  const product = res.locals["validated"].body;

  if (!product) {
    throw new Error("Validated product body is missing");
  }

  return sendSuccess(res, RESPONSE_MESSAGE.CREATED, product, 201);
};

export const getProductsController: RequestHandler<
  Record<string, string>,
  unknown,
  unknown,
  Record<string, string>,
  ProductValidatedLocals
> = (_req, res) => {
  const query = res.locals["validated"].query;

  if (!query) {
    throw new Error("Validated query parameters are missing");
  }

  const result = getProducts(query);

  return sendSuccess(
    res,
    RESPONSE_MESSAGE.FETCHED,
    result.products,
    200,
    result.meta,
  );
};

export const getProductByIdController: RequestHandler<
  Record<string, string>,
  unknown,
  unknown,
  Record<string, string>,
  ProductValidatedLocals
> = (_req, res) => {
  const params = res.locals["validated"].params;

  if (!params) {
    throw new Error("Validated route parameters are missing");
  }

  const product = getProductById(params.productId);

  if (!product) {
    throw new ApiError(RESPONSE_MESSAGE.NOT_FOUND, 404);
  }

  return sendSuccess(res, RESPONSE_MESSAGE.FETCHED, product, 200);
};

import type { Request, RequestHandler, Response } from "express";
import type { ProductValidatedLocals } from "./product.types.js";
import { RESPONSE_MESSAGE } from "../../shared/responses/response-messages.js";
import { sendSuccess } from "../../shared/responses/api-response.js";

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

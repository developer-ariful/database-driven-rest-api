import { z } from "zod";

import { ApiError } from "../shared/errors/api-error.js";
import type { RequestHandler
} from "express";

type RequestPart = "body" | "query" | "params";

type ValidatedRequestData = Partial<Record<RequestPart, unknown>>;

export type ValidatedRequestLocals<TPart extends RequestPart, TOutput> = {
  validated: Partial<Record<RequestPart, unknown>> & Record<TPart, TOutput>;
};

export const validateRequest = <
  TSchema extends z.ZodType,
  TPart extends RequestPart,
>(
  schema: z.ZodType,
  part: RequestPart,
): RequestHandler<
  any,
  any,
  any,
  ValidatedRequestLocals<TPart, z.output<TSchema>>
> => {
  return (req, res, next) => {
    const result = schema.safeParse(req[part]);

    if (!result.success) {
      const details = result.error.issues
        .map((issue) => {
          const path = issue.path.join(".") || part;
          return `${path}: ${issue.message}`;
        })
        .join("; ");
      next(
        new ApiError(
          `Validation failed for ${part}:. Details: ${details}`,
          400,
        ),
      );
      return;
    }

    const current = (res.locals["validated"] ?? {}) as ValidatedRequestData;

    res.locals["validated"] = {
      ...current,
      [part]: result.data,
    } as ValidatedRequestLocals<TPart, z.output<TSchema>>["validated"];

    next();
  };
};

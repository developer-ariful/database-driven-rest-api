import express, { type Request, type Response } from "express";
import cors from "cors";
import helmet from "helmet";
import { env } from "./config/env.js";
import { sendSuccess } from "./shared/responses/api-response.js";
import { RESPONSE_MESSAGE } from "./shared/responses/response-messages.js";
import { notFoundMiddleware } from "./middlewares/not-found.middleware.js";
import { errorMiddleware } from "./middlewares/error.middleware.js";
// import { ApiError } from "./shared/errors/api-error.js";
import { requestLoggerMiddleware } from "./middlewares/request-logger.middleware.js";
import { validateRequest } from "./middlewares/validate-request.middleware.js";
import { createProductSchema, productParamsSchema, productQuerySchema } from "./modules/products/product.validation.js";

const app = express();

// Middleware
app.use([
  // Security
  helmet(),
  // CORS
  cors({
    origin: env.CLIENT_URL,
    credentials: true,
  }),
  // Body parsing
  express.json(),
  express.urlencoded({ extended: true }),
  // Request Logger
  requestLoggerMiddleware
]);



// Health Route
app.get("/api/v1/health", (_req: Request, res: Response) => {
  return sendSuccess(res, RESPONSE_MESSAGE.SUCCESS, {
    service: "Database-Driven REST API",
    status: "healthy",
  });
});

// Root Route

app.get("/", (_req: Request, res: Response) => {
  return sendSuccess(
    res,
    RESPONSE_MESSAGE.SUCCESS,
    {
      service: "Database-Driven REST API",
    },
    200,
  );
});

app.post("/api/v1/test-validation/body", validateRequest(createProductSchema, "body"), (_req, res) => {
  return sendSuccess(res, RESPONSE_MESSAGE.SUCCESS, res.locals["validated"].body, 200)
})

// Test 2: Query Validation
app.get("/api/v1/test-validation/query", validateRequest(productQuerySchema, "query"), (_req, res) => {
  return sendSuccess(res, RESPONSE_MESSAGE.SUCCESS, res.locals["validated"].query, 200)
});

// Test 3: Params Validation
app.get("/api/v1/test-validation/params/:productId", validateRequest(productParamsSchema, "params"), (_req, res) => {
  return sendSuccess(res, RESPONSE_MESSAGE.SUCCESS, res.locals["validated"].params, 200)
});


// Temporary Error Testing
// app.get("/api/v1/test-error", ()=>{
//   throw new ApiError("This is a test", 400)
// })
// app.get("/api/v1/test-unexpected-error", ()=>{
//   throw new Error(`Sensitive internal details`)
// })

// 404 Not Found middleware
app.use(notFoundMiddleware)

// Centralized Error Middleware
app.use(errorMiddleware)



export default app;

import { validateRequest } from "../../middlewares/validate-request.middleware.js";
import { createProductController, getProductByIdController, getProductsController } from "./product.controller.js";
import { createProductSchema, productParamsSchema, productQuerySchema } from "./product.validation.js";
import { Router, type RequestHandler } from "express";

const router = Router();


// Create Product
router.post(
	"/",
	validateRequest(createProductSchema, "body"),
	createProductController as RequestHandler<any, any, any, any, any>,
);

// Get All Products
router.get("/", validateRequest(productQuerySchema, "query"), getProductsController as RequestHandler<any, any, any, any, any>);

// Get Product by ID
router.get(
    "/:productId",
    validateRequest(productParamsSchema, "params"),
    getProductByIdController as RequestHandler<any, any, any, any, any>,
);



export const productRoutes = router;
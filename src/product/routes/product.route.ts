import { Request, Response, Router } from "express";
import { ProductService } from "../services/product.service";
import { ProductController } from "../controllers/product.controller";

export class ProductRoute{
    static get route(): Router{
        const router = Router();
        const productService = new ProductService();
        const productController = new ProductController(productService);

        // Routes
        router.post('/', productController.create);
        router.get('/', productController.findAll);

        router.get('/:id', productController.findOne);
        
        return router;
    }
}
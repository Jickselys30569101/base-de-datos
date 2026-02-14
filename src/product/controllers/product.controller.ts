import { Request, Response } from "express";
import { ProductService } from "../services/product.service";
import { HandlerError } from "../../common/errors/handler.error";
import { CreateProductDto } from "../dto/create-product.dto";

export class ProductController{
    constructor(
        private readonly productService: ProductService
    ){}

    create = ( req: Request, res: Response )=>{
        const [error, createProductDto] = CreateProductDto.validate(req.body);
        if( error ){
            res.status(400).json({error})
            return;
        }

        this.productService.create(createProductDto!)
        .then( product => res.json({ product }) )
        .catch( error => HandlerError.error(res, error))
    }

    findOne = ( req: Request, res: Response )=>{
        this.productService.findOne( req.params.id as string )
        .then( product => res.json({ product }) )
        .catch( error => HandlerError.error(res, error) )
    }

    findAll = ( req: Request, res: Response )=>{
        this.productService.findAll()
        .then( product => res.json({ product }) )
        .catch( error => HandlerError.error(res, error) )
    }
}
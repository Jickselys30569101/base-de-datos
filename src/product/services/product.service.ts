import { ProductModel } from "../../common/databases/mongodb/models/product.model";
import { ManagerError } from "../../common/errors/manager.error";
import { CreateProductDto } from "../dto/create-product.dto";

export class ProductService {
    async create(createProductDto: CreateProductDto) {
        try {
            const product = await ProductModel.create({
               })
            await product.save();

            return product;
        } catch (error) {
            throw error
        }
    }

    async findAll() {
        try {
            const product = await ProductModel.find();
            return product
        } catch (error) {
            throw error
        }
    }

    async findOne(id: string) {
        try {
            const product = await ProductModel.findById(id)
            if (!product) throw ManagerError.notFound("category not found");

            return product
        } catch (error) {
            throw error
        }
    }
}
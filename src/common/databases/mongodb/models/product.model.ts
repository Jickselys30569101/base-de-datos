import mongoose from "mongoose"


const ProductSchema = new mongoose.Schema({
    name: {
        type: String,
        require: [true, "Name is required"],
    },
    email: {
        type: String,
        require: [true, "Email is required"],
        unique: true,
    },
    password: {
        type: String,
        require: [true, "Password is required"],
    },
    roles: {
        type: [String],
        default: ["product"],
        enum: ["product", "admin"],
    },

}, { timestamps: true });

export const ProductModel = mongoose.model("Product", ProductSchema);
import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    _id: {
      type: String,
      required: true,
    },
    name: {
      type: String,
      required: [true, "Product name is required"],
      trim: true,
    },
    character: {
      type: String,
      required: [true, "Character name is required"],
      trim: true,
    },
    price: {
      type: Number,
      required: [true, "Price in PHP is required"],
      min: 0,
    },
    category: {
      type: String,
      required: [true, "Category is required"],
      trim: true,
    },
    readyToShip: {
      type: Boolean,
      default: true,
    },
    bestsellerRank: {
      type: Number,
      default: 99,
    },
    image: {
      type: String,
      required: true,
    },
    colors: {
      type: [String],
      default: ["#F9A8D4", "#FDE678"],
    },
    variants: {
      type: [String],
      default: ["Standard Box"],
    },
    weight: {
      type: String,
      default: "300g",
    },
    shelfLife: {
      type: String,
      default: "3 days chilled",
    },
    description: {
      type: String,
      required: true,
    },
    ingredients: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

const Product = mongoose.model("Product", productSchema);

export default Product;
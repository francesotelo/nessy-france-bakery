import mongoose from "mongoose";

const orderItemSchema = new mongoose.Schema(
  {
    productId: { type: String, required: true },
    name: { type: String, required: true },
    character: { type: String, required: true },
    variant: { type: String, required: true },
    price: { type: Number, required: true },
    quantity: { type: Number, required: true },
    lineTotal: { type: Number, required: true },
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    orderId: {
      type: String,
      required: true,
      unique: true,
    },
    sessionId: {
      type: String,
      default: "default-guest",
    },
    currency: {
      type: String,
      default: "PHP",
    },
    items: {
      type: [orderItemSchema],
      required: true,
    },
    subtotal: {
      type: Number,
      required: true,
    },
    freeShippingThreshold: {
      type: Number,
      default: 1500,
    },
    freeShipping: {
      type: Boolean,
      default: false,
    },
    orderNote: {
      type: String,
      default: "",
    },
    status: {
      type: String,
      default: "Confirmed",
    },
  },
  {
    timestamps: true,
  }
);

const Order = mongoose.model("Order", orderSchema);

export default Order;
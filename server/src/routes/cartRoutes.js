import { Router } from "express";
import {
  getCart,
  addToCart,
  updateCartItem,
  removeCartItem,
  updateOrderNote,
  checkoutOrder,
} from "../controllers/cartController.js";

const router = Router();

router.get("/", getCart);
router.post("/items", addToCart);
router.patch("/items", updateCartItem);
router.delete("/items/:productId", removeCartItem);
router.patch("/note", updateOrderNote);
router.post("/checkout", checkoutOrder);

export default router;
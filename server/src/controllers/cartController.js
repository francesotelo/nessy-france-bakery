import Cart from "../models/Cart.js";
import Product from "../models/Product.js";
import Order from "../models/Order.js";
import { productsData } from "../data/productsData.js";

const SESSION_ID = "default-guest";
const FREE_SHIPPING_THRESHOLD = 1500;

const ensureSeededProducts = async () => {
  const count = await Product.countDocuments();
  if (count === 0) {
    await Product.insertMany(productsData);
  }
};

const getOrCreateCart = async () => {
  let cart = await Cart.findOne({ sessionId: SESSION_ID });
  if (!cart) {
    cart = await Cart.create({
      sessionId: SESSION_ID,
      items: [
        { product: "nf-01", variant: "Box of 4", quantity: 2 },
        { product: "nf-03", variant: "Set of 3 Tarts", quantity: 1 },
      ],
      orderNote: "",
    });
  }
  return cart;
};

const formatCartResponse = async (cartDoc) => {
  const populated = await Cart.findById(cartDoc._id).populate("items.product");

  const items = (populated.items || [])
    .filter((entry) => entry.product)
    .map((entry) => {
      const lineTotal = entry.product.price * entry.quantity;
      return {
        product: entry.product,
        variant: entry.variant,
        quantity: entry.quantity,
        lineTotal,
      };
    });

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.lineTotal, 0);
  const freeShipping = subtotal >= FREE_SHIPPING_THRESHOLD;

  return {
    _id: populated._id,
    sessionId: populated.sessionId,
    items,
    totalItems,
    subtotal,
    freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
    freeShipping,
    orderNote: populated.orderNote,
  };
};

export const getCart = async (req, res, next) => {
  try {
    await ensureSeededProducts();
    const cart = await getOrCreateCart();
    const formatted = await formatCartResponse(cart);

    res.status(200).json({
      success: true,
      data: formatted,
    });
  } catch (error) {
    next(error);
  }
};

export const addToCart = async (req, res, next) => {
  try {
    await ensureSeededProducts();
    const { productId, quantity = 1, variant } = req.body;

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    const chosenVariant = variant || product.variants?.[0] || "Standard Box";
    const cart = await getOrCreateCart();

    const existingIndex = cart.items.findIndex(
      (item) => item.product === productId && item.variant === chosenVariant
    );

    if (existingIndex > -1) {
      cart.items[existingIndex].quantity += Number(quantity);
    } else {
      cart.items.push({
        product: productId,
        variant: chosenVariant,
        quantity: Number(quantity),
      });
    }

    await cart.save();
    const formatted = await formatCartResponse(cart);

    res.status(201).json({
      success: true,
      data: formatted,
    });
  } catch (error) {
    next(error);
  }
};

export const updateCartItem = async (req, res, next) => {
  try {
    const { productId, variant, quantity } = req.body;
    const cart = await getOrCreateCart();

    const index = cart.items.findIndex(
      (item) => item.product === productId && item.variant === variant
    );

    if (index === -1) {
      return res.status(404).json({
        success: false,
        message: "Cart item not found",
      });
    }

    if (Number(quantity) <= 0) {
      cart.items.splice(index, 1);
    } else {
      cart.items[index].quantity = Number(quantity);
    }

    await cart.save();
    const formatted = await formatCartResponse(cart);

    res.status(200).json({
      success: true,
      data: formatted,
    });
  } catch (error) {
    next(error);
  }
};

export const removeCartItem = async (req, res, next) => {
  try {
    const { productId } = req.params;
    const { variant } = req.query;
    const cart = await getOrCreateCart();

    cart.items = cart.items.filter((item) => {
      if (variant) {
        return !(item.product === productId && item.variant === variant);
      }
      return item.product !== productId;
    });

    await cart.save();
    const formatted = await formatCartResponse(cart);

    res.status(200).json({
      success: true,
      data: formatted,
    });
  } catch (error) {
    next(error);
  }
};

export const updateOrderNote = async (req, res, next) => {
  try {
    const cart = await getOrCreateCart();
    cart.orderNote = String(req.body.orderNote || "");
    await cart.save();
    const formatted = await formatCartResponse(cart);

    res.status(200).json({
      success: true,
      data: formatted,
    });
  } catch (error) {
    next(error);
  }
};

export const checkoutOrder = async (req, res, next) => {
  try {
    const cart = await getOrCreateCart();
    const summary = await formatCartResponse(cart);

    if (summary.items.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Cannot checkout an empty cart",
      });
    }

    const orderItems = summary.items.map((entry) => ({
      productId: entry.product._id,
      name: entry.product.name,
      character: entry.product.character,
      variant: entry.variant,
      price: entry.product.price,
      quantity: entry.quantity,
      lineTotal: entry.lineTotal,
    }));

    const createdOrder = await Order.create({
      orderId: `NF-${Date.now()}`,
      sessionId: SESSION_ID,
      currency: "PHP",
      items: orderItems,
      subtotal: summary.subtotal,
      freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
      freeShipping: summary.freeShipping,
      orderNote: summary.orderNote,
      status: "Confirmed",
    });

    cart.items = [];
    cart.orderNote = "";
    await cart.save();

    res.status(201).json({
      success: true,
      message: "Order saved to MongoDB",
      data: createdOrder,
    });
  } catch (error) {
    next(error);
  }
};
import { productsData } from "../data/productsData.js";

let cartItems = [
  {
    productId: "nf-01",
    variant: "Box of 4",
    quantity: 2,
  },
  {
    productId: "nf-03",
    variant: "Set of 3 Tarts",
    quantity: 1,
  },
];

let orderNote = "";

const buildCartResponse = () => {
  const hydrated = cartItems
    .map((entry) => {
      const product = productsData.find((p) => p._id === entry.productId);
      if (!product) return null;
      return {
        product,
        variant: entry.variant,
        quantity: entry.quantity,
        lineTotal: product.price * entry.quantity,
      };
    })
    .filter(Boolean);

  const totalItems = hydrated.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = hydrated.reduce((sum, item) => sum + item.lineTotal, 0);
  const freeShippingThreshold = 1500;
  const freeShipping = subtotal >= freeShippingThreshold;

  return {
    items: hydrated,
    totalItems,
    subtotal,
    freeShippingThreshold,
    freeShipping,
    orderNote,
  };
};

export const getCart = (req, res) => {
  res.status(200).json({
    success: true,
    data: buildCartResponse(),
  });
};

export const addToCart = (req, res) => {
  const { productId, quantity = 1, variant } = req.body;
  const product = productsData.find((p) => p._id === productId);

  if (!product) {
    return res.status(404).json({
      success: false,
      message: "Product not found",
    });
  }

  const chosenVariant = variant || product.variants[0] || "Regular";
  const existing = cartItems.find(
    (item) => item.productId === productId && item.variant === chosenVariant
  );

  if (existing) {
    existing.quantity += Number(quantity);
  } else {
    cartItems.push({
      productId,
      variant: chosenVariant,
      quantity: Number(quantity),
    });
  }

  res.status(201).json({
    success: true,
    data: buildCartResponse(),
  });
};

export const updateCartItem = (req, res) => {
  const { productId, variant, quantity } = req.body;
  const index = cartItems.findIndex(
    (item) => item.productId === productId && item.variant === variant
  );

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: "Cart item not found",
    });
  }

  if (Number(quantity) <= 0) {
    cartItems.splice(index, 1);
  } else {
    cartItems[index].quantity = Number(quantity);
  }

  res.status(200).json({
    success: true,
    data: buildCartResponse(),
  });
};

export const removeCartItem = (req, res) => {
  const { productId } = req.params;
  const { variant } = req.query;

  cartItems = cartItems.filter((item) => {
    if (variant) {
      return !(item.productId === productId && item.variant === variant);
    }
    return item.productId !== productId;
  });

  res.status(200).json({
    success: true,
    data: buildCartResponse(),
  });
};

export const updateOrderNote = (req, res) => {
  orderNote = String(req.body.orderNote || "");
  res.status(200).json({
    success: true,
    data: buildCartResponse(),
  });
};

export const checkoutOrder = (req, res) => {
  const summary = buildCartResponse();

  if (summary.items.length === 0) {
    return res.status(400).json({
      success: false,
      message: "Cannot checkout an empty cart",
    });
  }

  const order = {
    orderId: `NF-${Date.now()}`,
    currency: "PHP",
    ...summary,
    status: "Confirmed (Mock Order)",
    createdAt: new Date().toISOString(),
  };

  cartItems = [];
  orderNote = "";

  res.status(201).json({
    success: true,
    message: "Order placed using in-memory backend",
    data: order,
  });
};
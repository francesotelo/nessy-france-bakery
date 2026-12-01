import Product from "../models/Product.js";
import { productsData, HERO_BANNER_GIF } from "../data/productsData.js";

const ensureSeededProducts = async () => {
  const existingCount = await Product.countDocuments();
  if (existingCount === 0) {
    await Product.insertMany(productsData);
  }
};

export const getProducts = async (req, res, next) => {
  try {
    await ensureSeededProducts();

    const { search = "", character = "All", category = "All", readyOnly } =
      req.query;

    const query = {};

    if (category !== "All") {
      query.category = category;
    }

    if (readyOnly === "true") {
      query.readyToShip = true;
    }

    if (
      character !== "All" &&
      character !== "All Characters" &&
      character !== "Sanrio Friends"
    ) {
      query.$or = [
        { character: new RegExp(`^${character}$`, "i") },
        { character: { $in: ["All Characters", "Sanrio Friends"] } },
      ];
    }

    if (String(search).trim() !== "") {
      const regex = new RegExp(String(search).trim(), "i");
      const searchFilter = [{ name: regex }, { character: regex }];
      if (query.$or) {
        query.$and = [{ $or: query.$or }, { $or: searchFilter }];
        delete query.$or;
      } else {
        query.$or = searchFilter;
      }
    }

    const products = await Product.find(query).sort({ bestsellerRank: 1 });

    res.status(200).json({
      success: true,
      count: products.length,
      heroBannerGif: HERO_BANNER_GIF,
      data: products,
    });
  } catch (error) {
    next(error);
  }
};

export const getProductById = async (req, res, next) => {
  try {
    await ensureSeededProducts();
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Pastry item not found",
      });
    }

    res.status(200).json({
      success: true,
      data: product,
    });
  } catch (error) {
    next(error);
  }
};

export const createProduct = async (req, res, next) => {
  try {
    const created = await Product.create(req.body);
    res.status(201).json({
      success: true,
      data: created,
    });
  } catch (error) {
    next(error);
  }
};
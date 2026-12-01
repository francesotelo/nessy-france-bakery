import { productsData, HERO_BANNER_GIF } from "../data/productsData.js";

export const getProducts = (req, res) => {
  const { search = "", character = "All", category = "All", readyOnly } =
    req.query;

  const filtered = productsData.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(String(search).toLowerCase()) ||
      item.character.toLowerCase().includes(String(search).toLowerCase());

    const matchesCharacter =
      character === "All" ||
      item.character.toLowerCase() === String(character).toLowerCase() ||
      item.character === "All Characters" ||
      item.character === "Sanrio Friends";

    const matchesCategory = category === "All" || item.category === category;

    const matchesReady = readyOnly !== "true" || item.readyToShip;

    return matchesSearch && matchesCharacter && matchesCategory && matchesReady;
  });

  res.status(200).json({
    success: true,
    count: filtered.length,
    heroBannerGif: HERO_BANNER_GIF,
    data: filtered,
  });
};

export const getProductById = (req, res) => {
  const product = productsData.find((item) => item._id === req.params.id);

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
};
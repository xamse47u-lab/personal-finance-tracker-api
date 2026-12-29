import { categories } from "../data/categories.js";

export const getCategories = (req, res) => {
  res.status(200).json({
    count: categories.length,
    categories,
  });
};

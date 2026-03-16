const express = require("express");
const {
  getBrands,
  getBrandById,
  createBrand,
  updateBrand,
  deleteBrand,
} = require("../controllers/brand.controller");

const isAuth = require("../../middlewares/auth.middleware");
const isAdmin = require("../../middlewares/admin.middleware");

const router = express.Router();

router.get("/", getBrands);
router.get("/:id", getBrandById);
router.post("/", isAuth, isAdmin, createBrand);
router.put("/:id", isAuth, isAdmin, updateBrand);
router.delete("/:id", isAuth, isAdmin, deleteBrand);

module.exports = router;
const express = require("express");
const {
  getShoes,
  getShoeById,
  createShoe,
  updateShoe,
  deleteShoe,
} = require("../controllers/shoe.controller");

const isAuth = require("../../middlewares/auth.middleware");
const isAdmin = require("../../middlewares/admin.middleware");

const router = express.Router();

router.get("/", getShoes);
router.get("/:id", getShoeById);
router.post("/", isAuth, isAdmin, createShoe);
router.put("/:id", isAuth, isAdmin, updateShoe);
router.delete("/:id", isAuth, isAdmin, deleteShoe);

module.exports = router;
const express = require("express");
const {
  getReviews,
  getReviewsByShoeId,
  createReview,
  updateReview,
  deleteReview,
} = require("../controllers/review.controller");

const isAuth = require("../../middlewares/auth.middleware");

const router = express.Router();

router.get("/", getReviews);
router.get("/shoe/:shoeId", getReviewsByShoeId);
router.post("/", isAuth, createReview);
router.put("/:id", isAuth, updateReview);
router.delete("/:id", isAuth, deleteReview);

module.exports = router;
const Review = require("../models/Review");
const Shoe = require("../models/Shoe");

const getReviews = async (req, res) => {
  try {
    const reviews = await Review.find()
      .populate("user", "name email role")
      .populate({
        path: "shoe",
        populate: {
          path: "brand",
          model: "Brand",
        },
      })
      .sort({ createdAt: -1 });

    return res.status(200).json(reviews);
  } catch (error) {
    return res.status(500).json({
      message: "Error al obtener reseñas",
      error: error.message,
    });
  }
};

const getReviewsByShoeId = async (req, res) => {
  try {
    const { shoeId } = req.params;

    const reviews = await Review.find({ shoe: shoeId })
      .populate("user", "name email role")
      .populate("shoe")
      .sort({ createdAt: -1 });

    return res.status(200).json(reviews);
  } catch (error) {
    return res.status(500).json({
      message: "Error al obtener reseñas de la zapatilla",
      error: error.message,
    });
  }
};

const createReview = async (req, res) => {
  try {
    const { shoe, rating, comment } = req.body;

    const shoeExists = await Shoe.findById(shoe);

    if (!shoeExists) {
      return res.status(400).json({
        message: "La zapatilla indicada no existe",
      });
    }

    const existingReview = await Review.findOne({
      user: req.user._id,
      shoe,
    });

    if (existingReview) {
      return res.status(400).json({
        message: "Ya has escrito una reseña para esta zapatilla",
      });
    }

    const newReview = new Review({
      user: req.user._id,
      shoe,
      rating,
      comment,
    });

    const savedReview = await newReview.save();

    const populatedReview = await Review.findById(savedReview._id)
      .populate("user", "name email role")
      .populate({
        path: "shoe",
        populate: {
          path: "brand",
          model: "Brand",
        },
      });

    return res.status(201).json({
      message: "Reseña creada correctamente",
      review: populatedReview,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error al crear la reseña",
      error: error.message,
    });
  }
};

const updateReview = async (req, res) => {
  try {
    const { id } = req.params;
    const { rating, comment } = req.body;

    const review = await Review.findById(id);

    if (!review) {
      return res.status(404).json({
        message: "Reseña no encontrada",
      });
    }

    const isOwner = review.user.toString() === req.user._id.toString();
    const isAdminUser = req.user.role === "admin";

    if (!isOwner && !isAdminUser) {
      return res.status(403).json({
        message: "No tienes permisos para editar esta reseña",
      });
    }

    review.rating = rating ?? review.rating;
    review.comment = comment ?? review.comment;

    await review.save();

    const updatedReview = await Review.findById(id)
      .populate("user", "name email role")
      .populate({
        path: "shoe",
        populate: {
          path: "brand",
          model: "Brand",
        },
      });

    return res.status(200).json({
      message: "Reseña actualizada correctamente",
      review: updatedReview,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error al actualizar la reseña",
      error: error.message,
    });
  }
};

const deleteReview = async (req, res) => {
  try {
    const { id } = req.params;

    const review = await Review.findById(id);

    if (!review) {
      return res.status(404).json({
        message: "Reseña no encontrada",
      });
    }

    const isOwner = review.user.toString() === req.user._id.toString();
    const isAdminUser = req.user.role === "admin";

    if (!isOwner && !isAdminUser) {
      return res.status(403).json({
        message: "No tienes permisos para eliminar esta reseña",
      });
    }

    await Review.findByIdAndDelete(id);

    return res.status(200).json({
      message: "Reseña eliminada correctamente",
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error al eliminar la reseña",
      error: error.message,
    });
  }
};

module.exports = {
  getReviews,
  getReviewsByShoeId,
  createReview,
  updateReview,
  deleteReview,
};
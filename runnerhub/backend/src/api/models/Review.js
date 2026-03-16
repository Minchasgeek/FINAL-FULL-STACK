const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "El usuario es obligatorio"],
    },
    shoe: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Shoe",
      required: [true, "La zapatilla es obligatoria"],
    },
    rating: {
      type: Number,
      required: [true, "La puntuación es obligatoria"],
      min: 1,
      max: 5,
    },
    comment: {
      type: String,
      required: [true, "El comentario es obligatorio"],
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Review", reviewSchema);
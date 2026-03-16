const mongoose = require("mongoose");

const shoeSchema = new mongoose.Schema(
  {
    model: {
      type: String,
      required: [true, "El modelo es obligatorio"],
      trim: true,
    },
    brand: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Brand",
      required: [true, "La marca es obligatoria"],
    },
    discipline: {
      type: String,
      required: [true, "La disciplina es obligatoria"],
      trim: true,
    },
    terrain: {
      type: String,
      required: [true, "El terreno es obligatorio"],
      trim: true,
    },
    useType: {
      type: String,
      required: [true, "El tipo de uso es obligatorio"],
      trim: true,
    },
    drop: {
      type: Number,
      required: [true, "El drop es obligatorio"],
    },
    weight: {
      type: Number,
      required: [true, "El peso es obligatorio"],
    },
    price: {
      type: Number,
      required: [true, "El precio es obligatorio"],
    },
    description: {
      type: String,
      required: [true, "La descripción es obligatoria"],
      trim: true,
    },
    image: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Shoe", shoeSchema);
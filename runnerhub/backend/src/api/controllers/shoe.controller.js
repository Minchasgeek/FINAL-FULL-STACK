const Shoe = require("../models/Shoe");
const Brand = require("../models/Brand");

const getShoes = async (req, res) => {
  try {
    const { brand, discipline, terrain, useType } = req.query;

    const filters = {};

    if (brand) filters.brand = brand;
    if (discipline) filters.discipline = discipline;
    if (useType) filters.useType = useType;

    if (terrain) {
      if (terrain === "Trail") {
        filters.terrain = { $in: ["Montaña", "Sendero técnico"] };
      } else {
        filters.terrain = terrain;
      }
    }

    const shoes = await Shoe.find(filters)
      .populate("brand")
      .sort({ createdAt: -1 });

    return res.status(200).json(shoes);
  } catch (error) {
    return res.status(500).json({
      message: "Error al obtener zapatillas",
      error: error.message,
    });
  }
};

const getShoeById = async (req, res) => {
  try {
    const { id } = req.params;

    const shoe = await Shoe.findById(id).populate("brand");

    if (!shoe) {
      return res.status(404).json({
        message: "Zapatilla no encontrada",
      });
    }

    return res.status(200).json(shoe);
  } catch (error) {
    return res.status(500).json({
      message: "Error al obtener la zapatilla",
      error: error.message,
    });
  }
};

const createShoe = async (req, res) => {
  try {
    const {
      model,
      brand,
      discipline,
      terrain,
      useType,
      drop,
      weight,
      price,
      description,
      image,
    } = req.body;

    const brandExists = await Brand.findById(brand);

    if (!brandExists) {
      return res.status(400).json({
        message: "La marca indicada no existe",
      });
    }

    const newShoe = new Shoe({
      model,
      brand,
      discipline,
      terrain,
      useType,
      drop,
      weight,
      price,
      description,
      image,
    });

    const savedShoe = await newShoe.save();

    const populatedShoe = await Shoe.findById(savedShoe._id).populate("brand");

    return res.status(201).json({
      message: "Zapatilla creada correctamente",
      shoe: populatedShoe,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error al crear la zapatilla",
      error: error.message,
    });
  }
};

const updateShoe = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      model,
      brand,
      discipline,
      terrain,
      useType,
      drop,
      weight,
      price,
      description,
      image,
    } = req.body;

    if (brand) {
      const brandExists = await Brand.findById(brand);

      if (!brandExists) {
        return res.status(400).json({
          message: "La marca indicada no existe",
        });
      }
    }

    const updatedShoe = await Shoe.findByIdAndUpdate(
      id,
      {
        model,
        brand,
        discipline,
        terrain,
        useType,
        drop,
        weight,
        price,
        description,
        image,
      },
      { new: true, runValidators: true }
    ).populate("brand");

    if (!updatedShoe) {
      return res.status(404).json({
        message: "Zapatilla no encontrada",
      });
    }

    return res.status(200).json({
      message: "Zapatilla actualizada correctamente",
      shoe: updatedShoe,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error al actualizar la zapatilla",
      error: error.message,
    });
  }
};

const deleteShoe = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedShoe = await Shoe.findByIdAndDelete(id);

    if (!deletedShoe) {
      return res.status(404).json({
        message: "Zapatilla no encontrada",
      });
    }

    return res.status(200).json({
      message: "Zapatilla eliminada correctamente",
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error al eliminar la zapatilla",
      error: error.message,
    });
  }
};

module.exports = {
  getShoes,
  getShoeById,
  createShoe,
  updateShoe,
  deleteShoe,
};
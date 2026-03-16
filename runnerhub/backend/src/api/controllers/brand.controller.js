const Brand = require("../models/Brand");

const getBrands = async (req, res) => {
  try {
    const brands = await Brand.find().sort({ name: 1 });

    return res.status(200).json(brands);
  } catch (error) {
    return res.status(500).json({
      message: "Error al obtener marcas",
      error: error.message,
    });
  }
};

const getBrandById = async (req, res) => {
  try {
    const { id } = req.params;

    const brand = await Brand.findById(id);

    if (!brand) {
      return res.status(404).json({
        message: "Marca no encontrada",
      });
    }

    return res.status(200).json(brand);
  } catch (error) {
    return res.status(500).json({
      message: "Error al obtener la marca",
      error: error.message,
    });
  }
};

const createBrand = async (req, res) => {
  try {
    const { name, country, description, logo } = req.body;

    const existingBrand = await Brand.findOne({ name });

    if (existingBrand) {
      return res.status(400).json({
        message: "Ya existe una marca con ese nombre",
      });
    }

    const newBrand = new Brand({
      name,
      country,
      description,
      logo,
    });

    const savedBrand = await newBrand.save();

    return res.status(201).json({
      message: "Marca creada correctamente",
      brand: savedBrand,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error al crear la marca",
      error: error.message,
    });
  }
};

const updateBrand = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, country, description, logo } = req.body;

    const updatedBrand = await Brand.findByIdAndUpdate(
      id,
      { name, country, description, logo },
      { new: true, runValidators: true }
    );

    if (!updatedBrand) {
      return res.status(404).json({
        message: "Marca no encontrada",
      });
    }

    return res.status(200).json({
      message: "Marca actualizada correctamente",
      brand: updatedBrand,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error al actualizar la marca",
      error: error.message,
    });
  }
};

const deleteBrand = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedBrand = await Brand.findByIdAndDelete(id);

    if (!deletedBrand) {
      return res.status(404).json({
        message: "Marca no encontrada",
      });
    }

    return res.status(200).json({
      message: "Marca eliminada correctamente",
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error al eliminar la marca",
      error: error.message,
    });
  }
};

module.exports = {
  getBrands,
  getBrandById,
  createBrand,
  updateBrand,
  deleteBrand,
};
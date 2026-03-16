const isAdmin = (req, res, next) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        message: "No autorizado",
      });
    }

    if (req.user.role !== "admin") {
      return res.status(403).json({
        message: "Acceso denegado. Se requiere rol admin",
      });
    }

    next();
  } catch (error) {
    return res.status(500).json({
      message: "Error comprobando permisos de admin",
      error: error.message,
    });
  }
};

module.exports = isAdmin;
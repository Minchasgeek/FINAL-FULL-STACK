const express = require("express");
const {
  register,
  login,
  getProfile,
  updateProfile,
  deleteOwnProfile,
  getUsers,
  deleteUser,
} = require("../controllers/user.controller");

const isAuth = require("../../middlewares/auth.middleware");
const isAdmin = require("../../middlewares/admin.middleware");

const router = express.Router();

router.post("/register", register);
router.post("/login", login);

router.get("/profile", isAuth, getProfile);
router.put("/profile", isAuth, updateProfile);
router.delete("/profile", isAuth, deleteOwnProfile);

router.get("/", isAuth, isAdmin, getUsers);
router.delete("/:id", isAuth, isAdmin, deleteUser);

module.exports = router;
const express = require("express");
const cors = require("cors");

const userRoutes = require("./api/routes/user.routes");
const brandRoutes = require("./api/routes/brand.routes");
const shoeRoutes = require("./api/routes/shoe.routes");
const reviewRoutes = require("./api/routes/review.routes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({
    message: "API RunnerHub funcionando correctamente",
  });
});

app.use("/api/v1/users", userRoutes);
app.use("/api/v1/brands", brandRoutes);
app.use("/api/v1/shoes", shoeRoutes);
app.use("/api/v1/reviews", reviewRoutes);

module.exports = app;
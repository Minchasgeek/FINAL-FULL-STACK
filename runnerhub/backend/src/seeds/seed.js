require("dotenv").config();
const path = require("path");

const connectDB = require("../config/db");
const parseCsv = require("../utils/parseCsv");

const Brand = require("../api/models/Brand");
const User = require("../api/models/User");
const Shoe = require("../api/models/Shoe");
const Review = require("../api/models/Review");

const seedDatabase = async () => {
  try {
    await connectDB();

    console.log(" Borrando datos anteriores...");
    await Review.deleteMany();
    await Shoe.deleteMany();
    await Brand.deleteMany();
    await User.deleteMany();

    const brandsPath = path.join(__dirname, "../data/brands.csv");
    const usersPath = path.join(__dirname, "../data/users.csv");
    const shoesPath = path.join(__dirname, "../data/shoes.csv");
    const reviewsPath = path.join(__dirname, "../data/reviews.csv");

    console.log("Leyendo CSV...");
    const brandsData = await parseCsv(brandsPath);
    const usersData = await parseCsv(usersPath);
    const shoesData = await parseCsv(shoesPath);
    const reviewsData = await parseCsv(reviewsPath);

    // =========================
    // BRANDS
    // CSV headers:
    // id_brand,name,country,founded_year,website
    // Modelo Brand:
    // name,country,description,logo
    // =========================
    console.log("Insertando marcas...");

    const insertedBrands = await Brand.insertMany(
      brandsData.map((brand) => ({
        name: brand.name?.trim(),
        country: brand.country?.trim(),
        description: `${brand.name} es una marca de ${brand.country}. Fundada en ${brand.founded_year}. Web oficial: ${brand.website}`,
        logo: "",
      }))
    );

    const brandMap = {};
    insertedBrands.forEach((brandDoc, index) => {
      const csvId = brandsData[index].id_brand;
      brandMap[csvId] = brandDoc._id;
    });

    // =========================
    // USERS
    // CSV headers:
    // id_user,name,email,password,role,favorite_discipline,experience_level,city
    // Modelo User:
    // name,email,password,role
    // =========================
    console.log("Insertando usuarios...");

    const insertedUsers = [];
    for (const user of usersData) {
      const newUser = new User({
        name: user.name?.trim(),
        email: user.email?.trim(),
        password: user.password?.trim(),
        role: user.role?.trim() || "user",
      });

      const savedUser = await newUser.save();
      insertedUsers.push(savedUser);
    }

    const userMap = {};
    insertedUsers.forEach((userDoc, index) => {
      const csvId = usersData[index].id_user;
      userMap[csvId] = userDoc._id;
    });

    // =========================
    // SHOES
    // CSV headers:
    // id_shoe,model,brand_id,discipline,distance_target,terrain,use_type,cushioning,drop_mm,weight_g,price_eur,foot_strike,carbon_plate,image_url,description
    // Modelo Shoe:
    // model,brand,discipline,terrain,useType,drop,weight,price,description,image
    // =========================
    console.log("Insertando zapatillas...");

    const insertedShoes = await Shoe.insertMany(
      shoesData.map((shoe) => ({
        model: shoe.model?.trim(),
        brand: brandMap[shoe.brand_id],
        discipline: shoe.discipline?.trim(),
        terrain: shoe.terrain?.trim(),
        useType: shoe.use_type?.trim(),
        drop: Number(shoe.drop_mm),
        weight: Number(shoe.weight_g),
        price: Number(shoe.price_eur),
        description: shoe.description?.trim(),
        image: shoe.image_url?.trim() || "",
      }))
    );

    const shoeMap = {};
    insertedShoes.forEach((shoeDoc, index) => {
      const csvId = shoesData[index].id_shoe;
      shoeMap[csvId] = shoeDoc._id;
    });

    // =========================
    // REVIEWS
    // CSV headers:
    // id_review,shoe_id,user_id,rating,title,comment,recommended_for,verified_purchase,review_date
    // Modelo Review:
    // user,shoe,rating,comment
    // =========================
    console.log("Insertando reseñas...");

    await Review.insertMany(
      reviewsData.map((review) => ({
        user: userMap[review.user_id],
        shoe: shoeMap[review.shoe_id],
        rating: Number(review.rating),
        comment: review.comment?.trim(),
      }))
    );

    console.log("Seed completada correctamente");
    process.exit(0);
  } catch (error) {
    console.error(" Error en la seed:", error);
    process.exit(1);
  }
};

seedDatabase();